import uuid
from typing import TYPE_CHECKING
from sqlalchemy import Integer, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.database_table_info.answer import InterviewAnswer


class AnswerScore(Base):
    __tablename__ = "answer_scores"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    answer_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("interview_answers.id", ondelete="CASCADE"), nullable=False, unique=True, index=True)
    technical_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    communication_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    confidence_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    grammar_score: Mapped[int] = mapped_column(Integer, nullable=False, default=0)

    # Relationships
    answer: Mapped["InterviewAnswer"] = relationship("InterviewAnswer", back_populates="score")
