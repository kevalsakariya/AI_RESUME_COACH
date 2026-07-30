from typing import Dict, Any
from fastapi import APIRouter, Depends
from app.integrations.colab_client import colab_client
from app.middleware.auth import get_current_user_id

router = APIRouter(tags=["System"])


@router.get("/ai/health")
async def ai_health_check(current_user_id = Depends(get_current_user_id)) -> Dict[str, Any]:
    is_healthy = await colab_client.health_check()
    return {
        "success": True,
        "data": {
            "colab_connected": is_healthy,
            "colab_url": colab_client.base_url,
        },
        "message": "AI inference engine is online" if is_healthy else "AI inference engine is unreachable",
    }
