import re
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field
from app.integrations.colab_client import colab_client
from app.core.exceptions import ColabServiceException
from app.core.logging import logger


class EvaluationResult(BaseModel):
    technicalAccuracy: float = Field(...)
    communication: float = Field(...)
    professionalism: float = Field(...)
    confidence: float = Field(...)
    completeness: float = Field(...)
    feedback: str = Field(...)
    improvedAnswer: str = Field(...)


def _normalize_string_list(items: Any) -> List[str]:
    """Normalize any list of items (strings, dicts) into a list of clean strings."""
    if not isinstance(items, list):
        return []
    result = []
    for item in items:
        if isinstance(item, str):
            result.append(item)
        elif isinstance(item, dict):
            topic = item.get("topic") or item.get("name") or item.get("title")
            reason = item.get("reason") or item.get("description") or item.get("detail")
            if topic and reason:
                result.append(f"{topic}: {reason}")
            elif topic:
                result.append(str(topic))
            elif reason:
                result.append(str(reason))
            else:
                result.append(str(item))
        else:
            result.append(str(item))
    return result


def _extract_resume_topics(resume_text: str) -> Dict[str, List[str]]:
    """Extract projects and skills topics from the full resume text."""
    if not resume_text or not isinstance(resume_text, str):
        return {"projects": [], "skills": []}

    lines = [line.strip() for line in resume_text.splitlines() if line.strip()]
    projects: List[str] = []
    skills: List[str] = []

    tech_keywords = [
        "Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "FastAPI",
        "Django", "Flask", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Docker", "Kubernetes",
        "AWS", "GCP", "Azure", "CI/CD", "GraphQL", "REST", "Tailwind", "Java", "C++", "Go",
        "Spring", "Kafka", "Elasticsearch", "PyTorch", "TensorFlow", "Scikit-Learn", "OpenCV"
    ]

    for tech in tech_keywords:
        if re.search(r'\b' + re.escape(tech) + r'\b', resume_text, re.IGNORECASE):
            if tech not in skills:
                skills.append(tech)

    in_projects = False
    for line in lines:
        if re.search(r'(?i)\b(projects?|selected projects|key projects)\b', line):
            in_projects = True
            continue
        elif re.search(r'(?i)\b(education|certifications?|skills?|experience|work experience)\b', line) and in_projects:
            in_projects = False

        if in_projects and len(line) > 4:
            cleaned = re.sub(r'^[•\-\*#\d\.\s]+', '', line).strip()
            if cleaned and len(cleaned) < 100 and not cleaned.lower().startswith(('developed', 'built', 'created', 'implemented', 'used')):
                if cleaned not in projects:
                    projects.append(cleaned)

    if not projects:
        for line in lines:
            if re.search(r'(?i)\b(app|system|platform|portal|dashboard|tool|engine|service|website|manager|bot|model)\b', line):
                cleaned = re.sub(r'^[•\-\*#\d\.\s]+', '', line).strip()
                if cleaned and 10 < len(cleaned) < 80 and cleaned not in projects:
                    projects.append(cleaned)

    return {
        "projects": projects,
        "skills": skills,
    }


def _extract_question_text(data: Any) -> Optional[str]:
    """Recursively extract question string from any Colab AI response format."""
    if not data:
        return None
    if isinstance(data, str):
        cleaned = data.strip()
        if cleaned.startswith("{") and cleaned.endswith("}"):
            try:
                import json
                parsed = json.loads(cleaned)
                return _extract_question_text(parsed)
            except Exception:
                pass
        if len(cleaned) > 5:
            return cleaned
        return None

    if isinstance(data, dict):
        for key in ["question", "text", "response", "result", "output", "data"]:
            val = data.get(key)
            if val:
                extracted = _extract_question_text(val)
                if extracted:
                    return extracted
    return None


async def generate_question(
    resume: str,
    job_role: str,
    experience_level: str,
    category: str,
    previous_questions: Optional[List[str]] = None,
    company_name: Optional[str] = None,
    past_weaknesses: Optional[List[str]] = None,
    last_answer: Optional[str] = None,
) -> str:
    """Generate an interview question directly via remote Colab AI LLM backend with multi-project directives."""
    prev_q = previous_questions or []
    q_index = len(prev_q)

    topics = _extract_resume_topics(resume)
    projects = topics.get("projects", [])
    skills = topics.get("skills", [])

    target_topic = category
    target_directive = ""

    if projects:
        current_proj = projects[q_index % len(projects)]
        target_topic = f"Project: {current_proj}"
        target_directive += f" Target Project: '{current_proj}'."

    if skills and q_index % 2 == 1:
        current_skill = skills[q_index % len(skills)]
        target_topic = f"Skill: {current_skill}"
        target_directive += f" Explore technical experience with: '{current_skill}'."

    instruction = (
        f"Question #{q_index + 1} directive:{target_directive} "
        f"Generate a unique question exploring this specific part of the candidate's resume. "
        f"DO NOT repeat previous questions. Explore every project and skill listed across the WHOLE resume."
    )

    try:
        result = await colab_client.generate_question(
            resume=resume,
            job_role=job_role,
            experience_level=experience_level,
            category=category,
            previous_questions=prev_q,
            company_name=company_name,
            past_weaknesses=past_weaknesses or [],
            last_answer=last_answer,
            question_number=q_index + 1,
            target_topic=target_topic,
            instruction=instruction,
            is_first_question=not bool(last_answer or prev_q),
        )

        extracted_question = _extract_question_text(result)
        if extracted_question:
            return extracted_question

    except Exception as e:
        logger.error("generate_question_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate question from AI server: {str(e)}")

    raise ColabServiceException("AI server did not return a valid question.")


