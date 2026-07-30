from typing import Dict, Any, List
from app.database_table_info.resume import Resume
from app.database_table_info.interview import InterviewSession
from app.database_table_info.answer import InterviewAnswer


class ContextBuilderService:
    @staticmethod
    def build_resume_context(resume: Resume) -> Dict[str, Any]:
        return {
            "summary": resume.summary or "",
            "skills": [s.name for s in resume.skills],
            "technologies": [t.name for t in resume.technologies],
            "projects": [
                {
                    "title": p.title,
                    "description": p.description,
                    "technologies": p.technologies_used or [],
                }
                for p in resume.projects
            ],
            "experience": [
                {
                    "company": e.company,
                    "role": e.role,
                    "duration": e.duration,
                    "description": e.description,
                }
                for e in resume.experiences
            ],
            "education": [
                {"institution": ed.institution, "degree": ed.degree}
                for ed in getattr(resume, "educations", [])
            ],
        }

    @staticmethod
    def build_interview_context(interview: InterviewSession) -> Dict[str, Any]:
        return {
            "interview_id": str(interview.id),
            "type": interview.interview_type,
            "difficulty": interview.difficulty,
            "duration_minutes": interview.duration_minutes,
            "current_step": interview.session_state.current_step if interview.session_state else 0,
            "total_questions": interview.session_state.total_questions if interview.session_state else 10,
        }

    @staticmethod
    def build_memory_context(interview: InterviewSession, answers: List[InterviewAnswer]) -> Dict[str, Any]:
        # Level 2 Memory: Last 10 Q/A pairs
        recent_answers = answers[-10:] if len(answers) > 10 else answers
        recent_history = []
        for ans in recent_answers:
            if ans.question:
                recent_history.append(
                    {
                        "question_number": ans.question.question_number,
                        "question": ans.question.question_text,
                        "answer": ans.answer_text,
                        "correctness": ans.feedback.correctness if ans.feedback else "evaluated",
                    }
                )

        # Level 3 Memory: Compact Session Summary
        session_summary = interview.summary.summary_text if interview.summary else ""

        # Level 4 Memory: Weak & Strong Topics
        weak_topics = [wt.topic_name for wt in interview.weak_topics]
        strong_topics = [st.topic_name for st in interview.strong_topics]

        return {
            "recent_history": recent_history,
            "session_summary": session_summary,
            "weak_topics": weak_topics,
            "strong_topics": strong_topics,
        }


context_builder = ContextBuilderService()
