from datetime import datetime
from typing import List, Dict, Any
from uuid import UUID
from pydantic import BaseModel, ConfigDict


class ReportResponse(BaseModel):
    id: UUID
    interview_id: UUID
    overall_score: float
    overall_rating: str
    technical_performance: str
    communication_performance: str
    confidence_performance: str
    strong_topics: List[str]
    weak_topics: List[str]
    skill_ratings: Dict[str, float]
    topic_scores: Dict[str, float]
    project_feedback: str
    roadmap: List[str]
    recommended_topics: List[str]
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

