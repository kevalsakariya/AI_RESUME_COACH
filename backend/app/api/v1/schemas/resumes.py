import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.middleware.auth import get_current_user_id
from app.utils.validators import validate_file_upload
from app.services.resume_service import ResumeService

router = APIRouter(prefix="/resumes", tags=["Resumes"])


@router.post("", status_code=201)
async def upload_resume(
    file: UploadFile = File(...),
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    file_bytes = await file.read()
    validate_file_upload(file.filename, file_bytes)

    service = ResumeService(db)
    resume = await service.upload_and_analyze_resume(
        user_id=current_user_id, file_name=file.filename, file_bytes=file_bytes
    )
    return {"success": True, "data": resume.model_dump(), "message": "Resume uploaded and analyzed successfully"}


@router.get("")
async def list_resumes(
    current_user_id: uuid.UUID = Depends(get_current_user_id), db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = ResumeService(db)
    resumes = await service.get_user_resumes(current_user_id)
    return {"success": True, "data": [r.model_dump() for r in resumes], "message": "Resumes retrieved"}


@router.get("/{resume_id}")
async def get_resume(
    resume_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = ResumeService(db)
    resume = await service.get_resume_by_id(resume_id, current_user_id)
    return {"success": True, "data": resume.model_dump(), "message": "Resume retrieved"}


@router.get("/{resume_id}/analysis")
async def get_resume_analysis(
    resume_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = ResumeService(db)
    resume = await service.get_resume_by_id(resume_id, current_user_id)
    return {"success": True, "data": resume.model_dump(), "message": "Resume analysis retrieved"}


@router.delete("/{resume_id}")
async def delete_resume(
    resume_id: uuid.UUID,
    current_user_id: uuid.UUID = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
) -> Dict[str, Any]:
    service = ResumeService(db)
    await service.delete_resume(resume_id, current_user_id)
    return {"success": True, "data": {}, "message": "Resume deleted successfully"}
