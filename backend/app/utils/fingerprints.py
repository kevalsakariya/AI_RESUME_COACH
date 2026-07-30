import hashlib
import re


def generate_question_fingerprint(question_text: str) -> str:
    """
    Generates a deterministic SHA256 fingerprint for a question string
    after normalizing whitespace, casing, and punctuation.
    Used for duplicate question detection in database queries.
    """
    normalized = re.sub(r"[^\w\s]", "", question_text.lower())
    normalized = " ".join(normalized.split())
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()
