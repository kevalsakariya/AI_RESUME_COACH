import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends, Request, Header
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.services.auth_service import AuthService
from app.middleware.auth import get_current_user_id
from app.schemas.auth import (
    UserRegisterRequest,
    UserLoginRequest,
    TokenRefreshRequest,
    TokenResponse,
    UserResponse,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", status_code=201)
async def register(payload: UserRegisterRequest, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    service = AuthService(db)
    user = await service.register_user(payload)
    return {"success": True, "data": user.model_dump(), "message": "User registered successfully"}


@router.post("/login")
async def login(
    payload: UserLoginRequest, request: Request, db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = AuthService(db)
    user_agent = request.headers.get("User-Agent")
    client_ip = request.client.host if request.client else None
    tokens = await service.login_user(payload, user_agent=user_agent, ip_address=client_ip)
    return {"success": True, "data": tokens.model_dump(), "message": "Login successful"}


@router.post("/refresh")
async def refresh_token(
    payload: TokenRefreshRequest, request: Request, db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = AuthService(db)
    user_agent = request.headers.get("User-Agent")
    client_ip = request.client.host if request.client else None
    tokens = await service.refresh_tokens(payload.refresh_token, user_agent=user_agent, ip_address=client_ip)
    return {"success": True, "data": tokens.model_dump(), "message": "Token refreshed successfully"}


@router.post("/logout")
async def logout(payload: TokenRefreshRequest, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    service = AuthService(db)
    await service.logout_user(payload.refresh_token)
    return {"success": True, "data": {}, "message": "Logged out successfully"}


@router.get("/me")
async def get_me(
    current_user_id: uuid.UUID = Depends(get_current_user_id), db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = AuthService(db)
    user = await service.get_current_user(current_user_id)
    return {"success": True, "data": user.model_dump(), "message": "Profile retrieved"}
