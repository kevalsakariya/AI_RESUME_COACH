import json
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, HTTPException, Request, status

from app.services.ai_service import evaluate_answer, generate_answer_score, generate_question, generate_strengths_weaknesses
from app.services.auth_service import get_current_user_optional, require_current_user
from app.services.vector_service import get_past_weaknesses

router = APIRouter()


def _extract_resume_str(payload: Dict[str, Any], default: str = "Standard candidate background") -> str:
    raw_resume = (
        payload.get("resume")
        or payload.get("resumeContent")
        or payload.get("resume_text")
        or payload.get("parsedContent")
        or payload.get("raw_text")
    )
    if not raw_resume:
        return default
    if isinstance(raw_resume, dict):
        extracted = (
            raw_resume.get("parsedContent")
            or raw_resume.get("raw_text")
            or raw_resume.get("text")
        )
        if extracted:
            return str(extracted)
        return json.dumps(raw_resume)
    return str(raw_resume)


@router.post("/question")
async def generate_interview_question(request: Request) -> Dict[str, Any]:
    payload = await request.json()
    job_role = payload.get("jobRole") or "Software Engineer"
    experience_level = payload.get("experienceLevel") or "Mid-Level"
    category = payload.get("category") or "General Technical"
    default_bg = f"Standard candidate background for {experience_level} {job_role}"
    resume = _extract_resume_str(payload, default=default_bg)
    previous_questions = payload.get("previousQuestions") or []
    company_name = payload.get("companyName")

    user = get_current_user_optional(request)
    past_weaknesses = get_past_weaknesses(user.id) if user and hasattr(user, "id") else []
    question = await generate_question(
        resume=resume,
        job_role=job_role,
        experience_level=experience_level,
        category=category,
        previous_questions=previous_questions,
        company_name=company_name,
        past_weaknesses=past_weaknesses,
    )
    return {"question": question}


@router.post("/evaluate")
async def evaluate_interview_answer(request: Request) -> Dict[str, Any]:
    payload = await request.json()
    question = payload.get("question")
    answer = payload.get("answer")
    resume = _extract_resume_str(payload)

    if not question or not answer:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing required question or answer")

    evaluation = await evaluate_answer(question, answer, resume)
    return {"evaluation": evaluation}


@router.post("/score")
async def generate_interview_score(request: Request) -> Dict[str, Any]:
    payload = await request.json()
    question = payload.get("question")
    user_answer = payload.get("user_answer") or payload.get("answer")
    ideal_answer = payload.get("ideal_answer") or payload.get("llm_generated_answer") or payload.get("expected_info") or ""
    resume = _extract_resume_str(payload)

    if not question or not user_answer:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing required question or answer")

    result = await generate_answer_score(
        question=question,
        user_answer=user_answer,
        ideal_answer=ideal_answer,
        resume=resume,
    )
    return {"scoreResult": result}


@router.post("/complete")
async def complete_interview(request: Request) -> Dict[str, Any]:
    user = get_current_user_optional(request)
    payload = await request.json()
    resume = _extract_resume_str(payload)
    mode = payload.get("mode")
    answers = payload.get("answers") or []
    evaluations = payload.get("evaluations") or []

    if not answers:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing required answers list")

    strengths: List[str] = []
    weaknesses: List[str] = []
    score = 0

    try:
        analysis = await generate_strengths_weaknesses(resume, answers)
        strengths = analysis.get("strengths", [])
        weaknesses = analysis.get("weaknesses", [])
    except Exception:
        strengths = []
        weaknesses = []

    # Merge per-evaluation pros & cons into overall strengths and weaknesses
    if evaluations:
        for ev in evaluations:
            if isinstance(ev, dict):
                p_list = ev.get("pros") or []
                c_list = ev.get("cons") or []
                for p in p_list:
                    if isinstance(p, str) and p and p not in strengths:
                        strengths.append(p)
                for c in c_list:
                    if isinstance(c, str) and c and c not in weaknesses:
                        weaknesses.append(c)

    if not strengths:
        strengths = ["Demonstrated clear technical domain awareness", "Structured responses with technical terminology"]
    if not weaknesses:
        weaknesses = ["Could include more quantitative STAR metrics (e.g. % performance increase, latency reduction)", "Elaborate further on architectural trade-offs under high scale"]

    if evaluations and len(evaluations) > 0:
        extracted_scores = []
        for item in evaluations:
            if isinstance(item, dict):
                sc = item.get("score") or item.get("technicalAccuracy") or item.get("technical_score")
                if sc is not None:
                    try:
                        num = float(sc)
                        if num >= 0:
                            extracted_scores.append(num)
                    except (ValueError, TypeError):
                        pass
        if extracted_scores:
            score = round(sum(extracted_scores) / len(extracted_scores))

    if score == 0:
        score = 75

    return {
        "results": {
            "interviewId": f"{getattr(user, 'id', 'guest')}-{len(answers)}",
            "score": score,
            "strengths": strengths,
            "weaknesses": weaknesses,
            "answers": answers,
            "evaluations": evaluations,
        }
    }


@router.get("/interviews")
async def list_interviews(request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    return {"interviews": []}

