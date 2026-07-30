import uuid
from typing import Optional
from fastapi import Depends, Header
from app.core.security import decode_token
from app.core.exceptions import UnauthorizedException


async def get_current_user_id(authorization: Optional[str] = Header(None)) -> uuid.UUID:
    if not authorization or not authorization.startswith("Bearer "):
        raise UnauthorizedException("Missing or invalid Authorization header")

    token = authorization.split(" ")[1]
    payload = decode_token(token)

    if not payload or payload.get("type") != "access":
        raise UnauthorizedException("Invalid or expired access token")

    sub = payload.get("sub")
    if not sub:
        raise UnauthorizedException("Malformed token payload")

    try:
        return uuid.UUID(sub)
    except ValueError:
        raise UnauthorizedException("Invalid user ID in token claim")
