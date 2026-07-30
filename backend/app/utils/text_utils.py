import re


def clean_extracted_text(text: str) -> str:
    """Clean up raw extracted text from PDFs and Word documents."""
    if not text:
        return ""
    # Remove null bytes
    text = text.replace("\x00", "")
    # Normalize multiple whitespace lines
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)


def truncate_text(text: str, max_words: int = 1500) -> str:
    """Truncate long text blocks by word count to safeguard token windows."""
    words = text.split()
    if len(words) <= max_words:
        return text
    return " ".join(words[:max_words]) + "... [Truncated]"
