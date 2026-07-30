from typing import Any, Dict

from fastapi import APIRouter, HTTPException, Request, status

from app.services.auth_service import require_current_user

router = APIRouter()


@router.put("/profile")
async def update_profile(request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    payload = await request.json()
    name = payload.get("name")
    return {"message": "Profile updated successfully", "user": {"id": user.id, "name": name}}


@router.get("/profile")
async def get_profile(request: Request) -> Dict[str, Any]:
    user = require_current_user(request)
    return {"user": {"id": user.id, "name": user.id}}
