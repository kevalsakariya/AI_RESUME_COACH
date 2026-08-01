# Production AI Interview Coach Backend

Production-ready FastAPI backend for the **AI Interview Coach Platform**, built with PostgreSQL (Async SQLAlchemy 2.0 + Alembic), JWT Auth with Refresh Token rotation, local Resume parsing (PyMuPDF & python-docx), 4-Level Memory architecture, and decoupled Colab AI inference over HTTP (ngrok).

---

## Architecture Overview

```text
                    React / Next.js Frontend
                               │
                               │ HTTPS REST API (/api/v1)
                               ▼
                        FastAPI Backend
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
PostgreSQL Database     Redis / Local Cache   Colab AI Inference Engine
(Async SQLAlchemy 2.0)   (Session & Speed)     (via ngrok HTTP POST)
                                                    │
                                                    ▼
                                                Qwen LLM
```

---

## 🚀 Quick Start (Local Development)

### 1. Environment Setup
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your cloud PostgreSQL credentials and Colab ngrok URL:
```ini
DATABASE_URL="postgresql+asyncpg://postgres:postgres@localhost:5432/interview_db"
COLAB_AI_BASE_URL="https://your-colab-ngrok-url.ngrok-free.app"
SECRET_KEY="super-secret-key-change-this"
```

### 3. Run Database Migrations
```bash
alembic revision --autogenerate -m "Initial schema setup"
alembic upgrade head
```

### 4. Start Development Server
```bash
uvicorn main:app --reload --port 8000
```
Swagger API Documentation will be live at `http://localhost:8000/docs`.

---

## 🐳 Docker Deployment

### Option 1: Using Docker Compose (Recommended)
```bash
cd backend
# Copy .env.example to .env and configure your environment variables
cp .env.example .env
# Build and start the container
docker-compose up --build
```

### Option 2: Using Docker directly
```bash
cd backend
# Build the Docker image
docker build -t ai-resume-coach-backend .
# Run the container with environment variables
docker run -p 8000:8000 --env-file .env ai-resume-coach-backend
```

### Docker vs Local Setup
Both Docker and local setups produce identical behavior:
- **Same FastAPI application** with identical API endpoints
- **Same database connections** to PostgreSQL
- **Same configuration** via environment variables
- **Same health check** at `/health` endpoint
- **Same API documentation** at `/docs`

### Docker Benefits
- **No local Python environment setup** - all dependencies are pre-installed
- **Consistent environment** across different machines
- **Easy deployment** to cloud platforms (Render, AWS, etc.)
- **Isolated dependencies** - no conflicts with local Python packages
- **Health monitoring** - built-in health checks

---

## ⚡ Google Colab Inference Setup

To run the stateless AI inference engine in Google Colab:

```python
# Colab Notebook Code snippet
!pip install fastapi uvicorn pyngrok langchain-groq pydantic

import os, uvicorn
from fastapi import FastAPI, Request
from pyngrok import ngrok

app = FastAPI()
ngrok.set_auth_token("YOUR_NGROK_AUTHTOKEN")
public_url = ngrok.connect(8000).public_url
print("COLAB_AI_BASE_URL =", public_url)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/v1/inference/resume-analysis")
async def resume_analysis(request: Request):
    payload = await request.json()
    # Call Qwen / LLM here & return standard structured JSON
    return {
        "success": True,
        "request_id": payload.get("request_id"),
        "data": {
            "summary": "Candidate profile summary",
            "skills": [{"name": "Python", "category": "Backend"}],
            "technologies": ["FastAPI", "PostgreSQL"],
            "projects": [],
            "experience": [],
            "education": [],
            "certifications": [],
            "soft_skills": ["Problem Solving"]
        }
    }

# Run server
uvicorn.run(app, host="0.0.0.0", port=8000)
```

Copy the printed `COLAB_AI_BASE_URL` into your backend `.env` file!

---

## ☁️ Render Deployment Instructions

1. Connect your repository to **Render Web Services**.
2. Environment: **Docker** (Render will use `backend/Dockerfile`).
3. Set the Environment Variables:
   - `DATABASE_URL`: Cloud PostgreSQL connection string (Supabase, Neon, Render Postgres).
   - `COLAB_AI_BASE_URL`: Your active ngrok URL.
   - `SECRET_KEY`: Random 32+ character string.
4. Render Build Command: Docker build happens automatically.
5. Render Start Command: Container default `uvicorn main:app --host 0.0.0.0 --port 8000`.

---

## 🧪 End-to-End API Testing Flow

1. **Register**: `POST /api/v1/auth/register`
2. **Login**: `POST /api/v1/auth/login` (Copy `access_token`)
3. **Upload Resume**: `POST /api/v1/resumes` (Form-data with `.pdf` or `.docx` file)
4. **Create Interview**: `POST /api/v1/interviews` with `resume_id`
5. **Start Interview**: `POST /api/v1/interviews/{interview_id}/start` (Returns 1st Question)
6. **Submit Answer**: `POST /api/v1/interviews/{interview_id}/answers` with `question_id` & `answer_text`
7. **End Interview**: `POST /api/v1/interviews/{interview_id}/end` (Generates & saves Final Report)
