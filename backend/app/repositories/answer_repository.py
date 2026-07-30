import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.answer import InterviewAnswer
from app.database_table_info.feedback import AnswerFeedback
from app.database_table_info.score import AnswerScore


class AnswerRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, answer_id: uuid.UUID) -> Optional[InterviewAnswer]:
        stmt = (
            select(InterviewAnswer)
            .where(InterviewAnswer.id == answer_id)
            .options(
                selectinload(InterviewAnswer.question),
                selectinload(InterviewAnswer.feedback),
                selectinload(InterviewAnswer.score),
            )
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_by_interview_id(self, interview_id: uuid.UUID) -> List[InterviewAnswer]:
        stmt = (
            select(InterviewAnswer)
            .where(InterviewAnswer.interview_id == interview_id)
            .options(
                selectinload(InterviewAnswer.question),
                selectinload(InterviewAnswer.feedback),
                selectinload(InterviewAnswer.score),
            )
            .order_by(InterviewAnswer.created_at.asc())
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def create_answer(self, question_id: uuid.UUID, interview_id: uuid.UUID, answer_text: str) -> InterviewAnswer:
        answer = InterviewAnswer(
            question_id=question_id,
            interview_id=interview_id,
            answer_text=answer_text,
        )
        self.session.add(answer)
        await self.session.flush()
        return answer

    async def save_evaluation_and_scores(
        self,
        answer_id: uuid.UUID,
        correctness: str,
        feedback: str,
        missing_concepts: List[str],
        suggested_improvements: List[str],
        technical_score: int,
        communication_score: int,
        confidence_score: int,
        grammar_score: int,
    ) -> InterviewAnswer:
        answer = await self.get_by_id(answer_id)
        if not answer:
            raise ValueError(f"Answer {answer_id} not found")

        af = AnswerFeedback(
            answer_id=answer_id,
            correctness=correctness,
            feedback=feedback,
            missing_concepts=missing_concepts,
            suggested_improvements=suggested_improvements,
        )
        sc = AnswerScore(
            answer_id=answer_id,
            technical_score=technical_score,
            communication_score=communication_score,
            confidence_score=confidence_score,
            grammar_score=grammar_score,
        )
        self.session.add(af)
        self.session.add(sc)
        await self.session.flush()
        return answer
