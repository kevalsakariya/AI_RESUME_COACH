import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import NotFoundException, ForbiddenException
from app.repositories.interview_repository import InterviewRepository
from app.repositories.answer_repository import AnswerRepository
from app.repositories.report_repository import ReportRepository
from app.repositories.resume_repository import ResumeRepository
from app.services.context_builder import context_builder
from app.integrations.colab_client import colab_client
from app.schemas.report import ReportResponse


class ReportService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.interview_repo = InterviewRepository(session)
        self.answer_repo = AnswerRepository(session)
        self.report_repo = ReportRepository(session)
        self.resume_repo = ResumeRepository(session)

    async def generate_and_save_report(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> ReportResponse:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")

        # Check existing report
        existing_report = await self.report_repo.get_by_interview_id(interview_id)
        if existing_report:
            return ReportResponse.model_validate(existing_report)

        # Load Full Interview Context & History
        resume = await self.resume_repo.get_by_id(interview.resume_id)
        answers = await self.answer_repo.get_by_interview_id(interview_id)

        resume_ctx = context_builder.build_resume_context(resume)
        interview_ctx = context_builder.build_interview_context(interview)
        memory_ctx = context_builder.build_memory_context(interview, answers)

        qa_history = []
        evaluations = []
        for ans in answers:
            if ans.question:
                qa_history.append({"question": ans.question.question_text, "answer": ans.answer_text})
            if ans.feedback and ans.score:
                evaluations.append({
                    "correctness": ans.feedback.correctness,
                    "feedback": ans.feedback.feedback,
                    "technical_score": ans.score.technical_score,
                    "communication_score": ans.score.communication_score,
                })

        # Call Colab AI Final Report Endpoint
        ai_report_data = await colab_client.generate_final_report(
            resume_context=resume_ctx,
            interview_context=interview_ctx,
            full_qa_history=qa_history,
            all_evaluations=evaluations,
            memory=memory_ctx,
        )

        # Save Report in PostgreSQL
        report = await self.report_repo.create_report(interview_id, ai_report_data)
        await self.interview_repo.update_status(interview_id, "COMPLETED")
        return ReportResponse.model_validate(report)

    async def get_report(self, interview_id: uuid.UUID, user_id: uuid.UUID) -> ReportResponse:
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")

        report = await self.report_repo.get_by_interview_id(interview_id)
        if not report:
            raise NotFoundException("Report not yet generated for this interview session")

        return ReportResponse.model_validate(report)
