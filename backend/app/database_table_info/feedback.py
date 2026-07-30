import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.database_table_info.answer import InterviewAnswer


class AnswerFeedback(Base):
    __tablename__ = "answer_feedback"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    answer_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("interview_answers.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    correctness: Mapped[str] = mapped_column(String(50), nullable=False)  # correct, mostly_correct, partially_correct, incorrect
    feedback: Mapped[str] = mapped_column(Text, nullable=False)
    missing_concepts: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)
    suggested_improvements: Mapped[dict] = mapped_column(JSONB, nullable=False, default=list)

    # Relationships
    answer: Mapped["InterviewAnswer"] = relationship("InterviewAnswer", back_populates="feedback")
