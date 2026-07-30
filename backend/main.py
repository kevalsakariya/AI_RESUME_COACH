from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.logging import setup_logging
from app.middleware.error_handler import global_exception_handler
from app.middleware.rate_limit import RateLimitMiddleware
from app.api.v1.schemas.router import api_router

from app.database.base import Base
from app.database.session import engine

# Import all database models so metadata is registered with Base
import app.database_table_info.user
import app.database_table_info.refresh_session
import app.database_table_info.resume
import app.database_table_info.interview
import app.database_table_info.question
import app.database_table_info.answer
import app.database_table_info.feedback
import app.database_table_info.score
import app.database_table_info.memory
import app.database_table_info.report

# Initialize Structured Logging
setup_logging()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Automatically create any missing database tables on Neon/PostgreSQL when server starts
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
    except Exception as e:
        print(f"Table initialization note: {e}")
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# Exception Middleware
app.add_exception_handler(Exception, global_exception_handler)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rate Limiting (120 req / min per IP)
app.add_middleware(RateLimitMiddleware, max_requests=120, window_seconds=60)

# Register API Router
app.include_router(api_router, prefix=settings.API_V1_STR)


@app.get("/health", tags=["Health"])
async def root_health_check():
    return {
        "success": True,
        "data": {
            "status": "online",
            "service": settings.PROJECT_NAME,
            "version": settings.VERSION,
            "environment": settings.ENVIRONMENT,
        },
        "message": "Backend operational",
    }
