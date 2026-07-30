import uuid
from datetime import datetime, timezone
from typing import Optional, TYPE_CHECKING
from sqlalchemy import Text, ForeignKey, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.database_table_info.interview import InterviewSession
    from app.database_table_info.question import InterviewQuestion
    from app.database_table_info.feedback import AnswerFeedback
    from app.database_table_info.score import AnswerScore


class InterviewAnswer(Base):
    __tablename__ = "interview_answers"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    question_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("interview_questions.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    interview_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False, index=True)
    answer_text: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    # Relationships
    question: Mapped["InterviewQuestion"] = relationship("InterviewQuestion", back_populates="answer")
    interview: Mapped["InterviewSession"] = relationship("InterviewSession", back_populates="answers")
    feedback: Mapped[Optional["AnswerFeedback"]] = relationship("AnswerFeedback", back_populates="answer", uselist=False, cascade="all, delete-orphan")
    score: Mapped[Optional["AnswerScore"]] = relationship("AnswerScore", back_populates="answer", uselist=False, cascade="all, delete-orphan")
