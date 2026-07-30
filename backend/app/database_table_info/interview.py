import uuid
from datetime import datetime, timezone
from typing import List, Optional, TYPE_CHECKING
from sqlalchemy import String, Integer, ForeignKey, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

if TYPE_CHECKING:
    from app.database_table_info.user import User
    from app.database_table_info.resume import Resume
    from app.database_table_info.question import InterviewQuestion
    from app.database_table_info.answer import InterviewAnswer
    from app.database_table_info.memory import InterviewSummary, WeakTopic, StrongTopic, InterviewSessionState
    from app.database_table_info.report import InterviewReport


class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    resume_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("resumes.id", ondelete="CASCADE"), nullable=False, index=True)
    interview_type: Mapped[str] = mapped_column(String(50), nullable=False, default="technical")
    difficulty: Mapped[str] = mapped_column(String(50), nullable=False, default="medium")
    duration_minutes: Mapped[int] = mapped_column(Integer, nullable=False, default=30)
    status: Mapped[str] = mapped_column(String(50), nullable=False, default="PENDING")  # PENDING, ACTIVE, COMPLETED, CANCELLED
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc)
    )

    # Relationships
    user: Mapped["User"] = relationship("User", back_populates="interviews")
    resume: Mapped["Resume"] = relationship("Resume", back_populates="interviews")
    questions: Mapped[List["InterviewQuestion"]] = relationship("InterviewQuestion", back_populates="interview", cascade="all, delete-orphan")
    answers: Mapped[List["InterviewAnswer"]] = relationship("InterviewAnswer", back_populates="interview", cascade="all, delete-orphan")
    summary: Mapped[Optional["InterviewSummary"]] = relationship("InterviewSummary", back_populates="interview", uselist=False, cascade="all, delete-orphan")
    weak_topics: Mapped[List["WeakTopic"]] = relationship("WeakTopic", back_populates="interview", cascade="all, delete-orphan")
    strong_topics: Mapped[List["StrongTopic"]] = relationship("StrongTopic", back_populates="interview", cascade="all, delete-orphan")
    session_state: Mapped[Optional["InterviewSessionState"]] = relationship("InterviewSessionState", back_populates="interview", uselist=False, cascade="all, delete-orphan")
    report: Mapped[Optional["InterviewReport"]] = relationship("InterviewReport", back_populates="interview", uselist=False, cascade="all, delete-orphan")
