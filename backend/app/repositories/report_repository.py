import uuid
from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.report import InterviewReport


class ReportRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_interview_id(self, interview_id: uuid.UUID) -> Optional[InterviewReport]:
        stmt = select(InterviewReport).where(InterviewReport.interview_id == interview_id)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def create_report(self, interview_id: uuid.UUID, report_data: dict) -> InterviewReport:
        report = InterviewReport(
            interview_id=interview_id,
            overall_score=float(report_data.get("overall_score", 0.0)),
            overall_rating=report_data.get("overall_rating", "Needs Improvement"),
            technical_performance=report_data.get("technical_performance", ""),
            communication_performance=report_data.get("communication_performance", ""),
            confidence_performance=report_data.get("confidence_performance", ""),
            strong_topics=report_data.get("strong_topics", []),
            weak_topics=report_data.get("weak_topics", []),
            skill_ratings=report_data.get("skill_ratings", {}),
            topic_scores=report_data.get("topic_scores", {}),
            project_feedback=report_data.get("project_feedback", ""),
            roadmap=report_data.get("roadmap", []),
            recommended_topics=report_data.get("recommended_topics", []),
        )
        self.session.add(report)
        await self.session.flush()
        return report
