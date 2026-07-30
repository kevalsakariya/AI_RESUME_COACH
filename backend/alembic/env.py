import asyncio
from logging.config import fileConfig
from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import async_engine_from_config
from alembic import context

from app.core.config import settings
from app.database.base import Base

# Import all SQLAlchemy models to register metadata with Alembic
from app.database_table_info.user import User
from app.database_table_info.refresh_session import RefreshSession
from app.database_table_info.resume import Resume, ResumeSkill, ResumeProject, ResumeExperience, ResumeEducation, ResumeCertification, ResumeTechnology, ResumeSoftSkill
from app.database_table_info.interview import InterviewSession
from app.database_table_info.question import InterviewQuestion
from app.database_table_info.answer import InterviewAnswer
from app.database_table_info.feedback import AnswerFeedback
from app.database_table_info.score import AnswerScore
from app.database_table_info.memory import InterviewSummary, WeakTopic, StrongTopic, InterviewSessionState
from app.database_table_info.report import InterviewReport

config = context.config
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

if config.config_file_name is not None:
    fileConfig(config.config_file_name)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    connectable = async_engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


def run_migrations_online() -> None:
    asyncio.run(run_async_migrations())


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
