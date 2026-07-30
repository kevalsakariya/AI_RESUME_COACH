import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.interview import InterviewSession
from app.database_table_info.memory import InterviewSummary, WeakTopic, StrongTopic, InterviewSessionState


class InterviewRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, interview_id: uuid.UUID) -> Optional[InterviewSession]:
        stmt = (
            select(InterviewSession)
            .where(InterviewSession.id == interview_id)
            .options(
                selectinload(InterviewSession.resume),
                selectinload(InterviewSession.questions),
                selectinload(InterviewSession.summary),
                selectinload(InterviewSession.weak_topics),
                selectinload(InterviewSession.strong_topics),
                selectinload(InterviewSession.session_state),
                selectinload(InterviewSession.report),
            )
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_by_user_id(self, user_id: uuid.UUID) -> List[InterviewSession]:
        stmt = (
            select(InterviewSession)
            .where(InterviewSession.user_id == user_id)
            .order_by(InterviewSession.created_at.desc())
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def create_interview(
        self, user_id: uuid.UUID, resume_id: uuid.UUID, interview_type: str, difficulty: str, duration_minutes: int
    ) -> InterviewSession:
        interview = InterviewSession(
            user_id=user_id,
            resume_id=resume_id,
            interview_type=interview_type,
            difficulty=difficulty,
            duration_minutes=duration_minutes,
            status="PENDING",
        )
        self.session.add(interview)
        await self.session.flush()

        # Initialize Session State & Summary
        session_state = InterviewSessionState(
            interview_id=interview.id,
            current_step=0,
            total_questions=max(5, duration_minutes // 3),
            is_finished=False,
        )
        summary = InterviewSummary(interview_id=interview.id, summary_text="Interview session created.")

        self.session.add(session_state)
        self.session.add(summary)
        await self.session.flush()
        return interview

    async def update_status(self, interview_id: uuid.UUID, status: str) -> Optional[InterviewSession]:
        interview = await self.get_by_id(interview_id)
        if interview:
            interview.status = status
            await self.session.flush()
        return interview
