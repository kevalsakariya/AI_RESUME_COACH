from typing import List, Optional
from uuid import UUID
from pydantic import BaseModel, ConfigDict


class ScoreResponse(BaseModel):
    technical_score: int
    communication_score: int
    confidence_score: int
    grammar_score: int

    model_config = ConfigDict(from_attributes=True)


class FeedbackResponse(BaseModel):
    correctness: str
    feedback: str
    missing_concepts: List[str]
    suggested_improvements: List[str]

    model_config = ConfigDict(from_attributes=True)

