"""
Vector DB & Embedding Service - CURRENTLY DISABLED / COMMENTED OUT
All embedding generation and vector database operations are commented out per requirement.
"""

from typing import List, Optional, Any, Dict

# ==============================================================================
# MILVUS VECTOR DB & COLAB EMBEDDING CODE (COMMENTED OUT)
# ==============================================================================
# import os
# try:
#     from pymilvus import MilvusClient
# except ImportError:
#     MilvusClient = None
#
# MILVUS_URI = os.getenv("MILVUS_URI", os.getenv("MILVUS_URL", "http://localhost:19530"))
# MILVUS_TOKEN = os.getenv("MILVUS_TOKEN", os.getenv("MILVUS_API_KEY", ""))
#
# def _get_client() -> Optional[Any]:
#     if MilvusClient is None:
#         return None
#     try:
#         kwargs = {"uri": MILVUS_URI}
#         if MILVUS_TOKEN:
#             kwargs["token"] = MILVUS_TOKEN
#         return MilvusClient(**kwargs)
#     except Exception:
#         return None
#
# def _ensure_collection(name: str, dimension: int = 384) -> Optional[Any]:
#     client = _get_client()
#     if not client:
#         return None
#     try:
#         if not client.has_collection(collection_name=name):
#             client.create_collection(
#                 collection_name=name,
#                 dimension=dimension,
#                 primary_field_name="id",
#                 id_type="string",
#                 max_length=256,
#                 metric_type="COSINE",
#                 enable_dynamic_field=True,
#             )
#         return client
#     except Exception:
#         return None
#
# def _get_vector_embedding(text: str, vector: Optional[List[float]] = None) -> List[float]:
#     if vector and len(vector) > 0:
#         return vector
#     if not text:
#         return []
#     try:
#         from app.integrations.colab_client import colab_client
#         embedding = colab_client.get_embedding_sync(text)
#         if embedding and len(embedding) > 0:
#             return embedding
#     except Exception:
#         pass
#     return []
# ==============================================================================


def add_resume_embedding(
    resume_id: str,
    text: str,
    metadata: dict,
    vector: Optional[List[float]] = None
) -> None:
    """[EMBEDDING DISABLED] Store resume text and its vector embedding in Milvus Vector DB."""
    # Embedding feature disabled: No-op
    pass


def search_resumes(
    query: str,
    n_results: int = 5,
    vector: Optional[List[float]] = None
) -> List[str]:
    """[EMBEDDING DISABLED] Search Milvus vector DB for resume text matching query vector embedding."""
    # Embedding feature disabled: Return empty list
    return []


def delete_resume_embedding(resume_id: str) -> None:
    """[EMBEDDING DISABLED] Delete resume vector embedding from Milvus Vector DB."""
    # Embedding feature disabled: No-op
    pass


def add_interview_evaluation(
    user_id: str,
    interview_id: str,
    weaknesses: List[str],
    text_summary: str,
    vector: Optional[List[float]] = None
) -> None:
    """[EMBEDDING DISABLED] Store interview evaluation summary and vector embedding in Milvus Vector DB."""
    # Embedding feature disabled: No-op
    pass


def get_past_weaknesses(user_id: str) -> List[str]:
    """[EMBEDDING DISABLED] Retrieve past interview weaknesses from vector DB."""
    # Embedding feature disabled: Return empty list
    return []
