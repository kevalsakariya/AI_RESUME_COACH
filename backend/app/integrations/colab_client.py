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

        # 1. Normalize resume fields (Colab Flask expects 'resume_text')
        resume_val = (
            payload.get("resume")
            or payload.get("resume_text")
            or payload.get("resume_context")
        )
        if resume_val is not None:
            if isinstance(resume_val, (dict, list)):
                import json
                resume_str = json.dumps(resume_val)
            else:
                resume_str = str(resume_val)
            payload["resume"] = resume_str
            payload["resume_text"] = resume_str

        # 2. Normalize question fields
        question_val = (
            payload.get("question")
            or payload.get("question_text")
        )
        if question_val is not None:
            question_str = str(question_val)
            payload["question"] = question_str
            payload["question_text"] = question_str

        # 3. Normalize answer fields (Colab Flask expects 'user_answer')
        answer_val = (
            payload.get("user_answer")
            or payload.get("answer")
            or payload.get("answer_text")
            or payload.get("last_answer")
        )
        if answer_val is not None:
            answer_str = str(answer_val)
            payload["user_answer"] = answer_str
            payload["answer"] = answer_str
            payload["last_answer"] = answer_str

        # 4. Normalize ideal_answer & expected_info fields (Colab Flask expects 'ideal_answer')
        expected_val = (
            payload.get("ideal_answer")
            or payload.get("expected_info")
            or payload.get("expected_information")
        )
        if expected_val is not None:
            if isinstance(expected_val, (dict, list)):
                import json
                expected_str = json.dumps(expected_val)
            else:
                expected_str = str(expected_val)
            payload["expected_info"] = expected_str
            payload["ideal_answer"] = expected_str

        # 5. Normalize conversation history (Colab Flask expects 'previous_interactions_summary' or 'conversation_history')
        history_val = (
            payload.get("conversation_history")
            or payload.get("previous_interactions_summary")
            or payload.get("previous_questions")
            or payload.get("interview_answers")
        )
        if history_val is not None:
            if isinstance(history_val, (dict, list)):
                import json
                hist_str = json.dumps(history_val)
            else:
                hist_str = str(history_val)
            payload["conversation_history"] = hist_str
            payload["previous_interactions_summary"] = hist_str

        # 6. Normalize candidate_answer
        cand_ans = payload.get("candidate_answer") or payload.get("user_answer") or payload.get("answer")
        if cand_ans is not None:
            payload["candidate_answer"] = str(cand_ans)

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

                if isinstance(result, dict):
                    raw_str = result.get("response") or result.get("raw_response")
                    if isinstance(raw_str, str):
                        if "question" not in result or not result["question"]:
                            import re
                            m = re.search(r'"question"\s*:\s*"(.*?)(?:"|$)', raw_str, flags=re.DOTALL)
                            if m and len(m.group(1).strip()) > 5:
                                result["question"] = m.group(1).strip()

                if response.status_code == 200 and isinstance(result, dict):
                    if result.get("success", True):
                        logger.info("colab_ai_request_success", endpoint=endpoint)
                        return result
                    else:
                        error_message = result.get("error", "Colab AI inference failed.")
                        logger.error("colab_ai_request_failed", endpoint=endpoint, error=error_message)
                        if "raw_response" in result or "response" in result or "question" in result:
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
        return await self._post("generate-question", payload)

    async def evaluate_answer(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        return await self._post("evaluate-answer", payload)

    async def generate_next_question(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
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

    async def generate_professional_answer(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        return await self._post("generate-professional-answer", payload)

    async def generate_score(self, **kwargs) -> Dict[str, Any]:
        payload = self._prepare_payload(kwargs)
        try:
            return await self._post("generate-score", payload)
        except ColabServiceException:
            return await self._post("evaluate-answer", payload)


colab_client = ColabAIClient()
