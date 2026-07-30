from datetime import datetime
from typing import Optional, List
from uuid import UUID
from pydantic import BaseModel, ConfigDict, Field


class CreateInterviewRequest(BaseModel):
    resume_id: UUID
    interview_type: str = Field(default="technical", description="technical, behavioral, or system_design")
    difficulty: str = Field(default="medium", description="easy, medium, or hard")
    duration_minutes: int = Field(default=30, ge=10, le=120)


class InterviewResponse(BaseModel):
    id: UUID
    user_id: UUID
    resume_id: UUID
    interview_type: str
    difficulty: str
    duration_minutes: int
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

