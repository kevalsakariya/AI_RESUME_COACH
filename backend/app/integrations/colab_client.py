import httpx
from typing import Dict, Any, Optional
from app.core.config import settings
from app.core.exceptions import ColabServiceException
from app.core.logging import logger


class ColabAIClient:
    def __init__(self, base_url: Optional[str] = None, timeout: Optional[int] = None):
        self._custom_base_url = base_url
        self.timeout = timeout or getattr(settings, "COLAB_AI_TIMEOUT", 300)

    @property
    def base_url(self) -> str:
        url = (self._custom_base_url or getattr(settings, "COLAB_AI_BASE_URL", "")).rstrip("/")
        if not url:
            raise ValueError("COLAB_AI_BASE_URL is not configured in settings or environment.")
        return url

    def _get_timeout(self) -> httpx.Timeout:
        read_timeout = float(getattr(settings, "COLAB_API_TIMEOUT", 300))
        return httpx.Timeout(
            connect=15.0,
            read=read_timeout if read_timeout > 90 else 200.0,
            write=50.0,
            pool=50.0,
        )

    def _prepare_payload(self, kwargs: Dict[str, Any]) -> Dict[str, Any]:
        payload = {k: v for k, v in kwargs.items() if v is not None}
        resume_val = payload.get("resume") or payload.get("resume_text")
        if resume_val is not None:
            payload["resume"] = resume_val
            payload["resume_text"] = resume_val
        return payload

    async def _post(self, endpoint: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        logger.info("colab_ai_request_start", endpoint=endpoint, url=url)

        try:
            async with httpx.AsyncClient(timeout=self._get_timeout()) as client:
                headers = {
                    "User-Agent": "FastAPI-Backend/1.0",
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "69420",
                }
                response = await client.post(url, json=payload, headers=headers)
                
                try:
                    result = response.json()
                except ValueError:
                    result = None

                if response.status_code == 200 and isinstance(result, dict):
                    if result.get("success", True):
                        logger.info("colab_ai_request_success", endpoint=endpoint)
                        return result
                    else:
                        error_message = result.get("error", "Colab AI inference failed.")
                        logger.error("colab_ai_request_failed", endpoint=endpoint, error=error_message)
                        # If raw_response or response is returned in error dict, attempt fallback return
                        if "raw_response" in result or "response" in result:
                            return result
                        raise ColabServiceException(f"Colab AI Error: {error_message}")

                # If status is non-200, check if JSON containing raw_response / feedback / question is present
                if isinstance(result, dict):
                    if "raw_response" in result or "feedback" in result or "question" in result or "response" in result:
                        logger.warning("colab_ai_recovered_from_non200", endpoint=endpoint, status_code=response.status_code)
                        return result

                response.raise_for_status()
                return result or {}

        except httpx.TimeoutException as e:
            logger.error("colab_ai_timeout", endpoint=endpoint, error=str(e))
            raise ColabServiceException("Colab AI inference request timed out.")
        except httpx.ConnectError as e:
            logger.error("colab_ai_connection_error", endpoint=endpoint, error=str(e))
            raise ColabServiceException(
                "Could not connect to Colab AI service. Check that Colab notebook is running and the ngrok URL is correct."
            )
        except httpx.HTTPStatusError as e:
            status_code = e.response.status_code if e.response else "unknown"
            logger.error("colab_ai_http_error", endpoint=endpoint, status_code=status_code)
            raise ColabServiceException(f"Colab AI returned HTTP status {status_code}.")
        except ColabServiceException:
            raise
        except httpx.RequestError as e:
            logger.error("colab_ai_request_error", endpoint=endpoint, error=str(e))
            raise ColabServiceException(f"Failed to communicate with Colab AI service: {str(e)}")
        except Exception as e:
            logger.exception("colab_ai_unexpected_error", endpoint=endpoint)
            raise ColabServiceException(f"Unexpected Colab AI error: {str(e)}")

    async def health_check(self) -> bool:
        url = f"{self.base_url}/health"
        try:
            async with httpx.AsyncClient(timeout=5.0) as client:
                headers = {
                    "User-Agent": "FastAPI-Backend/1.0",
                    "Accept": "application/json",
                    "ngrok-skip-browser-warning": "69420",
                }
                response = await client.get(url, headers=headers)
                if response.status_code != 200:
                    logger.warning("colab_ai_health_check_failed", status_code=response.status_code)
                    return False
                result = response.json()
                return result.get("success", False) or result.get("status") == "healthy"
        except Exception as e:
            logger.error("colab_ai_health_check_error", error=str(e))
            return False

    async def generate_question(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        if payload.get("last_answer"):
            return await self._post("generate-next-question", payload)
        return await self._post("generate-question", payload)

    async def evaluate_answer(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        if "answer" in payload and "user_answer" not in payload:
            payload["user_answer"] = payload["answer"]
        if "expected_info" not in payload:
            question_str = payload.get("question", "interview question")
            payload["expected_info"] = f"Write a complete, high-impact sample ideal answer demonstrating how a top-tier candidate should answer this question in an interview using STAR framework, architecture trade-offs, and metrics for: {question_str}"
        return await self._post("evaluate-answer", payload)

    async def generate_next_question(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        if "last_answer" in payload and "user_answer" not in payload:
            payload["user_answer"] = payload["last_answer"]
        return await self._post("generate-next-question", payload)

    async def generate_resume_analysis(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        return await self._post("analyze-resume", payload)

    async def generate_final_report(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        return await self._post("generate-report", payload)

    async def generate_strengths_weaknesses(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        return await self._post("strengths-weaknesses", payload)


colab_client = ColabAIClient()
