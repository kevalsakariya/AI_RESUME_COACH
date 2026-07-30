from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field
from app.integrations.colab_client import colab_client
from app.core.exceptions import ColabServiceException
from app.core.logging import logger


class EvaluationResult(BaseModel):
    technicalAccuracy: float = Field(...)
    communication: float = Field(...)
    professionalism: float = Field(...)
    confidence: float = Field(...)
    completeness: float = Field(...)
    feedback: str = Field(...)
    improvedAnswer: str = Field(...)


class StrengthsWeaknessesResult(BaseModel):
    strengths: List[str] = Field(default_factory=list)
    weaknesses: List[str] = Field(default_factory=list)


async def generate_question(
    resume: str,
    job_role: str,
    experience_level: str,
    category: str,
    previous_questions: Optional[List[str]] = None,
    company_name: Optional[str] = None,
    past_weaknesses: Optional[List[str]] = None,
    last_answer: Optional[str] = None,
) -> str:
    """Generate an interview question directly via remote LLM backend (Colab / Vast.ai)."""
    prev_q = previous_questions or []
    try:
        if last_answer:
            result = await colab_client.generate_next_question(
                resume=resume,
                job_role=job_role,
                experience_level=experience_level,
                category=category,
                previous_questions=prev_q,
                company_name=company_name,
                past_weaknesses=past_weaknesses or [],
                last_answer=last_answer,
            )
        else:
            result = await colab_client.generate_question(
                resume=resume,
                job_role=job_role,
                experience_level=experience_level,
                category=category,
                previous_questions=prev_q,
                company_name=company_name,
                past_weaknesses=past_weaknesses or [],
            )

        question = result.get("question") if isinstance(result, dict) else None
        if question:
            return question
    except Exception as e:
        logger.error("generate_question_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate question from AI server: {str(e)}")

    raise ColabServiceException("AI server did not return a valid question.")


async def evaluate_answer(question: str, answer: str, resume: str) -> Dict[str, Any]:
    """Evaluate candidate's answer directly via remote LLM backend (Colab / Vast.ai)."""
    try:
        result = await colab_client.evaluate_answer(
            question=question,
            answer=answer,
            resume=resume,
        )
    except Exception as e:
        logger.error("evaluate_answer_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to evaluate answer from AI server: {str(e)}")

    eval_data = result.get("evaluation", result) if isinstance(result, dict) else {}
    if not eval_data or not isinstance(eval_data, dict):
        raise ColabServiceException("AI server returned invalid evaluation format.")

    tech = float(eval_data.get("technicalAccuracy", eval_data.get("score", 75)))
    comm = float(eval_data.get("communication", eval_data.get("score", 75)))
    prof = float(eval_data.get("professionalism", eval_data.get("score", 80)))
    conf = float(eval_data.get("confidence", eval_data.get("score", 70)))
    comp = float(eval_data.get("completeness", eval_data.get("score", 75)))
    score = round(eval_data.get("score", (tech + comm + prof + conf + comp) / 5))

    return {
        "score": score,
        "technicalAccuracy": tech,
        "communication": comm,
        "professionalism": prof,
        "confidence": conf,
        "completeness": comp,
        "feedback": eval_data.get("feedback", ""),
        "improvedAnswer": eval_data.get("improvedAnswer") or eval_data.get("improved_answer") or "",
    }


async def generate_strengths_weaknesses(
    resume: str, interview_answers: List[Dict[str, str]]
) -> Dict[str, List[str]]:
    """Generate candidate strengths and weaknesses directly via remote LLM backend (Colab / Vast.ai)."""
    try:
        result = await colab_client.generate_strengths_weaknesses(
            resume=resume,
            interview_answers=interview_answers,
        )
    except Exception as e:
        logger.error("generate_strengths_weaknesses_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate analysis from AI server: {str(e)}")

    if not isinstance(result, dict):
        raise ColabServiceException("AI server returned invalid strengths/weaknesses format.")

    return {
        "strengths": result.get("strengths", []),
        "weaknesses": result.get("weaknesses", []),
    }
