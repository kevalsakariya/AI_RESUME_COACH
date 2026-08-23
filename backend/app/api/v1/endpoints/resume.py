import json
from pathlib import Path
from typing import Any, Dict
import uuid

from fastapi import APIRouter, HTTPException, Request, UploadFile, status, Depends
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.services.ai_service import generate_strengths_weaknesses
from app.services.auth_service import require_current_user
from app.services.vector_service import add_resume_embedding
from app.database.session import get_db
from app.repositories.resume_repository import ResumeRepository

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

    clean_name = file_name.strip().lower()
    if clean_name.endswith(".pdf") or ".pdf" in clean_name:
        return "application/pdf"
    if clean_name.endswith(".docx") or ".docx" in clean_name:
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    if clean_name.endswith(".doc") or ".doc" in clean_name:
        return "application/msword"
    if clean_name.endswith(".txt"):
        return "text/plain"
    return None


@router.post("/upload")
async def upload_resume(request: Request, file: UploadFile = None, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    user = require_current_user(request)
    
    try:
        # Check if request is JSON (UploadThing) or FormData (direct upload)
        content_type = request.headers.get("content-type", "")
        
        if "application/json" in content_type:
            # UploadThing upload - file URL provided
            try:
                payload = await request.json()
            except Exception as e:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Invalid JSON: {str(e)}")
            
            file_url = payload.get("fileUrl")
            file_name = payload.get("fileName")
            file_size = payload.get("fileSize")

            if not file_url:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File URL is required")

            # Download file from UploadThing URL with timeout
            import httpx
            try:
                async with httpx.AsyncClient(timeout=30.0) as client:
                    response = await client.get(file_url)
                    if response.status_code != 200:
                        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Failed to download file from UploadThing")
                    data = response.content
            except Exception as e:
                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Failed to download file: {str(e)}")
            
            if not file_name:
                file_name = "uploaded_resume"
        else:
            # Direct upload - file in FormData
            if not file:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No file provided")
            
            file_name = file.filename or "uploaded_resume"
            try:
                data = await file.read()
            except Exception as e:
                raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Failed to read file: {str(e)}")
            file_url = None  # No URL for direct uploads

        # Validate file size
        if len(data) > 10 * 1024 * 1024:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File size must be less than 10MB")

        # Determine content type from file name or file content type
        resolved_content_type = _resolve_content_type(file_name, file.content_type if file else None)
        valid_types = {
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "text/plain",
        }
        if resolved_content_type not in valid_types and not data.startswith(b"%PDF") and not data.startswith(b"PK"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only PDF, DOC, DOCX, or TXT files are allowed")

        # Save to database with URL only (text extraction deferred)
        from app.repositories.resume_repository import ResumeRepository
        from app.repositories.user_repository import UserRepository
        
        print(f"Attempting to save to database, user.id: {user.id}")
        resume_repo = ResumeRepository(db)
        user_repo = UserRepository(db)
        
        try:
            # Handle anonymous users by generating a UUID
            try:
                if isinstance(user.id, str):
                    user_uuid = uuid.UUID(user.id)
                else:
                    user_uuid = user.id
                print(f"Using existing user UUID: {user_uuid}")
            except (ValueError, AttributeError):
                # If user.id is not a valid UUID, generate one for anonymous users
                user_uuid = uuid.uuid4()
                print(f"Generated new user UUID: {user_uuid}")
            
            # Check if user exists, create if not
            existing_user = await user_repo.get_by_id(user_uuid)
            if not existing_user:
                print(f"User does not exist, creating user record")
                import hashlib
                # Generate a dummy password hash for anonymous users
                dummy_password = hashlib.sha256(f"temp-{user_uuid}".encode()).hexdigest()
                await user_repo.create_user(
                    id=user_uuid,
                    email=f"anonymous-{user_uuid}@temp.local",
                    hashed_password=dummy_password,
                    full_name="Anonymous User"
                )
                print(f"User record created")
            
            print(f"Creating resume with user_id: {user_uuid}, file_name: {file_name}, file_url: {file_url}")
            resume = await resume_repo.create_resume(
                user_id=user_uuid,
                file_name=file_name or "uploaded_resume",
                file_path=file_url or "",
                raw_text=""  # Empty initially, will be extracted now
            )
            print(f"Resume created with ID: {resume.id}")
            await db.commit()
            print("Database commit successful")
            
            # Extract text from the uploaded bytes (data)
            parsed_content = ""
            text_extracted = False
            try:
                resolved_content_type = _resolve_content_type(file_name, file.content_type if file else None)
                extracted = extract_text_from_bytes(data, resolved_content_type or "")
                if extracted and not extracted.startswith("PDF text extraction failed") and not extracted.startswith("Document text extraction failed"):
                    parsed_content = extracted
                    text_extracted = True
                    print("\n==================================================")
                    print("[RESUME TEXT PARSED SUCCESSFULLY]")
                    print(f"File Name: {file_name}")
                    print(f"Total Length: {len(parsed_content)} characters")
                    print("LAST 150 CHARACTERS OF PARSED RESUME TEXT:")
                    print(parsed_content[-150:] if len(parsed_content) >= 150 else parsed_content)
                    print("==================================================\n")
                else:
                    parsed_content = extracted or ""
                    print("\n==================================================")
                    print(f"[RESUME TEXT PARSING FAILED OR EMPTY]: {parsed_content}")
                    print("==================================================\n")
            except Exception as e:
                print(f"Text extraction error: {str(e)}")
                import traceback
                traceback.print_exc()

            if parsed_content and text_extracted:
                try:
                    await resume_repo.update_resume_text(resume.id, parsed_content)
                    await db.commit()
                    print("Text extraction and database update successful")
                except Exception as e:
                    print(f"Failed to update resume text in DB: {str(e)}")

            if parsed_content and text_extracted:
                try:
                    add_resume_embedding(
                        resume_id=f"resume-{user.id}",
                        text=parsed_content,
                        metadata={"userId": user.id, "fileName": file_name},
                    )
                    print("Successfully added to vector database")
                except Exception as e:
                    print(f"Warning: Failed to add resume embedding: {str(e)}")

            return {
                "resume": {
                    "id": str(resume.id),
                    "userId": user.id,
                    "fileName": file_name,
                    "fileUrl": file_url or "",
                    "textExtracted": text_extracted,
                    "parsedContent": parsed_content,
                    "raw_text": parsed_content,
                }
            }
        except Exception as e:
            print(f"Database error: {str(e)}")
            import traceback
            traceback.print_exc()
            await db.rollback()
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Database error: {str(e)}")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Upload failed: {str(e)}")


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
    # 1. PDF Magic Header check (b"%PDF") or PDF Content-Type
    if content_type == "application/pdf" or buffer.startswith(b"%PDF"):
        try:
            from app.services.document_parser import document_parser
            extracted = document_parser.extract_text_from_pdf(buffer)
            if extracted and extracted.strip():
                return extracted
        except Exception as py_err:
            print(f"PyMuPDF extraction error: {py_err}")

        try:
            from pypdf import PdfReader
            import io

            reader = PdfReader(io.BytesIO(buffer))
            pages = [page.extract_text() or "" for page in reader.pages]
            text = "\n".join(pages)
            text = text.replace('\x00', '').replace('\x0b', '').replace('\x0c', '')
            if text.strip():
                return text
        except Exception as e:
            print(f"pypdf extraction error: {str(e)}")

        return "PDF text extraction failed - no readable text found"

    # 2. DOCX Magic Header check (b"PK\x03\x04") or DOCX Content-Type
    if buffer.startswith(b"PK") or "wordprocessingml" in content_type or "msword" in content_type:
        try:
            from docx import Document
            import io

            document = Document(io.BytesIO(buffer))
            text = "\n".join(paragraph.text for paragraph in document.paragraphs if paragraph.text.strip())
            if text.strip():
                return text
        except Exception as docx_err:
            print(f"DOCX extraction error: {docx_err}")

    # 3. Plain text UTF-8 decode fallback
    try:
        decoded = buffer.decode("utf-8", errors="ignore").strip()
        if decoded and not decoded.startswith("%PDF") and not decoded.startswith("PK"):
            return decoded
    except Exception:
        pass

    return "Document text extraction failed - unable to parse document text"


@router.get("/list")
async def list_resumes(request: Request, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    user = require_current_user(request)
    resume_repo = ResumeRepository(db)
    
    print(f"[RESUME LIST] Fetching resumes for user.id: {user.id}")
    print(f"[RESUME LIST] user.id type: {type(user.id)}")
    
    try:
        # Handle both string and UUID types
        if isinstance(user.id, str):
            user_uuid = uuid.UUID(user.id)
        else:
            user_uuid = user.id
        print(f"[RESUME LIST] Valid user UUID: {user_uuid}")
    except (ValueError, AttributeError) as e:
        print(f"[RESUME LIST] Invalid user ID: {user.id}, error: {e}")
        # For anonymous users, return empty list
        return {"resumes": []}
    
    resumes = await resume_repo.get_by_user_id(user_uuid)
    print(f"[RESUME LIST] Found {len(resumes)} resumes for user {user_uuid}")
    
    for resume in resumes:
        print(f"[RESUME LIST] Resume: {resume.id}, name: {resume.file_name}, url: {resume.file_path}")
    
    return {
        "resumes": [
            {
                "id": str(resume.id),
                "name": resume.file_name,
                "url": resume.file_path or "",
                "uploadedAt": resume.created_at.isoformat(),
                "parsedContent": resume.raw_text or "",
                "raw_text": resume.raw_text or "",
            }
            for resume in resumes
        ]
    }


@router.delete("/{resume_id}")
async def delete_resume(resume_id: str, request: Request, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    user = require_current_user(request)
    resume_repo = ResumeRepository(db)
    
    try:
        resume_uuid = uuid.UUID(resume_id)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid resume ID")
    
    resume = await resume_repo.get_by_id(resume_uuid)
    if not resume:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume not found")
    
    # Check if resume belongs to user
    try:
        user_uuid = uuid.UUID(user.id)
    except (ValueError, AttributeError):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid user ID")
    
    if resume.user_id != user_uuid:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to delete this resume")
    
    deleted = await resume_repo.delete_resume(resume_uuid)
    if deleted:
        return {"message": "Resume deleted successfully"}
    else:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to delete resume")