async def evaluate_answer(question: str, answer: str, resume: str) -> Dict[str, Any]:
    """Evaluate candidate's answer directly via remote Colab AI LLM backend."""
    try:
        result = await colab_client.evaluate_answer(
            question=question,
            answer=answer,
            resume=resume,
        )
    except Exception as e:
        logger.error("evaluate_answer_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to evaluate answer from AI server: {str(e)}")

    eval_data = result.get("evaluation", result) if isinstance(result, dict) else {}

    raw_score = eval_data.get("score", result.get("score", 75))
    score = round(float(raw_score)) if raw_score is not None else 75
    raw_conf = eval_data.get("confidence", result.get("confidence", score))
    conf = round(float(raw_conf)) if raw_conf is not None else score

    tech = float(eval_data.get("technicalAccuracy", eval_data.get("technical_score", result.get("technicalAccuracy", score))))
    comm = float(eval_data.get("communication", eval_data.get("communication_score", result.get("communication", score))))
    prof = float(eval_data.get("professionalism", result.get("professionalism", conf)))
    comp = float(eval_data.get("completeness", result.get("completeness", score)))

    feedback = eval_data.get("feedback") or result.get("feedback") or ""
    if isinstance(feedback, dict):
        feedback = feedback.get("message") or str(feedback)
    elif isinstance(feedback, list):
        feedback = " ".join([str(x) for x in feedback])

    improved_str = (
        eval_data.get("ideal_answer")
        or eval_data.get("improvedAnswer")
        or result.get("improvedAnswer")
        or result.get("ideal_answer")
        or "N/A"
    )

    return {
        "score": score,
        "technicalAccuracy": tech,
        "communication": comm,
        "professionalism": prof,
        "confidence": conf,
        "completeness": comp,
        "feedback": str(feedback),
        "improvedAnswer": str(improved_str),
    }


async def generate_ideal_answer(
    question: str, expected_answer: Optional[List[str]] = None
) -> Dict[str, Any]:
    """Generate an ideal answer for a technical question via remote Colab AI LLM backend."""
    try:
        return await colab_client.generate_ideal_answer(
            question=question, expected_answer=expected_answer or []
        )
    except Exception as e:
        logger.error("generate_ideal_answer_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate ideal answer from AI server: {str(e)}")


async def analyze_pros_cons(
    question: str, candidate_answer: str, ideal_answer: str
) -> Dict[str, Any]:
    """Analyze pros and cons of a candidate answer via remote Colab AI LLM backend."""
    try:
        return await colab_client.analyze_pros_cons(
            question=question, candidate_answer=candidate_answer, ideal_answer=ideal_answer
        )
    except Exception as e:
        logger.error("analyze_pros_cons_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to analyze pros/cons from AI server: {str(e)}")


async def score_answer(
    question: str, candidate_answer: str, ideal_answer: str
) -> Dict[str, Any]:
    """Score a candidate answer via remote Colab AI LLM backend."""
    try:
        return await colab_client.score_answer(
            question=question, candidate_answer=candidate_answer, ideal_answer=ideal_answer
        )
    except Exception as e:
        logger.error("score_answer_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to score answer from AI server: {str(e)}")


async def generate_improvement_tips(
    question: str, candidate_answer: str, ideal_answer: str
) -> Dict[str, Any]:
    """Generate improvement tips via remote Colab AI LLM backend."""
    try:
        return await colab_client.generate_improvement_tips(
            question=question, candidate_answer=candidate_answer, ideal_answer=ideal_answer
        )
    except Exception as e:
        logger.error("generate_improvement_tips_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate improvement tips from AI server: {str(e)}")


async def generate_final_report(
    resume_text: str, interview_history: Optional[str] = None
) -> Dict[str, Any]:
    """Generate final report via remote Colab AI LLM backend."""
    try:
        return await colab_client.generate_final_report(
            resume_text=resume_text, interview_history=interview_history or ""
        )
    except Exception as e:
        logger.error("generate_final_report_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate final report from AI server: {str(e)}")


