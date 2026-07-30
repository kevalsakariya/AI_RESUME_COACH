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
        read_timeout = float(getattr(settings, "COLAB_API_TIMEOUT", 120))
        return httpx.Timeout(
            connect=10.0,
            read=read_timeout,
            write=30.0,
            pool=30.0,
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
                response.raise_for_status()

                try:
                    result = response.json()
                except ValueError:
                    logger.error("colab_ai_invalid_json", url=url, response_text=response.text[:1000])
                    raise ColabServiceException("Colab AI returned invalid JSON.")

                if not isinstance(result, dict):
                    raise ColabServiceException("Colab AI returned an invalid response format.")

                if not result.get("success", True):
                    error_message = result.get("error", "Colab AI inference failed.")
                    logger.error("colab_ai_request_failed", endpoint=endpoint, error=error_message)
                    raise ColabServiceException(f"Colab AI Error: {error_message}")

                logger.info("colab_ai_request_success", endpoint=endpoint)
                return result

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
            payload["expected_info"] = f"Actionable suggestion on how the candidate should answer next time using STAR framework, technical detail, and metrics for: {question_str}"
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
