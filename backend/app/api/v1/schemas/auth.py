import uuid
from typing import Dict, Any
from fastapi import APIRouter, Depends, Request, Response, Header, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.services.auth_service import AuthService
from app.middleware.auth import get_current_user_id_from_cookie
from app.core.config import settings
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
    payload: UserLoginRequest, request: Request, response: Response, db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = AuthService(db)
    user_agent = request.headers.get("User-Agent")
    client_ip = request.client.host if request.client else None
    tokens = await service.login_user(payload, user_agent=user_agent, ip_address=client_ip)
    
    print(f"[AUTH ENDPOINT] Setting cookies - access_token length: {len(tokens.access_token)}, refresh_token length: {len(tokens.refresh_token)}")
    
    # Set httpOnly cookies for tokens
    response.set_cookie(
        key="access_token",
        value=tokens.access_token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite="lax",
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )
    response.set_cookie(
        key="refresh_token",
        value=tokens.refresh_token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite="lax",
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 86400,
        path="/",
    )
    
    print(f"[AUTH ENDPOINT] Cookies set successfully")
    return {"success": True, "data": {"user_id": tokens.user_id, "user_email": tokens.user_email, "user_name": tokens.user_name}, "message": "Login successful"}


@router.post("/refresh")
async def refresh_token(
    request: Request, response: Response, db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    refresh_token = request.cookies.get("refresh_token")
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Refresh token not found")
    
    service = AuthService(db)
    user_agent = request.headers.get("User-Agent")
    client_ip = request.client.host if request.client else None
    tokens = await service.refresh_tokens(refresh_token, user_agent=user_agent, ip_address=client_ip)
    
    # Update httpOnly cookies for new tokens
    response.set_cookie(
        key="access_token",
        value=tokens.access_token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite="lax",
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
    )
    response.set_cookie(
        key="refresh_token",
        value=tokens.refresh_token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite="lax",
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 86400
    )
    
    return {"success": True, "message": "Token refreshed successfully"}


@router.post("/logout")
async def logout(request: Request, response: Response, db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    refresh_token = request.cookies.get("refresh_token")
    if refresh_token:
        service = AuthService(db)
        await service.logout_user(refresh_token)
    
    # Clear cookies
    response.delete_cookie(key="access_token")
    response.delete_cookie(key="refresh_token")
    return {"success": True, "data": {}, "message": "Logged out successfully"}


@router.get("/me")
async def get_me(
    current_user_id: uuid.UUID = Depends(get_current_user_id_from_cookie), db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    service = AuthService(db)
    user = await service.get_current_user(current_user_id)
    return {"success": True, "data": user.model_dump(), "message": "Profile retrieved"}
