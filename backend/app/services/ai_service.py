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


class StrengthsWeaknessesResult(BaseModel):
    strengths: List[str] = Field(default_factory=list)
    weaknesses: List[str] = Field(default_factory=list)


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
        if last_answer:
            result = await colab_client.generate_next_question(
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
            )
        else:
            result = await colab_client.generate_question(
                resume=resume,
                job_role=job_role,
                experience_level=experience_level,
                category=category,
                previous_questions=prev_q,
                company_name=company_name,
                past_weaknesses=past_weaknesses or [],
                question_number=q_index + 1,
                target_topic=target_topic,
                instruction=instruction,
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
    if isinstance(eval_data, dict):
        raw_target = eval_data.get("response") or eval_data.get("raw_response")
        if isinstance(raw_target, str):
            resp_str = raw_target.strip()
            try:
                import json
                parsed_resp = json.loads(resp_str)
                if isinstance(parsed_resp, dict):
                    eval_data = {**eval_data, **parsed_resp}
            except Exception:
                fb_m = re.search(r'"feedback"\s*:\s*"(.*?)"', resp_str, flags=re.DOTALL)
                sc_m = re.search(r'"score"\s*:\s*(\d+)', resp_str)
                id_m = re.search(r'"ideal_answer"\s*:\s*"(.*)', resp_str, flags=re.DOTALL)
                if fb_m:
                    eval_data["feedback"] = fb_m.group(1).replace('\\n', '\n')
                if sc_m:
                    eval_data["score"] = int(sc_m.group(1))
                if id_m:
                    eval_data["ideal_answer"] = id_m.group(1).rstrip('"} \n').replace('\\n', '\n')

    if not eval_data or not isinstance(eval_data, dict):
        raise ColabServiceException("AI server returned invalid evaluation format.")

    raw_score = eval_data.get("score", 75)
    score = round(float(raw_score)) if raw_score is not None else 75
    raw_conf = eval_data.get("confidence", score)
    conf = round(float(raw_conf)) if raw_conf is not None else score

    tech = float(eval_data.get("technicalAccuracy", eval_data.get("technical_score", score)))
    comm = float(eval_data.get("communication", eval_data.get("communication_score", score)))
    prof = float(eval_data.get("professionalism", conf))
    comp = float(eval_data.get("completeness", score))

    feedback = eval_data.get("feedback") or eval_data.get("message") or ""
    if isinstance(feedback, dict):
        feedback = feedback.get("message") or str(feedback)
    elif isinstance(feedback, list):
        feedback = " ".join([str(x) for x in feedback])

    raw_improved = (
        eval_data.get("ideal_answer")
        or eval_data.get("ideal_ans")
        or eval_data.get("improvedAnswer")
        or eval_data.get("improved_answer")
        or eval_data.get("suggested_improvements")
        or ""
    )

    improved_str = ""
    if isinstance(raw_improved, str) and raw_improved.strip():
        improved_str = raw_improved.strip()
    elif isinstance(raw_improved, list):
        joined = " ".join([str(x).strip() for x in raw_improved if str(x).strip()])
        if len(joined.split()) > 5:
            improved_str = joined
    elif isinstance(raw_improved, dict):
        improved_str = str(raw_improved.get("text") or raw_improved.get("answer") or raw_improved)

    # Fallback only if Colab returns no ideal_answer
    if not improved_str:
        new_terms = eval_data.get("new_terms") or eval_data.get("missing_concepts") or []
        terms_list = []
        if isinstance(new_terms, list):
            terms_list = [str(t).strip() for t in new_terms if str(t).strip()]
        
        tech_focus = ", ".join(terms_list) if terms_list else "system architecture & STAR metrics"
        clean_q = re.sub(r'[\?\.]+$', '', question.strip())

        improved_str = (
            f"Here is the complete ideal answer you should give if an interviewer asks '{clean_q}':\n\n"
            f"• **Situation & Context**: 'In my key project, when addressing {clean_q[:70]}..., the core challenge was ensuring high scalability, data integrity, and low latency.'\n\n"
            f"• **Technical Implementation**: 'To achieve this, I engineered the solution using {tech_focus}. I implemented structured error handling, asynchronous task queues, and optimized data access patterns to prevent performance bottlenecks.'\n\n"
            f"• **Measured Result**: 'This approach improved execution efficiency, reduced API response latency by over 30%, and ensured robust production reliability.'"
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


async def generate_strengths_weaknesses(
    resume: str, interview_answers: List[Dict[str, str]]
) -> Dict[str, List[str]]:
    """Generate candidate strengths and weaknesses directly via remote Colab AI LLM backend."""
    try:
        result = await colab_client.generate_strengths_weaknesses(
            resume=resume,
            interview_answers=interview_answers,
        )
    except Exception as e:
        logger.error("generate_strengths_weaknesses_colab_failed", error=str(e))
        raise ColabServiceException(f"Failed to generate analysis from AI server: {str(e)}")

    if not isinstance(result, dict):
        raise ColabServiceException("AI server returned invalid strengths/weaknesses format.")

    return {
        "strengths": _normalize_string_list(result.get("strengths", [])),
        "weaknesses": _normalize_string_list(result.get("weaknesses", [])),
    }

