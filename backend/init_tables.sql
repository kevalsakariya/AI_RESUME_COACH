-- ==========================================
-- PostgreSQL Database Initialization Script
-- Compatible with Cloud Neon PostgreSQL
-- ==========================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_users_email ON users(email);

-- 2. REFRESH SESSIONS TABLE
CREATE TABLE IF NOT EXISTS refresh_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    refresh_token VARCHAR(512) UNIQUE NOT NULL,
    user_agent VARCHAR(255) NULL,
    ip_address VARCHAR(45) NULL,
    is_revoked BOOLEAN NOT NULL DEFAULT FALSE,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_refresh_sessions_user_id ON refresh_sessions(user_id);
CREATE INDEX IF NOT EXISTS ix_refresh_sessions_refresh_token ON refresh_sessions(refresh_token);

-- 3. RESUMES TABLE
CREATE TABLE IF NOT EXISTS resumes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(512) NULL,
    raw_text TEXT NOT NULL,
    summary TEXT NULL,
    raw_analysis JSONB NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_resumes_user_id ON resumes(user_id);

-- 4. RESUME SKILLS TABLE
CREATE TABLE IF NOT EXISTS resume_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(100) NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_skills_resume_id ON resume_skills(resume_id);

-- 5. RESUME PROJECTS TABLE
CREATE TABLE IF NOT EXISTS resume_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    technologies_used JSONB NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_projects_resume_id ON resume_projects(resume_id);

-- 6. RESUME EXPERIENCE TABLE
CREATE TABLE IF NOT EXISTS resume_experience (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    company VARCHAR(200) NOT NULL,
    role VARCHAR(200) NOT NULL,
    duration VARCHAR(100) NULL,
    description TEXT NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_experience_resume_id ON resume_experience(resume_id);

-- 7. RESUME EDUCATION TABLE
CREATE TABLE IF NOT EXISTS resume_education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    institution VARCHAR(200) NOT NULL,
    degree VARCHAR(200) NOT NULL,
    year VARCHAR(50) NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_education_resume_id ON resume_education(resume_id);

-- 8. RESUME CERTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS resume_certifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    issuer VARCHAR(200) NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_certifications_resume_id ON resume_certifications(resume_id);

-- 9. RESUME TECHNOLOGIES TABLE
CREATE TABLE IF NOT EXISTS resume_technologies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_technologies_resume_id ON resume_technologies(resume_id);

-- 10. RESUME SOFT SKILLS TABLE
CREATE TABLE IF NOT EXISTS resume_soft_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_resume_soft_skills_resume_id ON resume_soft_skills(resume_id);

-- 11. INTERVIEW SESSIONS TABLE
CREATE TABLE IF NOT EXISTS interview_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    interview_type VARCHAR(50) NOT NULL DEFAULT 'technical',
    difficulty VARCHAR(50) NOT NULL DEFAULT 'medium',
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_sessions_user_id ON interview_sessions(user_id);
CREATE INDEX IF NOT EXISTS ix_interview_sessions_resume_id ON interview_sessions(resume_id);

-- 12. INTERVIEW QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS interview_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL REFERENCES interview_sessions(id) ON DELETE CASCADE,
    question_number INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    expected_information JSONB NOT NULL DEFAULT '[]'::jsonb,
    topic VARCHAR(100) NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    question_type VARCHAR(50) NOT NULL,
    fingerprint VARCHAR(64) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_questions_interview_id ON interview_questions(interview_id);
CREATE INDEX IF NOT EXISTS ix_interview_questions_fingerprint ON interview_questions(fingerprint);

-- 13. INTERVIEW ANSWERS TABLE
CREATE TABLE IF NOT EXISTS interview_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_id UUID NOT NULL UNIQUE REFERENCES interview_questions(id) ON DELETE CASCADE,
    interview_id UUID NOT NULL REFERENCES interview_sessions(id) ON DELETE CASCADE,
    answer_text TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_answers_question_id ON interview_answers(question_id);
CREATE INDEX IF NOT EXISTS ix_interview_answers_interview_id ON interview_answers(interview_id);

-- 14. ANSWER FEEDBACK TABLE
CREATE TABLE IF NOT EXISTS answer_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    answer_id UUID NOT NULL UNIQUE REFERENCES interview_answers(id) ON DELETE CASCADE,
    correctness VARCHAR(50) NOT NULL,
    feedback TEXT NOT NULL,
    missing_concepts JSONB NOT NULL DEFAULT '[]'::jsonb,
    suggested_improvements JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE INDEX IF NOT EXISTS ix_answer_feedback_answer_id ON answer_feedback(answer_id);

-- 15. ANSWER SCORES TABLE
CREATE TABLE IF NOT EXISTS answer_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    answer_id UUID NOT NULL UNIQUE REFERENCES interview_answers(id) ON DELETE CASCADE,
    technical_score INTEGER NOT NULL DEFAULT 0,
    communication_score INTEGER NOT NULL DEFAULT 0,
    confidence_score INTEGER NOT NULL DEFAULT 0,
    grammar_score INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS ix_answer_scores_answer_id ON answer_scores(answer_id);

-- 16. INTERVIEW SUMMARIES TABLE
CREATE TABLE IF NOT EXISTS interview_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL UNIQUE REFERENCES interview_sessions(id) ON DELETE CASCADE,
    summary_text TEXT NOT NULL DEFAULT '',
    last_updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_summaries_interview_id ON interview_summaries(interview_id);

-- 17. WEAK TOPICS TABLE
CREATE TABLE IF NOT EXISTS weak_topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL REFERENCES interview_sessions(id) ON DELETE CASCADE,
    topic_name VARCHAR(150) NOT NULL,
    occurrences INTEGER DEFAULT 1,
    score_avg DOUBLE PRECISION DEFAULT 0.0
);

CREATE INDEX IF NOT EXISTS ix_weak_topics_interview_id ON weak_topics(interview_id);

-- 18. STRONG TOPICS TABLE
CREATE TABLE IF NOT EXISTS strong_topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL REFERENCES interview_sessions(id) ON DELETE CASCADE,
    topic_name VARCHAR(150) NOT NULL,
    occurrences INTEGER DEFAULT 1,
    score_avg DOUBLE PRECISION DEFAULT 0.0
);

CREATE INDEX IF NOT EXISTS ix_strong_topics_interview_id ON strong_topics(interview_id);

-- 19. INTERVIEW SESSION STATE TABLE
CREATE TABLE IF NOT EXISTS interview_session_state (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL UNIQUE REFERENCES interview_sessions(id) ON DELETE CASCADE,
    current_question_id UUID NULL,
    current_step INTEGER DEFAULT 0,
    total_questions INTEGER DEFAULT 10,
    is_finished BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_session_state_interview_id ON interview_session_state(interview_id);

-- 20. INTERVIEW REPORTS TABLE
CREATE TABLE IF NOT EXISTS interview_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interview_id UUID NOT NULL UNIQUE REFERENCES interview_sessions(id) ON DELETE CASCADE,
    overall_score DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    overall_rating VARCHAR(100) NOT NULL,
    technical_performance TEXT NOT NULL,
    communication_performance TEXT NOT NULL,
    confidence_performance TEXT NOT NULL,
    strong_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
    weak_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
    skill_ratings JSONB NOT NULL DEFAULT '{}'::jsonb,
    topic_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
    project_feedback TEXT NOT NULL DEFAULT '',
    roadmap JSONB NOT NULL DEFAULT '[]'::jsonb,
    recommended_topics JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS ix_interview_reports_interview_id ON interview_reports(interview_id);
