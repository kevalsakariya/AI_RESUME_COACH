import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import NotFoundException, ForbiddenException, BadRequestException
from app.repositories.interview_repository import InterviewRepository
from app.repositories.resume_repository import ResumeRepository
from app.repositories.question_repository import QuestionRepository
from app.services.context_builder import context_builder
from app.services.interview_planner import InterviewPlannerService
from app.integrations.colab_client import colab_client
from app.utils.fingerprints import generate_question_fingerprint
from app.schemas.interview import CreateInterviewRequest, InterviewResponse
from app.schemas.question import QuestionResponse


class InterviewService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.interview_repo = InterviewRepository(session)
        self.resume_repo = ResumeRepository(session)
        self.question_repo = QuestionRepository(session)
        self.planner_service = InterviewPlannerService(session)

    async def create_interview(self, user_id: uuid.UUID, payload: CreateInterviewRequest) -> InterviewResponse:
        # Validate Resume ownership
        resume = await self.resume_repo.get_by_id(payload.resume_id)
        if not resume:
            raise NotFoundException("Resume not found")
        if resume.user_id != user_id:
            raise ForbiddenException("You do not own this resume")

        interview = await self.interview_repo.create_interview(
            user_id=user_id,
            resume_id=payload.resume_id,
            interview_type=payload.interview_type,
            difficulty=payload.difficulty,
            duration_minutes=payload.duration_minutes,
        )
        return InterviewResponse.model_validate(interview)

    async def start_interview(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> QuestionResponse:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")
        if interview.status == "ACTIVE" and interview.session_state and interview.session_state.current_question_id:
            current_q = await self.question_repo.get_by_id(interview.session_state.current_question_id)
            if current_q:
                return QuestionResponse.model_validate(current_q)

        # Activate Interview Session
        await self.interview_repo.update_status(interview_id, "ACTIVE")

        # Build Initial Contexts
        resume = await self.resume_repo.get_by_id(interview.resume_id)
        resume_ctx = context_builder.build_resume_context(resume)
        interview_ctx = context_builder.build_interview_context(interview)
        memory_ctx = context_builder.build_memory_context(interview, [])
        planner_ctx = await self.planner_service.plan_next_step(interview, resume)

        # Call Colab AI to Generate First Question
        ai_result = await colab_client.generate_question(
            resume_context=resume_ctx,
            interview_context=interview_ctx,
            memory=memory_ctx,
            planner_context=planner_ctx,
        )

        q_text = (
            ai_result.get("question")
            or (ai_result.get("next_question", {}).get("question") if isinstance(ai_result.get("next_question"), dict) else None)
            or "Tell me about your technical background and experience."
        )
        fp = generate_question_fingerprint(q_text)

        first_question = await self.question_repo.create_question(
            interview_id=interview_id,
            question_number=1,
            question_text=q_text,
            expected_information=ai_result.get("expected_information", []),
            topic=ai_result.get("topic", planner_ctx.get("topic", "Intro")),
            difficulty=ai_result.get("difficulty", interview.difficulty),
            question_type=ai_result.get("question_type", planner_ctx.get("question_type", "technical")),
            fingerprint=fp,
        )

        # Update Session State
        session_state = interview.session_state
        session_state.current_question_id = first_question.id
        session_state.current_step = 1

        await self.session.flush()
        return QuestionResponse.model_validate(first_question)

    async def get_current_question(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> QuestionResponse:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")
        if not interview.session_state or not interview.session_state.current_question_id:
            raise NotFoundException("No active question found for this interview session")

        question = await self.question_repo.get_by_id(interview.session_state.current_question_id)
        if not question:
            raise NotFoundException("Question details missing")

        return QuestionResponse.model_validate(question)

    async def get_user_interviews(self, user_id: uuid.UUID) -> List[InterviewResponse]:
        interviews = await self.interview_repo.get_by_user_id(user_id)
        return [InterviewResponse.model_validate(i) for i in interviews]

    async def get_interview_by_id(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> InterviewResponse:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")
        return InterviewResponse.model_validate(interview)
