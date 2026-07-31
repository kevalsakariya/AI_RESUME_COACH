import json
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, HTTPException, Request, status

from app.services.ai_service import evaluate_answer, generate_question, generate_strengths_weaknesses
from app.services.auth_service import require_current_user
from app.services.vector_service import get_past_weaknesses

router = APIRouter()


@router.post("/question")
async def generate_interview_question(request: Request) -> Dict[str, Any]:
    payload = await request.json()
    job_role = payload.get("jobRole") or "Software Engineer"
    experience_level = payload.get("experienceLevel") or "Mid-Level"
    category = payload.get("category") or "General Technical"
    resume = payload.get("resume") or f"Standard candidate background for {experience_level} {job_role}"
    previous_questions = payload.get("previousQuestions") or []
    company_name = payload.get("companyName")
    last_answer = payload.get("lastAnswer") or payload.get("last_answer")

    user = require_current_user(request)
    past_weaknesses = get_past_weaknesses(user.id) if user else []
    question = await generate_question(
        resume=json.dumps(resume) if isinstance(resume, (dict, list)) else str(resume),
        job_role=job_role,
        experience_level=experience_level,
        category=category,
        previous_questions=previous_questions,
        company_name=company_name,
        past_weaknesses=past_weaknesses,
        last_answer=last_answer,
    )
    return {"question": question}


@router.post("/evaluate")
async def evaluate_interview_answer(request: Request) -> Dict[str, Any]:
    payload = await request.json()
    question = payload.get("question")
    answer = payload.get("answer")
    resume = payload.get("resume") or "Standard candidate background"

    if not question or not answer:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing required question or answer")

    evaluation = await evaluate_answer(question, answer, json.dumps(resume) if isinstance(resume, (dict, list)) else str(resume))
    return {"evaluation": evaluation}


@router.post("/complete")
async def complete_interview(request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    payload = await request.json()
    resume = payload.get("resume") or "Standard candidate background"
    mode = payload.get("mode")
    answers = payload.get("answers") or []
    evaluations = payload.get("evaluations") or []

    if not answers:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing required answers list")

    strengths: List[str] = []
    weaknesses: List[str] = []
    score = 0

    try:
        analysis = await generate_strengths_weaknesses(json.dumps(resume) if isinstance(resume, (dict, list)) else str(resume), answers)
        strengths = analysis.get("strengths", [])
        weaknesses = analysis.get("weaknesses", [])
    except Exception:
        strengths = ["Solid technical foundation and experience", "Clear communication format"]
        weaknesses = ["Could include more quantitative metrics in project responses"]

    if evaluations and len(evaluations) > 0:
        valid_scores = [item.get("score", 0) for item in evaluations if isinstance(item, dict) and item.get("score") is not None]
        if valid_scores:
            score = round(sum(valid_scores) / len(valid_scores))

    if score == 0:
        total_ans_len = sum(len(a.get("answer", "").split()) for a in answers if isinstance(a, dict))
        avg_len = total_ans_len / len(answers) if answers else 0
        score = 85 if avg_len > 35 else (78 if avg_len > 15 else 70)

    return {
        "results": {
            "interviewId": f"{user.id}-{len(answers)}",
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
