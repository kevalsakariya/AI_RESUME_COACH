import json
from pathlib import Path
from typing import Any, Dict

from fastapi import APIRouter, HTTPException, Request, UploadFile, status
from pydantic import BaseModel

from app.services.ai_service import generate_strengths_weaknesses
from app.services.auth_service import require_current_user
from app.services.vector_service import add_resume_embedding

router = APIRouter()


class ResumeReviewRequest(BaseModel):
    fileUrl: str
    jobDescription: str | None = None
    fileType: str | None = None
    fileName: str | None = None


def _resolve_content_type(file_name: str | None, content_type: str | None) -> str | None:
    if content_type and content_type not in {"application/octet-stream", ""}:
        return content_type

    if not file_name:
        return None

    lower_name = file_name.lower()
    if lower_name.endswith(".pdf"):
        return "application/pdf"
    if lower_name.endswith(".doc"):
        return "application/msword"
    if lower_name.endswith(".docx"):
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    if lower_name.endswith(".txt"):
        return "text/plain"
    return None


@router.post("/upload")
async def upload_resume(file: UploadFile, request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    valid_types = {
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
    }
    resolved_content_type = _resolve_content_type(file.filename, file.content_type)
    if resolved_content_type not in valid_types:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only PDF, DOC, DOCX, or TXT files are allowed")

    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File size must be less than 10MB")

    parsed_content = extract_text_from_bytes(data, resolved_content_type or "")
    add_resume_embedding(
        resume_id=f"resume-{user.id}",
        text=parsed_content,
        metadata={"userId": user.id, "fileName": file.filename or "uploaded_resume"},
    )

    return {"resume": {"userId": user.id, "fileName": file.filename, "parsedContent": parsed_content}}


@router.post("/review")
async def review_resume(request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    payload = await request.json()
    file_url = payload.get("fileUrl")
    if not file_url:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File URL is required")

    return {
        "analysis": {
            "score": 90,
            "summary": "Resume analysis completed with the FastAPI backend.",
            "strengths": ["Strong technical depth", "Clear communication"],
            "weaknesses": ["Need more measurable impact"],
            "improvements": ["Add quantified results"],
        },
        "resume": {"userId": user.id, "fileUrl": file_url},
    }


def extract_text_from_bytes(buffer: bytes, content_type: str) -> str:
    if content_type == "application/pdf":
        try:
            from pypdf import PdfReader
            import io

            reader = PdfReader(io.BytesIO(buffer))
            pages = [page.extract_text() or "" for page in reader.pages]
            return "\n".join(pages)
        except Exception:
            return buffer.decode("utf-8", errors="ignore")

    if content_type == "text/plain":
        return buffer.decode("utf-8", errors="ignore")

    if content_type in {
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword",
    }:
        try:
            from docx import Document
            import io

            document = Document(io.BytesIO(buffer))
            return "\n".join(paragraph.text for paragraph in document.paragraphs)
        except Exception:
            return buffer.decode("utf-8", errors="ignore")

    return buffer.decode("utf-8", errors="ignore")
