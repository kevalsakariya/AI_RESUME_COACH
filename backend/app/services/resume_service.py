import uuid
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import NotFoundException, ForbiddenException
from app.repositories.resume_repository import ResumeRepository
from app.services.document_parser import document_parser
from app.integrations.colab_client import colab_client
from app.schemas.resume import ResumeResponse, ResumeAnalysisData


class ResumeService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.resume_repo = ResumeRepository(session)

    async def upload_and_analyze_resume(
        self, user_id: uuid.UUID, file_name: str, file_bytes: bytes
    ) -> ResumeResponse:
        # Step 1: Parse text locally
        extracted_text = document_parser.parse_document(file_name, file_bytes)

        # Step 2: Store base Resume in PostgreSQL
        resume = await self.resume_repo.create_resume(
            user_id=user_id,
            file_name=file_name,
            file_path="",  # Can be mapped to S3 / UploadThing if configured
            raw_text=extracted_text,
        )

        # Step 3: Trigger Colab AI for Resume Analysis
        ai_result = await colab_client.generate_resume_analysis(
            resume_text=extracted_text, user_id=str(user_id)
        )

        # Step 4: Normalize & Store analysis in relational tables
        analyzed_resume = await self.resume_repo.save_resume_analysis(resume.id, ai_result)
        return ResumeResponse.model_validate(analyzed_resume)

    async def get_user_resumes(self, user_id: uuid.UUID) -> List[ResumeResponse]:
        resumes = await self.resume_repo.get_by_user_id(user_id)
        return [ResumeResponse.model_validate(r) for r in resumes]

    async def get_resume_by_id(self, resume_id: uuid.UUID, user_id: uuid.UUID) -> ResumeResponse:
        resume = await self.resume_repo.get_by_id(resume_id)
        if not resume:
            raise NotFoundException("Resume not found")
        if resume.user_id != user_id:
            raise ForbiddenException("You do not have access to this resume")
        return ResumeResponse.model_validate(resume)

    async def delete_resume(self, resume_id: uuid.UUID, user_id: uuid.UUID) -> bool:
        resume = await self.resume_repo.get_by_id(resume_id)
        if not resume:
            raise NotFoundException("Resume not found")
        if resume.user_id != user_id:
            raise ForbiddenException("You do not have access to this resume")
        return await self.resume_repo.delete_resume(resume_id)
