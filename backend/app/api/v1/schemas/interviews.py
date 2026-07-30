import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.middleware.auth import get_current_user_id
from app.schemas.interview import CreateInterviewRequest
from app.schemas.answer import SubmitAnswerRequest
from app.services.interview_service import InterviewService
from app.services.answer_service import AnswerService
from app.services.feedback_service import FeedbackService
from app.services.report_service import ReportService

router = APIRouter(prefix="/interviews", tags=["Interviews"])


@router.post("", status_code=201)
async def create_interview(
    payload: CreateInterviewRequest,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = InterviewService(db)
    interview = await service.create_interview(current_user_id, payload)
    return {"success": True, "data": interview.model_dump(), "message": "Interview session created"}


@router.get("")
async def list_interviews(
    current_user_id: uuid.UUID = Depends(get_current_user_id), db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = InterviewService(db)
    interviews = await service.get_user_interviews(current_user_id)
    return {"success": True, "data": [i.model_dump() for i in interviews], "message": "Interviews retrieved"}


@router.get("/{interview_id}")
async def get_interview(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = InterviewService(db)
    interview = await service.get_interview_by_id(interview_id, current_user_id)
    return {"success": True, "data": interview.model_dump(), "message": "Interview details retrieved"}

@router.post("/{interview_id}/start")
async def start_interview(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = InterviewService(db)
    first_question = await service.start_interview(interview_id, current_user_id)
    return {"success": True, "data": first_question.model_dump(), "message": "Interview started successfully"}


@router.get("/{interview_id}/current-question")
async def get_current_question(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = InterviewService(db)
    current_q = await service.get_current_question(interview_id, current_user_id)
    return {"success": True, "data": current_q.model_dump(), "message": "Current question retrieved"}


@router.post("/{interview_id}/answers")
async def submit_answer(
    interview_id: uuid.UUID,
    payload: SubmitAnswerRequest,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = AnswerService(db)
    result = await service.submit_answer(
        interview_id=interview_id,
        question_id=payload.question_id,
        answer_text=payload.answer_text,
        user_id=current_user_id,
    )
    return {"success": True, "data": result.model_dump(), "message": "Answer evaluated successfully"}


@router.get("/{interview_id}/feedback")
async def get_feedback(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = FeedbackService(db)
    feedback_list = await service.get_interview_feedback(interview_id, current_user_id)
    return {"success": True, "data": [f.model_dump() for f in feedback_list], "message": "Interview feedback retrieved"}


@router.post("/{interview_id}/end")
async def end_interview(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = ReportService(db)
    report = await service.generate_and_save_report(interview_id, current_user_id)
    return {"success": True, "data": report.model_dump(), "message": "Interview finalized and report generated"}


@router.get("/{interview_id}/report")
async def get_report(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = ReportService(db)
    report = await service.get_report(interview_id, current_user_id)
    return {"success": True, "data": report.model_dump(), "message": "Interview report retrieved"}
