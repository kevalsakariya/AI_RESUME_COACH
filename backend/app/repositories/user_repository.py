import uuid
from typing import Optional
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.database_table_info.user import User
from app.database_table_info.refresh_session import RefreshSession


class UserRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, user_id: uuid.UUID) -> Optional[User]:
        result = await self.session.execute(select(User).where(User.id == user_id))
        return result.scalar_one_or_none()

    async def get_by_email(self, email: str) -> Optional[User]:
        result = await self.session.execute(select(User).where(User.email == email))
        return result.scalar_one_or_none()

    async def create_user(self, email: str, hashed_password: str, full_name: str, id: Optional[uuid.UUID] = None) -> User:
        if id:
            user = User(id=id, email=email, hashed_password=hashed_password, full_name=full_name)
        else:
            user = User(email=email, hashed_password=hashed_password, full_name=full_name)
        self.session.add(user)
        await self.session.flush()
        return user

    async def create_refresh_session(
        self, user_id: uuid.UUID, refresh_token: str, expires_at, user_agent: Optional[str] = None, ip_address: Optional[str] = None
    ) -> RefreshSession:
        ref_session = RefreshSession(
            user_id=user_id,
            refresh_token=refresh_token,
            expires_at=expires_at,
            user_agent=user_agent,
            ip_address=ip_address,
        )
        self.session.add(ref_session)
        await self.session.flush()
        return ref_session

    async def get_refresh_session(self, refresh_token: str) -> Optional[RefreshSession]:
        result = await self.session.execute(
            select(RefreshSession).where(RefreshSession.refresh_token == refresh_token, RefreshSession.is_revoked == False)
        )
        return result.scalar_one_or_none()

    async def revoke_refresh_session(self, refresh_token: str) -> bool:
        ref_session = await self.get_refresh_session(refresh_token)
        if ref_session:
            ref_session.is_revoked = True
            await self.session.flush()
            return True
        return False
