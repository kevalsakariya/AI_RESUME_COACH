import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.middleware.auth import get_current_user_id
from app.schemas.answer import SubmitAnswerRequest
from app.services.answer_service import AnswerService

router = APIRouter(prefix="/answers", tags=["Answers"])


@router.post("", status_code=200)
async def submit_answer_direct(
    payload: SubmitAnswerRequest,
    interview_id: uuid.UUID,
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
    return {"success": True, "data": result.model_dump(), "message": "Answer submitted successfully"}
