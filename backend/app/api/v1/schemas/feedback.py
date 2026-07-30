import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.middleware.auth import get_current_user_id
from app.services.feedback_service import FeedbackService

router = APIRouter(prefix="/feedback", tags=["Feedback"])


@router.get("/{interview_id}")
async def get_feedback(
    interview_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = FeedbackService(db)
    feedback_list = await service.get_interview_feedback(interview_id, current_user_id)
    return {"success": True, "data": [f.model_dump() for f in feedback_list], "message": "Feedback retrieved"}
