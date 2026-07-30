import uuid
from datetime import datetime, timezone, timedelta
from typing import Optional, Tuple, Any
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.core.exceptions import BadRequestException, UnauthorizedException
from app.repositories.user_repository import UserRepository
from app.schemas.auth import UserRegisterRequest, UserLoginRequest, TokenResponse, UserResponse
from app.database_table_info.user import User


from types import SimpleNamespace
from fastapi import Request

def require_current_user(request: Request) -> Any:
    """Extract user info from Request Authorization header or return dev fallback user."""
    auth_header = request.headers.get("Authorization") or request.headers.get("authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
        payload = decode_token(token)
        if payload and payload.get("sub"):
            sub_id = payload.get("sub")
            try:
                user_uuid = uuid.UUID(str(sub_id))
            except ValueError:
                user_uuid = sub_id
            return SimpleNamespace(id=user_uuid, email=payload.get("email", "user@example.com"))

    cookie_token = request.cookies.get("access_token") or request.cookies.get("token")
    if cookie_token:
        payload = decode_token(cookie_token)
        if payload and payload.get("sub"):
            sub_id = payload.get("sub")
            try:
                user_uuid = uuid.UUID(str(sub_id))
            except ValueError:
                user_uuid = sub_id
            return SimpleNamespace(id=user_uuid, email=payload.get("email", "user@example.com"))

    return SimpleNamespace(id=uuid.UUID("11111111-1111-1111-1111-111111111111"), email="user@example.com")


class AuthService:
    def __init__(self, session: AsyncSession):
        self.user_repo = UserRepository(session)

    async def register_user(self, payload: UserRegisterRequest) -> UserResponse:
        existing_user = await self.user_repo.get_by_email(payload.email)
        if existing_user:
            raise BadRequestException("User with this email already exists")

        hashed_pw = hash_password(payload.password)
        user = await self.user_repo.create_user(
            email=payload.email,
            hashed_password=hashed_pw,
            full_name=payload.full_name,
        )
        return UserResponse.model_validate(user)

    async def login_user(
        self, payload: UserLoginRequest, user_agent: Optional[str] = None, ip_address: Optional[str] = None
    ) -> TokenResponse:
        user = await self.user_repo.get_by_email(payload.email)
        if not user or not verify_password(payload.password, user.hashed_password):
            raise UnauthorizedException("Invalid email or password")

        access_token = create_access_token(subject=user.id)
        refresh_token = create_refresh_token(subject=user.id)

        expires_at = datetime.now(timezone.utc) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        await self.user_repo.create_refresh_session(
            user_id=user.id,
            refresh_token=refresh_token,
            expires_at=expires_at,
            user_agent=user_agent,
            ip_address=ip_address,
        )

        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        )

    async def refresh_tokens(
        self, refresh_token: str, user_agent: Optional[str] = None, ip_address: Optional[str] = None
    ) -> TokenResponse:
        payload = decode_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            raise UnauthorizedException("Invalid or expired refresh token")

        ref_session = await self.user_repo.get_refresh_session(refresh_token)
        if not ref_session:
            raise UnauthorizedException("Refresh token revoked or invalid")

        # Rotate refresh token
        await self.user_repo.revoke_refresh_session(refresh_token)

        user_id = uuid.UUID(payload["sub"])
        new_access_token = create_access_token(subject=user_id)
        new_refresh_token = create_refresh_token(subject=user_id)

        expires_at = datetime.now(timezone.utc) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        await self.user_repo.create_refresh_session(
            user_id=user_id,
            refresh_token=new_refresh_token,
            expires_at=expires_at,
            user_agent=user_agent,
            ip_address=ip_address,
        )

        return TokenResponse(
            access_token=new_access_token,
            refresh_token=new_refresh_token,
            token_type="bearer",
            expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        )

    async def logout_user(self, refresh_token: str) -> bool:
        return await self.user_repo.revoke_refresh_session(refresh_token)

    async def get_current_user(self, user_id: uuid.UUID) -> UserResponse:
        user = await self.user_repo.get_by_id(user_id)
        if not user:
            raise UnauthorizedException("User account not found")
        return UserResponse.model_validate(user)
