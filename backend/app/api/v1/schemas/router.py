from fastapi import APIRouter
from app.api.v1.endpoints.interview import router as endpoint_interview_router
from app.api.v1.endpoints.profile import router as profile_router
from app.api.v1.endpoints.resume import router as endpoint_resume_router
from app.api.v1.endpoints.reviewer import router as reviewer_router
from app.api.v1.schemas.auth import router as auth_router
from app.api.v1.schemas.resumes import router as resume_router
from app.api.v1.schemas.interviews import router as interview_router
from app.api.v1.schemas.answers import router as answer_router
from app.api.v1.schemas.feedback import router as feedback_router
from app.api.v1.schemas.reports import router as report_router
from app.api.v1.schemas.system import router as system_router

api_router = APIRouter()

api_router.include_router(auth_router)
api_router.include_router(resume_router)
api_router.include_router(endpoint_resume_router, prefix="/resume")
api_router.include_router(reviewer_router, prefix="/ai")
api_router.include_router(endpoint_interview_router, prefix="/interview")
api_router.include_router(profile_router, prefix="/user")
api_router.include_router(interview_router)
api_router.include_router(answer_router)
api_router.include_router(feedback_router)
api_router.include_router(report_router)
api_router.include_router(system_router)


