import uuid
from typing import Dict, Any, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.exceptions import NotFoundException, ForbiddenException, BadRequestException
from app.repositories.interview_repository import InterviewRepository
from app.repositories.question_repository import QuestionRepository
from app.repositories.answer_repository import AnswerRepository
from app.repositories.resume_repository import ResumeRepository
from app.services.context_builder import context_builder
from app.services.memory_service import MemoryService
from app.services.interview_planner import InterviewPlannerService
from app.integrations.colab_client import colab_client
from app.utils.fingerprints import generate_question_fingerprint
from app.schemas.answer import AnswerSubmissionResponse, AnswerResponse
from app.schemas.question import QuestionResponse
from app.schemas.feedback import FeedbackResponse, ScoreResponse


class AnswerService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.interview_repo = InterviewRepository(session)
        self.question_repo = QuestionRepository(session)
        self.answer_repo = AnswerRepository(session)
        self.resume_repo = ResumeRepository(session)
        self.memory_service = MemoryService(session)
        self.planner_service = InterviewPlannerService(session)

    async def submit_answer(
        self, interview_id: uuid.UUID, question_id: uuid.UUID, answer_text: str, user_id: uuid.UUID
    ) -> AnswerSubmissionResponse:
        # Step 1: Validate Interview & Question Ownership
        interview = await self.interview_repo.get_by_id(interview_id)
        if not interview:
            raise NotFoundException("Interview session not found")
        if interview.user_id != user_id:
            raise ForbiddenException("Access denied to this interview session")
        if interview.status != "ACTIVE":
            raise BadRequestException("Interview session is not currently active")

        question = await self.question_repo.get_by_id(question_id)
        if not question or question.interview_id != interview_id:
            raise NotFoundException("Question not found in this interview session")

        # Step 2: Store Answer FIRST in PostgreSQL
        answer = await self.answer_repo.create_answer(
            question_id=question_id,
            interview_id=interview_id,
            answer_text=answer_text,
        )

        # Step 3: Build Context for Colab Evaluation
        resume = await self.resume_repo.get_by_id(interview.resume_id)
        all_answers = await self.answer_repo.get_by_interview_id(interview_id)

        resume_ctx = context_builder.build_resume_context(resume)
        interview_ctx = context_builder.build_interview_context(interview)
        memory_ctx = context_builder.build_memory_context(interview, all_answers)

        # Step 4: Call Colab AI to Evaluate Answer
        ai_eval = await colab_client.evaluate_answer(
            question_text=question.question_text,
            expected_information=question.expected_information or [],
            answer_text=answer_text,
            interview_context=interview_ctx,
            memory=memory_ctx,
        )

        eval_data = ai_eval.get("evaluation") or ai_eval
        topics_data = ai_eval.get("topics") or {"weak_topics": ai_eval.get("cons", []), "strong_topics": ai_eval.get("pros", [])}

        # Step 5: Save Evaluation & Scores to PostgreSQL
        await self.answer_repo.save_evaluation_and_scores(
            answer_id=answer.id,
            correctness=eval_data.get("correctness", "mostly_correct"),
            feedback=eval_data.get("feedback", "Good response."),
            missing_concepts=eval_data.get("missing_concepts", []),
            suggested_improvements=eval_data.get("suggested_improvements", []),
            technical_score=eval_data.get("technical_score", 75),
            communication_score=eval_data.get("communication_score", 75),
            confidence_score=eval_data.get("confidence_score", 75),
            grammar_score=eval_data.get("grammar_score", 85),
        )

        # Step 6: Update Memory (Topic Memory & Session Summary)
        weak_topics = topics_data.get("weak_topics", [])
        strong_topics = topics_data.get("strong_topics", [])
        await self.memory_service.update_topic_memory(interview_id, weak_topics, strong_topics)
        await self.memory_service.update_session_summary(interview_id, all_answers)

        # Step 7: Update Session State & Determine Next Question
        session_state = interview.session_state
        current_step = session_state.current_step + 1
        session_state.current_step = current_step

        next_q_response: Optional[QuestionResponse] = None

        if current_step >= session_state.total_questions:
            # Reached max questions
            session_state.is_finished = True
            await self.interview_repo.update_status(interview_id, "COMPLETED")
        else:
            # Generate Next Question via Planner & Colab
            planner_ctx = await self.planner_service.plan_next_step(interview, resume, eval_data)
            
            ai_next_q = await colab_client.generate_question(
                resume_context=resume_ctx,
                interview_context=interview_ctx,
                memory=memory_ctx,
                planner_context=planner_ctx,
                last_evaluation=eval_data,
                is_first_question=False,
            )

            q_data = ai_next_q.get("next_question") or ai_next_q
            q_text = q_data.get("question") or "What is your experience with this topic?"
            
            # Check duplicate & fingerprint
            fp = generate_question_fingerprint(q_text)
            
            new_question = await self.question_repo.create_question(
                interview_id=interview_id,
                question_number=current_step + 1,
                question_text=q_text,
                expected_information=q_data.get("expected_information", []),
                topic=q_data.get("topic", planner_ctx.get("topic", "General")),
                difficulty=q_data.get("difficulty", interview.difficulty),
                question_type=q_data.get("question_type", planner_ctx.get("question_type", "technical")),
                fingerprint=fp,
            )

            session_state.current_question_id = new_question.id
            next_q_response = QuestionResponse.model_validate(new_question)

        await self.session.flush()

        feedback_resp = FeedbackResponse(
            correctness=eval_data.get("correctness", "mostly_correct"),
            feedback=eval_data.get("feedback", "Answer processed."),
            missing_concepts=eval_data.get("missing_concepts", []),
            suggested_improvements=eval_data.get("suggested_improvements", []),
        )
        score_resp = ScoreResponse(
            technical_score=eval_data.get("technical_score", 75),
            communication_score=eval_data.get("communication_score", 75),
            confidence_score=eval_data.get("confidence_score", 75),
            grammar_score=eval_data.get("grammar_score", 85),
        )

        return AnswerSubmissionResponse(
            answer_id=answer.id,
            evaluation=feedback_resp,
            scores=score_resp,
            next_question=next_q_response,
        )
