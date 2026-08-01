import uuid
from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.resume import (
    Resume,
    ResumeSkill,
    ResumeProject,
    ResumeExperience,
    ResumeEducation,
    ResumeCertification,
    ResumeTechnology,
    ResumeSoftSkill,
)


class ResumeRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, resume_id: uuid.UUID) -> Optional[Resume]:
        stmt = (
            select(Resume)
            .where(Resume.id == resume_id)
            .options(
                selectinload(Resume.skills),
                selectinload(Resume.projects),
                selectinload(Resume.experiences),
                selectinload(Resume.educations),
                selectinload(Resume.certifications),
                selectinload(Resume.technologies),
                selectinload(Resume.soft_skills),
            )
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_by_user_id(self, user_id: uuid.UUID) -> List[Resume]:
        stmt = (
            select(Resume)
            .where(Resume.user_id == user_id)
            .options(
                selectinload(Resume.skills),
                selectinload(Resume.projects),
                selectinload(Resume.experiences),
                selectinload(Resume.educations),
                selectinload(Resume.certifications),
                selectinload(Resume.technologies),
                selectinload(Resume.soft_skills),
            )
            .order_by(Resume.created_at.desc())
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def create_resume(self, user_id: uuid.UUID, file_name: str, file_path: str, raw_text: str) -> Resume:
        resume = Resume(
            user_id=user_id,
            file_name=file_name,
            file_path=file_path,
            raw_text=raw_text,
        )
        self.session.add(resume)
        await self.session.flush()
        return resume

    async def save_resume_analysis(self, resume_id: uuid.UUID, analysis_data: dict) -> Resume:
        resume = await self.get_by_id(resume_id)
        if not resume:
            raise ValueError(f"Resume {resume_id} not found")

        resume.summary = analysis_data.get("summary", "")
        resume.raw_analysis = analysis_data

        # Populate relational items
        for skill in analysis_data.get("skills", []):
            name = skill.get("name") if isinstance(skill, dict) else str(skill)
            category = skill.get("category") if isinstance(skill, dict) else None
            if name:
                self.session.add(ResumeSkill(resume_id=resume.id, name=name, category=category))

        for proj in analysis_data.get("projects", []):
            if isinstance(proj, dict):
                self.session.add(
                    ResumeProject(
                        resume_id=resume.id,
                        title=proj.get("title", "Project"),
                        description=proj.get("description", ""),
                        technologies_used=proj.get("technologies_used", []),
                    )
                )

        for exp in analysis_data.get("experience", []):
            if isinstance(exp, dict):
                self.session.add(
                    ResumeExperience(
                        resume_id=resume.id,
                        company=exp.get("company", ""),
                        role=exp.get("role", ""),
                        duration=exp.get("duration", ""),
                        description=exp.get("description", ""),
                    )
                )

        for edu in analysis_data.get("education", []):
            if isinstance(edu, dict):
                self.session.add(
                    ResumeEducation(
                        resume_id=resume.id,
                        institution=edu.get("institution", ""),
                        degree=edu.get("degree", ""),
                        year=edu.get("year", ""),
                    )
                )

        for cert in analysis_data.get("certifications", []):
            name = cert.get("name") if isinstance(cert, dict) else str(cert)
            issuer = cert.get("issuer") if isinstance(cert, dict) else None
            if name:
                self.session.add(ResumeCertification(resume_id=resume.id, name=name, issuer=issuer))

        for tech in analysis_data.get("technologies", []):
            tech_name = tech if isinstance(tech, str) else tech.get("name")
            if tech_name:
                self.session.add(ResumeTechnology(resume_id=resume.id, name=tech_name))

        for soft in analysis_data.get("soft_skills", []):
            soft_name = soft if isinstance(soft, str) else soft.get("name")
            if soft_name:
                self.session.add(ResumeSoftSkill(resume_id=resume.id, name=soft_name))

        await self.session.flush()
        return resume

    async def update_resume_text(self, resume_id: uuid.UUID, raw_text: str) -> Resume:
        resume = await self.get_by_id(resume_id)
        if not resume:
            raise ValueError(f"Resume {resume_id} not found")
        
        resume.raw_text = raw_text
        await self.session.flush()
        return resume

    async def delete_resume(self, resume_id: uuid.UUID) -> bool:
        resume = await self.get_by_id(resume_id)
        if resume:
            await self.session.delete(resume)
            await self.session.flush()
            return True
        return False
