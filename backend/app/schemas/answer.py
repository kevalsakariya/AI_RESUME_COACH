from datetime import datetime
from typing import Optional
from uuid import UUID
from pydantic import BaseModel, ConfigDict, Field
from app.schemas.question import QuestionResponse
from app.schemas.feedback import FeedbackResponse, ScoreResponse


class SubmitAnswerRequest(BaseModel):
    question_id: UUID
    answer_text: str = Field(..., min_length=2)


class AnswerResponse(BaseModel):
    id: UUID
    question_id: UUID
    interview_id: UUID
    answer_text: str
    created_at: datetime
    feedback: Optional[FeedbackResponse] = None
    score: Optional[ScoreResponse] = None

    model_config = ConfigDict(from_attributes=True)



class AnswerSubmissionResponse(BaseModel):
    answer_id: UUID
    evaluation: FeedbackResponse
    scores: ScoreResponse
    next_question: Optional[QuestionResponse] = None
