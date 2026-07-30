import uuid
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.answer_repository import AnswerRepository
from app.repositories.interview_repository import InterviewRepository
from app.schemas.answer import AnswerResponse
from app.core.exceptions import NotFoundException, ForbiddenException


class FeedbackService:
    def __init__(self, session: AsyncSession):
        self.answer_repo = AnswerRepository(session)
        self.interview_repo = InterviewRepository(session)

    async def get_interview_feedback(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> List[AnswerResponse]:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")

        answers = await self.answer_repo.get_by_interview_id(interview_id)
        return [AnswerResponse.model_validate(a) for a in answers]
