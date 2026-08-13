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
        
        # Resume payload mapping
        resume_val = payload.get("resume") or payload.get("resume_text") or payload.get("resume_context")
        if resume_val is not None:
            if isinstance(resume_val, (dict, list)):
                import json
                resume_val = json.dumps(resume_val)
            payload["resume"] = str(resume_val)
            payload["resume_text"] = str(resume_val)
            
        # Interview history mapping
        history_val = (
            payload.get("interview_history")
            or payload.get("previous_questions")
            or payload.get("interview_context")
            or payload.get("memory")
            or ""
        )
        if history_val:
            if isinstance(history_val, (dict, list)):
                import json
                history_val = json.dumps(history_val)
            payload["interview_history"] = str(history_val)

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
                        if "raw_response" in result or "response" in result or "question" in result or "ideal_answer" in result:
                            return result
                        raise ColabServiceException(f"Colab AI Error: {error_message}")

                if isinstance(result, dict):
                    if "raw_response" in result or "feedback" in result or "question" in result or "response" in result or "ideal_answer" in result:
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
        """Calls POST /generate-question endpoint."""
        payload = self._prepare_payload(kwargs)
        if "is_first_question" not in payload:
            payload["is_first_question"] = not bool(payload.get("last_answer"))
        if "difficulty" not in payload:
            payload["difficulty"] = 1
        return await self._post("generate-question", payload)

    async def generate_ideal_answer(self, **kwargs) -> Dict[str, Any]:
        """Calls POST /generate-ideal-answer endpoint."""
        payload = self._prepare_payload(kwargs)
        if "question" not in payload and "question_text" in payload:
            payload["question"] = payload["question_text"]
        if "expected_answer" not in payload:
            payload["expected_answer"] = payload.get("expected_info") or payload.get("expected_information") or []
        return await self._post("generate-ideal-answer", payload)

    async def analyze_pros_cons(self, **kwargs) -> Dict[str, Any]:
        """Calls POST /analyze-pros-cons endpoint."""
        payload = self._prepare_payload(kwargs)
        if "candidate_answer" not in payload:
            payload["candidate_answer"] = payload.get("answer") or payload.get("user_answer") or payload.get("answer_text") or ""
        return await self._post("analyze-pros-cons", payload)

    async def score_answer(self, **kwargs) -> Dict[str, Any]:
        """Calls POST /score-answer endpoint."""
        payload = self._prepare_payload(kwargs)
        if "candidate_answer" not in payload:
            payload["candidate_answer"] = payload.get("answer") or payload.get("user_answer") or payload.get("answer_text") or ""
        return await self._post("score-answer", payload)

    async def generate_improvement_tips(self, **kwargs) -> Dict[str, Any]:
        """Calls POST /generate-improvement-tips endpoint."""
        payload = self._prepare_payload(kwargs)
        if "candidate_answer" not in payload:
            payload["candidate_answer"] = payload.get("answer") or payload.get("user_answer") or payload.get("answer_text") or ""
        return await self._post("generate-improvement-tips", payload)

    async def evaluate_answer(self, **kwargs) -> Dict[str, Any]:
        """Orchestrates standard evaluation using ideal answer, pros/cons, score, and tips sub-endpoints."""
        payload = self._prepare_payload(kwargs)
        q = payload.get("question") or payload.get("question_text") or "Technical Question"
        cand_ans = payload.get("candidate_answer") or payload.get("answer") or payload.get("user_answer") or payload.get("answer_text") or ""
        exp_info = payload.get("expected_answer") or payload.get("expected_info") or payload.get("expected_information") or []

        # 1. Generate Ideal Answer
        ideal_res = await self.generate_ideal_answer(question=q, expected_answer=exp_info)
        ideal_ans = ideal_res.get("ideal_answer", "")

        # 2. Analyze Pros and Cons
        pros_cons = await self.analyze_pros_cons(question=q, candidate_answer=cand_ans, ideal_answer=ideal_ans)
        pros = pros_cons.get("pros", [])
        cons = pros_cons.get("cons", [])

        # 3. Score Answer
        scores = await self.score_answer(question=q, candidate_answer=cand_ans, ideal_answer=ideal_ans)
        
        # 4. Improvement Tips
        tips = await self.generate_improvement_tips(question=q, candidate_answer=cand_ans, ideal_answer=ideal_ans)

        overall_score = scores.get("score", 75)
        tech_score = scores.get("technical_score", overall_score)
        comm_score = scores.get("communication_score", overall_score)
        conf_score = scores.get("confidence_score", overall_score)

        feedback_text = (
            "Pros:\n" + "\n".join([f"• {p}" for p in pros]) +
            "\n\nCons:\n" + "\n".join([f"• {c}" for c in cons])
        )

        return {
            "success": True,
            "evaluation": {
                "correctness": "correct" if overall_score >= 80 else "mostly_correct",
                "feedback": feedback_text,
                "missing_concepts": cons,
                "suggested_improvements": tips.get("improvement_tips", []),
                "technical_score": tech_score,
                "communication_score": comm_score,
                "confidence_score": conf_score,
                "grammar_score": 85,
                "score": overall_score,
            },
            "score": overall_score,
            "technicalAccuracy": tech_score,
            "communication": comm_score,
            "professionalism": conf_score,
            "confidence": conf_score,
            "completeness": overall_score,
            "feedback": feedback_text,
            "improvedAnswer": ideal_ans,
            "ideal_answer": ideal_ans,
            "pros": pros,
            "cons": cons,
            "improvement_tips": tips.get("improvement_tips", []),
        }

    async def generate_final_report(self, **kwargs) -> Dict[str, Any]:
        """Calls POST /generate-final-report endpoint and formats response for database repositories."""
        payload = self._prepare_payload(kwargs)
        res = await self._post("generate-final-report", payload)
        
        if isinstance(res, dict):
            resume_text = payload.get("resume_text") or payload.get("resume") or ""
            
            # Enrich resume skills/projects if missing
            if "skills" not in res:
                from app.services.ai_service import _extract_resume_topics
                extracted = _extract_resume_topics(resume_text)
                res["skills"] = [{"name": s, "category": "Technical"} for s in extracted.get("skills", [])]
                res["projects"] = [
                    {"title": p, "description": f"Key project: {p}", "technologies_used": extracted.get("skills", [])}
                    for p in extracted.get("projects", [])
                ]
                
            summary = res.get("summary") or res.get("response") or "Analysis completed."
            res["summary"] = summary
                
            # Enrich report fields if missing
            score = res.get("overall_score") or res.get("score") or 80
            res["overall_score"] = float(score)
            
            res.setdefault("overall_rating", "Strong Candidate" if score >= 80 else ("Competent" if score >= 70 else "Needs Improvement"))
            res.setdefault("technical_performance", summary)
            res.setdefault("communication_performance", "Clear communication with structured explanations.")
            res.setdefault("confidence_performance", "Demonstrated solid technical confidence.")
            res.setdefault("project_feedback", summary)
                
            strengths = res.get("strengths") or []
            weaknesses = res.get("weaknesses") or []
            recs = res.get("recommendations") or []
            
            res.setdefault("strong_topics", strengths)
            res.setdefault("weak_topics", weaknesses)
            res.setdefault("roadmap", recs)
            res.setdefault("recommended_topics", recs)

        return res or {}


colab_client = ColabAIClient()
