import uuid
from typing import Dict, Any, List
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.interview import InterviewSession
from app.database_table_info.resume import Resume
from app.repositories.question_repository import QuestionRepository
from app.utils.fingerprints import generate_question_fingerprint


class InterviewPlannerService:
    def __init__(self, session: AsyncSession):
        self.question_repo = QuestionRepository(session)

    async def plan_next_step(
        self, interview: InterviewSession, resume: Resume, last_evaluation: Dict[str, Any] = None
    ) -> Dict[str, Any]:
        current_step = interview.session_state.current_step if interview.session_state else 0
        difficulty = interview.difficulty

        # Priority Strategy Rules:
        # 1. Follow-up on current answer (if last evaluation had missing concepts)
        # 2. Revise weak topic
        # 3. Explore resume project / technology
        # 4. Technical deep-dive
        # 5. Behavioral question
        
        target_topic = "Core Engineering"
        question_type = "technical"

        if last_evaluation and last_evaluation.get("missing_concepts"):
            question_type = "follow_up"
            target_topic = last_evaluation.get("topic", "Follow-up Concept")
        elif interview.weak_topics and len(interview.weak_topics) > 0:
            question_type = "technical"
            target_topic = interview.weak_topics[0].topic_name
        elif resume.projects and current_step % 3 == 0:
            question_type = "project"
            proj_idx = (current_step // 3) % len(resume.projects)
            target_topic = resume.projects[proj_idx].title if hasattr(resume.projects[proj_idx], 'title') else str(resume.projects[proj_idx])
        elif resume.technologies:
            tech_idx = current_step % len(resume.technologies)
            target_topic = resume.technologies[tech_idx].name
            question_type = "technical"
        elif current_step > 5 and current_step % 4 == 0:
            question_type = "behavioral"
            target_topic = "Leadership & Problem Solving"

        return {
            "step_number": current_step + 1,
            "topic": target_topic,
            "question_type": question_type,
            "difficulty": difficulty,
        }

    async def is_duplicate_question(self, interview_id: uuid.UUID, question_text: str) -> bool:
        fp = generate_question_fingerprint(question_text)
        existing = await self.question_repo.get_by_fingerprint(interview_id, fp)
        return existing is not None
