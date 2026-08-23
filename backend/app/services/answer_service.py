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
            question=question.question_text,
            question_text=question.question_text,
            user_answer=answer_text,
            answer_text=answer_text,
            expected_information=question.expected_information or [],
            resume=resume.raw_text if resume and resume.raw_text else str(resume_ctx),
            interview_context=interview_ctx,
            memory=memory_ctx,
        )

        eval_data = ai_eval.get("evaluation") or ai_eval
        if not isinstance(eval_data, dict):
            eval_data = {}

        topics_data = ai_eval.get("topics", {})
        if not isinstance(topics_data, dict):
            topics_data = {}

        def _get_score(key: str, alt_keys: Optional[List[str]] = None) -> int:
            keys_to_check = [key] + (alt_keys or [])
            for k in keys_to_check:
                val = eval_data.get(k)
                if val is not None:
                    try:
                        score_num = float(val)
                        if 0 < score_num <= 10:
                            score_num *= 10
                        return int(round(max(0, min(100, score_num))))
                    except (ValueError, TypeError):
                        pass
            return 75

        feedback_text = (
            eval_data.get("feedback")
            or eval_data.get("interviewer_notes")
            or eval_data.get("message")
            or "Good response."
        )
        if isinstance(feedback_text, dict):
            feedback_text = feedback_text.get("overall") or str(feedback_text)
        elif isinstance(feedback_text, list):
            feedback_text = " ".join([str(x) for x in feedback_text])

        missing = eval_data.get("missing_concepts") or eval_data.get("missing_points") or []
        improvements = eval_data.get("suggested_improvements") or eval_data.get("tips") or []

        # Step 5: Save Evaluation & Scores to PostgreSQL
        await self.answer_repo.save_evaluation_and_scores(
            answer_id=answer.id,
            correctness=eval_data.get("correctness", "mostly_correct"),
            feedback=str(feedback_text),
            missing_concepts=missing if isinstance(missing, list) else [str(missing)],
            suggested_improvements=improvements if isinstance(improvements, list) else [str(improvements)],
            technical_score=_get_score("technical_score", ["technicalAccuracy", "technical"]),
            communication_score=_get_score("communication_score", ["communication"]),
            confidence_score=_get_score("confidence_score", ["confidence"]),
            grammar_score=_get_score("grammar_score", ["professionalism", "professionalism_score"]),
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
            
            try:
                ai_next_q = await colab_client.generate_next_question(
                    resume=resume.raw_text if resume and resume.raw_text else str(resume_ctx),
                    resume_context=resume_ctx,
                    interview_context=interview_ctx,
                    memory=memory_ctx,
                    planner_context=planner_ctx,
                    last_answer=answer_text,
                    last_evaluation=eval_data,
                )
            except Exception:
                ai_next_q = {}

            q_data = ai_next_q.get("next_question") or ai_next_q
            if not isinstance(q_data, dict):
                q_data = {}
            q_text = (
                q_data.get("question")
                or q_data.get("question_text")
                or f"Based on your response regarding {planner_ctx.get('topic', 'technical experience')}, could you elaborate further on how you handled performance optimization and architectural trade-offs in your project?"
            )
            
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
