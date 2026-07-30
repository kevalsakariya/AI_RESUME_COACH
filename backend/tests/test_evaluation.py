import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pytest
from unittest.mock import AsyncMock, patch
from app.services.ai_service import evaluate_answer


@pytest.mark.asyncio
async def test_evaluate_answer_remote_llm():
    mock_response = {
        "score": 85,
        "technicalAccuracy": 85.0,
        "communication": 90.0,
        "professionalism": 90.0,
        "confidence": 80.0,
        "completeness": 80.0,
        "feedback": "Great technical breakdown.",
        "improvedAnswer": "Here is a structured STAR framework response.",
    }

    with patch("app.services.ai_service.colab_client.evaluate_answer", new_callable=AsyncMock) as mock_eval:
        mock_eval.return_value = mock_response

        result = await evaluate_answer("Tell me about a project", "I built a service using React and FastAPI", "{}")
        assert result["score"] == 85
        assert result["feedback"] == "Great technical breakdown."
        assert result["improvedAnswer"] == "Here is a structured STAR framework response."
