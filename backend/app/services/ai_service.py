import json
import re
from typing import Any, Dict, List, Optional, Tuple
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


REFUSAL_KEYWORDS = [
    "i don't know", "idk", "dont know", "no idea", "not sure", "dunno",
    "skip", "pass", "whatever", "no answer", "n/a", "none", "nothing",
    "can't answer", "cannot answer", "no experience", "don't have experience",
    "haven't worked", "no clue"
]


def _is_refusal_answer(answer: Optional[str]) -> bool:
    """Check if candidate answer is empty, a refusal, or indicates a knowledge gap."""
    clean_ans = (answer or "").strip().lower()
    if not clean_ans:
        return True
    words = len(clean_ans.split())
    if any(k in clean_ans for k in REFUSAL_KEYWORDS):
        return True
    if words < 4 and any(k in clean_ans for k in ["idk", "no", "dunno", "pass", "skip", "n/a"]):
        return True
    return False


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
                parsed = json.loads(cleaned)
                return _extract_question_text(parsed)
            except Exception:
                pass
        if len(cleaned) > 5:
            return cleaned
        return None

    if isinstance(data, dict):
        for key in ["question", "text", "response", "raw_response", "result", "output", "data"]:
            val = data.get(key)
            if val:
                extracted = _extract_question_text(val)
                if extracted:
                    return extracted
    return None


