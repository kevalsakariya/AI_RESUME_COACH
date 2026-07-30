import uuid
from datetime import datetime, timezone
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, Float, ForeignKey, DateTime
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.database_table_info.interview import InterviewSession


class InterviewReport(Base):
    __tablename__ = "interview_reports"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    interview_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    overall_score: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    overall_rating: Mapped[str] = mapped_column(String(100), nullable=False)
    technical_performance: Mapped[str] = mapped_column(Text, nullable=False)
    communication_performance: Mapped[str] = mapped_column(Text, nullable=False)
    confidence_performance: Mapped[str] = mapped_column(Text, nullable=False)
    strong_topics: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)
    weak_topics: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)
    skill_ratings: Mapped[dict] = mapped_column(JSONB, nullable=False, default=dict)
    topic_scores: Mapped[dict] = mapped_column(JSONB, nullable=False, default=dict)
    project_feedback: Mapped[str] = mapped_column(Text, nullable=False, default="")
    roadmap: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)
    recommended_topics: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    # Relationships
    interview: Mapped["InterviewSession"] = relationship("InterviewSession", back_populates="report")
