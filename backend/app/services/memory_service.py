import uuid
from typing import List, Dict, Any
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.memory import InterviewSummary, WeakTopic, StrongTopic
from app.database_table_info.answer import InterviewAnswer


class MemoryService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def update_topic_memory(
        self, interview_id: uuid.UUID, weak_topics: List[str], strong_topics: List[str]
    ):
        for wt in weak_topics:
            stmt = select(WeakTopic).where(WeakTopic.interview_id == interview_id, WeakTopic.topic_name == wt)
            res = await self.session.execute(stmt)
            existing = res.scalar_one_or_none()
            if existing:
                existing.occurrences += 1
            else:
                self.session.add(WeakTopic(interview_id=interview_id, topic_name=wt, occurrences=1))

        for st in strong_topics:
            stmt = select(StrongTopic).where(StrongTopic.interview_id == interview_id, StrongTopic.topic_name == st)
            res = await self.session.execute(stmt)
            existing = res.scalar_one_or_none()
            if existing:
                existing.occurrences += 1
            else:
                self.session.add(StrongTopic(interview_id=interview_id, topic_name=st, occurrences=1))

        await self.session.flush()

    async def update_session_summary(self, interview_id: uuid.UUID, answers: List[InterviewAnswer]):
        if len(answers) % 3 != 0 and len(answers) != 1:
            return

        stmt = select(InterviewSummary).where(InterviewSummary.interview_id == interview_id)
        res = await self.session.execute(stmt)
        summary_obj = res.scalar_one_or_none()

        if not summary_obj:
            summary_obj = InterviewSummary(interview_id=interview_id, summary_text="")
            self.session.add(summary_obj)

        total_ans = len(answers)
        correct_count = sum(
            1 for a in answers if a.feedback and a.feedback.correctness in ("correct", "mostly_correct")
        )
        avg_tech = 0
        if total_ans > 0:
            tech_scores = [a.score.technical_score for a in answers if a.score]
            avg_tech = sum(tech_scores) // len(tech_scores) if tech_scores else 0

        summary_text = (
            f"Completed {total_ans} questions so far. Candidate scored an average technical accuracy of {avg_tech}%. "
            f"Demonstrated solid answers in {correct_count}/{total_ans} topics."
        )
        summary_obj.summary_text = summary_text
        await self.session.flush()
