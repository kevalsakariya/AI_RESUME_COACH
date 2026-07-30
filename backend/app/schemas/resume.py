from datetime import datetime
from typing import List, Optional, Any, Dict
from uuid import UUID
from pydantic import BaseModel, ConfigDict


class ResumeSkillSchema(BaseModel):
    name: str
    category: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ResumeProjectSchema(BaseModel):
    title: str
    description: Optional[str] = None
    technologies_used: Optional[List[str]] = None

    model_config = ConfigDict(from_attributes=True)


class ResumeExperienceSchema(BaseModel):
    company: str
    role: str
    duration: Optional[str] = None
    description: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ResumeEducationSchema(BaseModel):
    institution: str
    degree: str
    year: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ResumeCertificationSchema(BaseModel):
    name: str
    issuer: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ResumeAnalysisData(BaseModel):
    summary: str
    skills: List[ResumeSkillSchema] = []
    technologies: List[str] = []
    projects: List[ResumeProjectSchema] = []
    experience: List[ResumeExperienceSchema] = []
    education: List[ResumeEducationSchema] = []
    certifications: List[ResumeCertificationSchema] = []
    soft_skills: List[str] = []


class ResumeResponse(BaseModel):
    id: UUID
    user_id: UUID
    file_name: str
    summary: Optional[str] = None
    created_at: datetime
    skills: List[ResumeSkillSchema] = []
    projects: List[ResumeProjectSchema] = []
    experience: List[ResumeExperienceSchema] = []
    education: List[ResumeEducationSchema] = []
    certifications: List[ResumeCertificationSchema] = []
    technologies: List[str] = []
    soft_skills: List[str] = []

    model_config = ConfigDict(from_attributes=True)

