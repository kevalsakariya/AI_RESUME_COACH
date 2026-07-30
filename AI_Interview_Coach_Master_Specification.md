# AI Interview Coach - Master Project Specification

## Vision
AI Interview Coach is an AI-powered interview preparation platform that understands a user's resume, role, experience level, strengths, weaknesses, and interview history to conduct realistic interviews and provide coaching.

## Core Modes

### Normal Mode
- Resume upload
- Role selection
- Experience level
- Top 10 interview questions
- Top 10 model answers
- Preparation roadmap

### Smart Mode
Flow:
Question → User Answer → AI Evaluation → Improved Answer → Next Question

Evaluation:
- Technical Accuracy
- Communication
- Professionalism
- Confidence
- Completeness

### Ultra-Pro Mode
User selects categories:
- HR
- Behavioral
- Technical
- DSA
- OOP
- DBMS
- OS
- CN
- JavaScript
- TypeScript
- React
- Next.js
- Node.js
- Express
- MongoDB
- SQL
- Redis
- Docker
- Kubernetes
- DevOps
- AWS
- Projects
- Achievements
- Certifications
- LLD
- HLD
- System Design
- Leadership

Agent dynamically builds an interview plan based on resume, selected categories, and weaknesses.

## Resume Intelligence
Pipeline:
Upload → Parse → Extract → Structure → Store

Extract:
- Skills
- Projects
- Education
- Experience
- Achievements
- Certifications

## AI Agent Architecture
Responsibilities:
- Generate Questions
- Evaluate Answers
- Track Weaknesses
- Update Memory
- Select Next Question

## Memory System
Short-Term Memory:
- Current interview

Long-Term Memory:
- Previous interviews
- Scores
- Weak topics
- Strong topics

## RAG Layer
Sources:
- Resume
- Previous Interviews
- Reports

Vector DB:
- ChromaDB

## Answer Evaluation
Metrics:
- Technical Accuracy
- Communication
- Professionalism
- Confidence
- Depth

## DSA Mode
- Coding Questions
- Complexity Analysis
- Follow-up Questions

## LLD Mode
Examples:
- Parking Lot
- Elevator
- BookMyShow

## HLD Mode
Examples:
- YouTube
- Uber
- Netflix
- WhatsApp

## Analytics
- Total Interviews
- Average Score
- Weak Topics
- Strong Topics
- Progress Trends

## Database Collections
- Users
- Resumes
- Interviews
- Questions
- Answers
- Reports
- LearningPlans

## Tech Stack
Frontend:
- Next.js
- TypeScript
- Tailwind
- ShadCN

Backend:
- Next.js API Routes

Database:
- MongoDB Atlas

AI:
- Ollama
- Qwen3 8B

Agent:
- LangGraph

Authentication:
- Auth.js

## Future Features
- Multi-Agent Interview Panels
- Recruiter Agent
- Technical Agent
- DSA Agent
- HLD Agent
- Voice Interviews
- Live Coding Environment
- Career Coach

## Success Criteria
The system should behave like a personalized interviewer and coach that adapts to each user and continuously improves their interview readiness.
