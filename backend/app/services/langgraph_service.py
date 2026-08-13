from typing import Any, Dict, List, TypedDict

from langgraph.graph import END, START, StateGraph

from app.services.ai_service import (
    evaluate_answer,
    generate_question,
    generate_final_report,
)
from app.services.vector_service import get_past_weaknesses, add_interview_evaluation


class InterviewState(TypedDict, total=False):
    user_id: str
    resume: str
    job_role: str
    experience_level: str
    mode: str
    categories: List[str]
    current_question: str
    current_answer: str
    previous_questions: List[str]
    answers: List[Dict[str, str]]
    evaluations: List[Dict[str, Any]]
    strengths: List[str]
    weaknesses: List[str]
    score: int


async def question_generator(state: InterviewState) -> Dict[str, Any]:
    category = state["categories"][len(state["previous_questions"]) % len(state["categories"])]
    past_weaknesses = get_past_weaknesses(state["user_id"]) if state.get("user_id") else []
    question = await generate_question(
        state["resume"],
        state["job_role"],
        state["experience_level"],
        category,
        state["previous_questions"],
        None,
        past_weaknesses,
    )
    return {
        "current_question": question,
        "previous_questions": state["previous_questions"] + [question],
    }


async def answer_evaluator(state: InterviewState) -> Dict[str, Any]:
    if state.get("mode") == "normal":
        return {}

    evaluation = await evaluate_answer(state["current_question"], state["current_answer"], state["resume"])
    if state.get("user_id"):
        interview_id = f"{state['user_id']}-{len(state['evaluations']) + 1}"
        add_interview_evaluation(state["user_id"], interview_id, [evaluation["feedback"]], evaluation["improvedAnswer"])
    return {"evaluations": state["evaluations"] + [evaluation]}


async def session_manager(state: InterviewState) -> Dict[str, Any]:
    return {"answers": state["answers"] + [{"question": state["current_question"], "answer": state["current_answer"]}]}


async def final_evaluator(state: InterviewState) -> Dict[str, Any]:
    if state.get("mode") == "ultra-pro":
        import json
        analysis = await generate_final_report(state["resume"], json.dumps(state["answers"]))
        avg_score = 0
        if state["evaluations"]:
            avg_score = round(sum(item["score"] for item in state["evaluations"]) / len(state["evaluations"]))
        return {
            "strengths": analysis.get("strengths", []),
            "weaknesses": analysis.get("weaknesses", []),
            "score": avg_score,
        }
    return {}


def should_continue(state: InterviewState) -> str:
    if state["mode"] == "normal":
        return "evaluate" if len(state["previous_questions"]) >= 5 else "continue"
    if state["mode"] == "smart":
        return "evaluate" if len(state["previous_questions"]) >= 7 else "continue"
    return "evaluate" if len(state["previous_questions"]) >= 10 else "continue"


def create_interview_agent():
    workflow = StateGraph(InterviewState)
    workflow.add_node("question_generator", question_generator)
    workflow.add_node("answer_evaluator", answer_evaluator)
    workflow.add_node("session_manager", session_manager)
    workflow.add_node("final_evaluator", final_evaluator)
    workflow.add_edge(START, "question_generator")
    workflow.add_edge("question_generator", "answer_evaluator")
    workflow.add_edge("answer_evaluator", "session_manager")
    workflow.add_conditional_edges("session_manager", should_continue, {"continue": "question_generator", "evaluate": "final_evaluator"})
    workflow.add_edge("final_evaluator", END)
    return workflow.compile()


async def run_interview_agent(
    user_id: str,
    resume: str,
    job_role: str,
    experience_level: str,
    mode: str,
    categories: List[str],
) -> Dict[str, Any]:
    agent = create_interview_agent()
    initial_state = {
        "user_id": user_id,
        "resume": resume,
        "job_role": job_role,
        "experience_level": experience_level,
        "mode": mode,
        "categories": categories,
        "current_question": "",
        "current_answer": "",
        "previous_questions": [],
        "answers": [],
        "evaluations": [],
        "strengths": [],
        "weaknesses": [],
        "score": 0,
    }
    return await agent.ainvoke(initial_state)