def _generate_ideal_answer_for_question(question: str, resume: Optional[str] = None) -> str:
    """Generate a fallback structured ideal answer using candidate resume context."""
    topics = _extract_resume_topics(resume or "")
    projects = topics.get("projects", [])
    skills = topics.get("skills", [])

    proj_str = f"in your project '{projects[0]}'" if projects else "in your software engineering projects"
    tech_str = f"such as {', '.join(skills[:3])}" if skills else "including relevant technical frameworks and tools"

    return (
        f"An ideal professional response to '{question}' should be structured as follows: "
        f"First, introduce the technical context and requirements {proj_str}. "
        f"Next, detail the core architecture, key design principles, and specific technologies used ({tech_str}). "
        f"Then, walk through the step-by-step implementation, highlighting trade-offs, edge cases, and problem-solving strategies. "
        f"Finally, quantify the results—mentioning metrics like performance improvements, reliability gains, scale, or user satisfaction."
    )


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

    print("\n==================================================")
    print(f"[AI SERVICE QUESTION GENERATION] (q_index: {q_index})")
    print(f"Resume text present: {bool(resume and resume.strip())} (Length: {len(resume) if resume else 0} chars)")
    if resume and len(resume.strip()) > 0:
        print("LAST 150 CHARACTERS OF RESUME TEXT:")
        print(resume[-150:] if len(resume) >= 150 else resume)
    else:
        print("WARNING: Resume text is EMPTY!")
    print("==================================================\n")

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
        f"Generate a unique technical interview question based STRICTLY on the candidate's uploaded RESUME details (projects, skills, technical experience). "
        f"DO NOT ask follow-up questions on previous answers. Ask about specific projects, frameworks, or skills documented in the uploaded resume. DO NOT repeat previous questions."
    )

    extracted_facts_header = ""
    if projects or skills:
        extracted_facts_header = "VERIFIED CANDIDATE FACTS FROM RESUME:\n"
        if projects:
            extracted_facts_header += f"- Projects: {', '.join(projects[:5])}\n"
        if skills:
            extracted_facts_header += f"- Technologies/Skills: {', '.join(skills[:10])}\n"
        extracted_facts_header += "\n"

    target_info = f"Job Role: {job_role}\nExperience Level: {experience_level}\nFocus Topic: {target_topic}\n"

    formatted_resume = (
        f"{target_info}\n"
        f"{extracted_facts_header}"
        f"INTERVIEW DIRECTIVE:\n{instruction}\n\n"
        f"CANDIDATE RESUME TEXT:\n{resume}"
    )

    try:
        if q_index > 0:
            try:
                prev_summary = "\n".join([f"- {q}" for q in prev_q])
                result = await colab_client.generate_next_question(
                    resume=formatted_resume,
                    previous_interactions_summary=prev_summary,
                    last_answer=last_answer or "",
                    new_terms=[],
                    evaluation_feedback="",
                    interview_level=5,
                )
            except Exception as e:
                logger.warning(f"generate_next_question failed, falling back to generate_question: {e}")
                result = await colab_client.generate_question(
                    resume=formatted_resume,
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
        else:
            result = await colab_client.generate_question(
                resume=formatted_resume,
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
    if _is_refusal_answer(answer):
        improved_str = ""
        try:
            prof_res = await colab_client.generate_professional_answer(question=question, resume=resume, answer=answer)
            if isinstance(prof_res, dict):
                p_ans = prof_res.get("professional_answer") or prof_res.get("answer") or prof_res.get("ideal_answer")
                if p_ans and isinstance(p_ans, str) and len(p_ans.strip()) > 25:
                    improved_str = p_ans.strip()
        except Exception:
            pass

        if not improved_str or len(improved_str) < 25:
            improved_str = _generate_ideal_answer_for_question(question, resume)

        return {
            "score": 0,
            "technicalAccuracy": 0,
            "communication": 0,
            "professionalism": 0,
            "confidence": 0,
            "completeness": 0,
            "feedback": "Candidate indicated they do not know the answer or skipped the question.",
            "improvedAnswer": improved_str,
            "pros": [],
            "cons": [],
        }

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
                parsed_resp = json.loads(resp_str)
                if isinstance(parsed_resp, dict):
                    eval_data = {**eval_data, **parsed_resp}
            except Exception:
                pass

    if not eval_data or not isinstance(eval_data, dict):
        raise ColabServiceException("AI server returned invalid evaluation format.")

    raw_score = eval_data.get("overall_score") or eval_data.get("score") or eval_data.get("total_score") or 75
    try:
        score = round(float(raw_score))
    except (ValueError, TypeError):
        score = 75

    tech = float(eval_data.get("technical_score") or eval_data.get("technicalAccuracy") or score)
    comm = float(eval_data.get("communication_score") or eval_data.get("communication") or score)
    prof = float(eval_data.get("architecture_score") or eval_data.get("professionalism") or score)
    conf = float(eval_data.get("confidence_score") or eval_data.get("confidence") or score)
    comp = float(eval_data.get("problem_solving_score") or eval_data.get("resume_alignment_score") or eval_data.get("completeness") or score)

    # FIX: Dynamically calculate fair score if raw score is unrealistically low for non-refusal technical answers
    sub_scores = [s for s in [tech, comm, prof, conf, comp] if s >= 30]
    words = len((answer or "").strip().split())
    if sub_scores:
        avg_sub = round(sum(sub_scores) / len(sub_scores))
        if score < 50 or abs(score - avg_sub) > 25:
            score = avg_sub
    if score < 50 and words > 15:
        score = max(score, 65 + min(25, words))

    analysis_dict = eval_data.get("analysis") if isinstance(eval_data.get("analysis"), dict) else {}
    feedback = (
        eval_data.get("feedback")
        or analysis_dict.get("overall")
        or eval_data.get("interviewer_notes")
        or eval_data.get("message")
        or "Answer evaluated successfully."
    )
    if isinstance(feedback, dict):
        feedback = feedback.get("overall") or feedback.get("message") or str(feedback)
    elif isinstance(feedback, list):
        feedback = " ".join([str(x) for x in feedback])

    raw_improved = (
        eval_data.get("professional_answer")
        or eval_data.get("ideal_answer")
        or eval_data.get("improvedAnswer")
        or ""
    )

    improved_str = ""
    if isinstance(raw_improved, str) and raw_improved.strip():
        improved_str = raw_improved.strip()
    elif isinstance(raw_improved, list):
        improved_str = " ".join([str(x).strip() for x in raw_improved if str(x).strip()])
    elif isinstance(raw_improved, dict):
        improved_str = str(raw_improved.get("text") or raw_improved.get("answer") or raw_improved)

    pros = _normalize_string_list(eval_data.get("pros") or eval_data.get("strengths") or [])
    cons = _normalize_string_list(eval_data.get("cons") or eval_data.get("weaknesses") or eval_data.get("missing_points") or [])

    if not pros:
        pros = ["Clear communication style", "Relevant technical concepts mentioned"]
    if not cons:
        cons = ["Could provide more quantifiable STAR metrics and architectural details"]

    if not improved_str or len(improved_str) < 30 or "STAR method" in improved_str:
        try:
            prof_res = await colab_client.generate_professional_answer(question=question, resume=resume, answer=answer)
            if isinstance(prof_res, dict):
                p_ans = prof_res.get("professional_answer") or prof_res.get("answer") or prof_res.get("ideal_answer")
                if p_ans and isinstance(p_ans, str) and len(p_ans.strip()) > 25:
                    improved_str = p_ans.strip()
        except Exception:
            pass

        if not improved_str or len(improved_str) < 25:
            improved_str = _generate_ideal_answer_for_question(question, resume)

    return {
        "score": score,
        "technicalAccuracy": round(tech),
        "communication": round(comm),
        "professionalism": round(prof),
        "confidence": round(conf),
        "completeness": round(comp),
        "feedback": str(feedback),
        "improvedAnswer": str(improved_str),
        "pros": pros,
        "cons": cons,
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


async def generate_answer_score(
    question: str,
    user_answer: str,
    ideal_answer: str,
    resume: Optional[str] = None
) -> Dict[str, Any]:
    """Generate candidate score out of 100 comparing user answer against LLM ideal answer directly via Colab AI."""
    if _is_refusal_answer(user_answer):
        return {
            "score": 0,
            "technical_score": 0,
            "communication_score": 0,
            "confidence_score": 0,
            "correctness": "incorrect",
            "feedback": "Candidate indicated they do not know the answer or skipped the question.",
        }

    try:
        result = await colab_client.generate_score(
            question=question,
            user_answer=user_answer,
            ideal_answer=ideal_answer,
            resume=resume or "Standard candidate background",
        )
    except Exception as e:
        logger.error("generate_score_colab_failed", error=str(e))
        eval_res = await evaluate_answer(question, user_answer, resume or "Standard candidate background")
        sc = int(eval_res.get("score", 75))
        return {
            "score": sc,
            "technical_score": int(eval_res.get("technicalAccuracy", sc)),
            "communication_score": int(eval_res.get("communication", sc)),
            "confidence_score": int(eval_res.get("confidence", sc)),
            "correctness": "correct" if sc >= 85 else ("mostly_correct" if sc >= 70 else ("partially_correct" if sc >= 40 else "incorrect")),
            "feedback": str(eval_res.get("feedback", "Score calculated based on answer evaluation.")),
        }

    raw_score = result.get("score") or result.get("overall_score") or 75
    try:
        score = int(round(float(raw_score)))
    except (ValueError, TypeError):
        score = 75

    correctness = str(result.get("correctness") or ("correct" if score >= 85 else ("mostly_correct" if score >= 70 else ("partially_correct" if score >= 40 else "incorrect")))).lower()

    return {
        "score": score,
        "technical_score": int(result.get("technical_score") or score),
        "communication_score": int(result.get("communication_score") or score),
        "confidence_score": int(result.get("confidence_score") or score),
        "correctness": correctness,
        "feedback": str(result.get("feedback") or result.get("message") or "Score calculated comparing candidate answer with ideal answer."),
    }
