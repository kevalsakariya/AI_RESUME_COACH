import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.question import InterviewQuestion


class QuestionRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, question_id: uuid.UUID) -> Optional[InterviewQuestion]:
        stmt = select(InterviewQuestion).where(InterviewQuestion.id == question_id)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_by_interview_id(self, interview_id: uuid.UUID) -> List[InterviewQuestion]:
        stmt = (
            select(InterviewQuestion)
            .where(InterviewQuestion.interview_id == interview_id)
            .order_by(InterviewQuestion.question_number.asc())
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_by_fingerprint(self, interview_id: uuid.UUID, fingerprint: str) -> Optional[InterviewQuestion]:
        stmt = select(InterviewQuestion).where(
            InterviewQuestion.interview_id == interview_id,
            InterviewQuestion.fingerprint == fingerprint
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def create_question(
        self,
        interview_id: uuid.UUID,
        question_number: int,
        question_text: str,
        expected_information: List[str],
        topic: str,
        difficulty: str,
        question_type: str,
        fingerprint: str,
    ) -> InterviewQuestion:
        question = InterviewQuestion(
            interview_id=interview_id,
            question_number=question_number,
            question_text=question_text,
            expected_information=expected_information,
            topic=topic,
            difficulty=difficulty,
            question_type=question_type,
            fingerprint=fingerprint,
        )
        self.session.add(question)
        await self.session.flush()
        return question
