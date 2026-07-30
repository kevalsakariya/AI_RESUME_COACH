from datetime import datetime
from typing import List, Optional
from uuid import UUID
from pydantic import BaseModel, ConfigDict


class QuestionResponse(BaseModel):
    id: UUID
    interview_id: UUID
    question_number: int
    question_text: str
    expected_information: List[str]
    topic: str
    difficulty: str
    question_type: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

