import os
from typing import Tuple
from app.core.config import settings
from app.core.exceptions import FileValidationException


def validate_file_upload(file_name: str, file_bytes: bytes) -> Tuple[str, str]:
    """
    Validates file extension, size, and header signatures.
    Returns (ext, mime_type) if valid.
    """
    ext = os.path.splitext(file_name)[1].lower()
    if ext not in settings.ALLOWED_EXTENSIONS:
        raise FileValidationException(f"Unsupported file format '{ext}'. Supported: {', '.join(settings.ALLOWED_EXTENSIONS)}")

    file_size_mb = len(file_bytes) / (1024 * 1024)
    if file_size_mb > settings.MAX_UPLOAD_SIZE_MB:
        raise FileValidationException(f"File size ({file_size_mb:.1f} MB) exceeds maximum allowed size ({settings.MAX_UPLOAD_SIZE_MB} MB)")

    # MIME Magic Byte check
    if ext == ".pdf" and not file_bytes.startswith(b"%PDF"):
        raise FileValidationException("File extension is .pdf but content is not a valid PDF document")

    if ext == ".docx" and not (file_bytes.startswith(b"PK\x03\x04") or file_bytes.startswith(b"PK\x05\x06")):
        raise FileValidationException("File extension is .docx but content is not a valid Office Open XML ZIP file")

    return ext, "application/pdf" if ext == ".pdf" else "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
