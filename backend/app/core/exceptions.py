from fastapi import HTTPException, status
from typing import Any, Dict, Optional


class BaseAPIException(HTTPException):
    def __init__(
        self,
        status_code: int,
        error_code: str,
        message: str,
        headers: Optional[Dict[str, Any]] = None,
    ):
        self.error_code = error_code
        self.message = message
        super().__init__(
            status_code=status_code,
            detail={"code": error_code, "message": message},
            headers=headers,
        )


class UnauthorizedException(BaseAPIException):
    def __init__(self, message: str = "Invalid or expired token"):
        super().__init__(
            status_code=status.HTTP_401_UNAUTHORIZED,
            error_code="UNAUTHORIZED",
            message=message,
            headers={"WWW-Authenticate": "Bearer"},
        )


class ForbiddenException(BaseAPIException):
    def __init__(self, message: str = "Access forbidden"):
        super().__init__(
            status_code=status.HTTP_403_FORBIDDEN,
            error_code="FORBIDDEN",
            message=message,
        )


class NotFoundException(BaseAPIException):
    def __init__(self, message: str = "Requested resource not found"):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            error_code="NOT_FOUND",
            message=message,
        )


class BadRequestException(BaseAPIException):
    def __init__(self, message: str = "Bad request"):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            error_code="BAD_REQUEST",
            message=message,
        )


class ColabServiceException(BaseAPIException):
    def __init__(self, message: str = "AI Inference Service error"):
        super().__init__(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            error_code="AI_SERVICE_UNAVAILABLE",
            message=message,
        )


class FileValidationException(BaseAPIException):
    def __init__(self, message: str = "Invalid file payload"):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            error_code="INVALID_FILE",
            message=message,
        )
