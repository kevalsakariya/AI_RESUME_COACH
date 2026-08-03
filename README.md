# AI Interview Coach

An AI-powered interview preparation platform that creates personalized interview sessions from your resume, target role, experience level, and selected interview categories.

## Features

### Core Features
- **Resume Upload & Parsing**: Upload PDF resumes and automatically extract skills, experience, education, projects, achievements, and certificates
- **Three Interview Modes**:
  - **Normal Mode**: 5 resume-based questions and answers with role-specific preparation
  - **Smart Mode**: 7 adaptive questions with real-time answer evaluation and feedback
  - **Ultra-Pro Mode**: 100 comprehensive questions with strengths/weaknesses and detailed scoring
- **Multiple Interview Categories**: HR, Technical, Projects, Achievements, Certificates, DSA, LLD, HLD, DevOps, Database, JavaScript/React/Node
- **Voice Interview Support**: Use voice recognition to answer questions hands-free
- **Company-Specific Interviews**: Tailor questions to specific company cultures and interview styles
- **Interview Reports**: Download detailed PDF reports with scores, feedback, and improvement suggestions
- **Analytics Dashboard**: Track your interview performance over time

### Tech Stack
- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB Atlas with Mongoose
- **AI**: Ollama + Qwen2.5 7B model
- **Agent Framework**: LangGraph for intelligent interview flows
- **Resume Parsing**: pdf-parse
- **Vector Database**: ChromaDB for resume embeddings
- **Authentication**: NextAuth.js
- **PDF Export**: jsPDF with autoTable

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ and npm
- MongoDB (local or MongoDB Atlas account)
- Ollama with Qwen2.5 7B model installed
- ChromaDB (optional, for advanced features)

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd ai-interview-coach
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/ai-interview-coach
# or use MongoDB Atlas: mongodb+srv://<username>:<password>@cluster.mongodb.net/ai-interview-coach

# Ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5:7b

# ChromaDB (optional)
CHROMADB_URL=http://localhost:8000

# NextAuth (optional, for authentication)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 4. Set up Ollama

Install Ollama and pull the Qwen2.5 model:

```bash
# Install Ollama (if not already installed)
# Visit https://ollama.ai for installation instructions

# Pull the model
ollama pull qwen2.5:7b

# Start Ollama server
ollama serve
```

### 5. Set up MongoDB

**Option 1: Local MongoDB**
```bash
# Install MongoDB locally
# Visit https://www.mongodb.com/try/download/community

# Start MongoDB service
mongod
```

**Option 2: MongoDB Atlas**
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env.local`

### 6. Set up ChromaDB (Optional)

```bash
# Install ChromaDB
pip install chromadb

# Start ChromaDB server
chroma-server --host 0.0.0.0 --port 8000
```

## Running the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Usage

### 1. Upload Your Resume
- Click on the resume upload area
- Select a PDF file from your computer
- The system will automatically parse and extract information

### 2. Configure Interview
- Select your target job role
- Choose your experience level
- Pick an interview mode (Normal, Smart, or Ultra-Pro)
- Select interview categories
- Optionally specify a company name for company-specific questions

### 3. Start Interview
- Click "Start Interview" to begin
- Answer questions by typing or using voice input
- In Smart and Ultra-Pro modes, receive real-time feedback
- Complete all questions to see your results

### 4. Review Results
- View your overall score
- See strengths and areas for improvement
- Read detailed feedback for each answer
- Download a PDF report for future reference

## Project Structure

```
ai-interview-coach/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── api/               # API routes
│   │   │   ├── interview/     # Interview endpoints
│   │   │   └── resume/        # Resume endpoints
│   │   ├── page.tsx           # Main page
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── ui/               # UI components
│   │   ├── InterviewSetup.tsx
│   │   ├── InterviewSession.tsx
│   │   ├── InterviewResults.tsx
│   │   └── AnalyticsDashboard.tsx
│   ├── lib/                   # Utility libraries
│   │   ├── mongodb.ts        # MongoDB connection
│   │   ├── models/           # Mongoose models
│   │   ├── auth.ts           # Authentication
│   │   ├── resume-parser.ts  # Resume parsing
│   │   ├── chromadb.ts       # Vector database
│   │   ├── ollama.ts         # AI integration
│   │   ├── agent.ts          # LangGraph agent
│   │   ├── pdf-export.ts     # PDF generation
│   │   └── voice-recognition.ts
│   └── types/                 # TypeScript types
├── public/                    # Static assets
└── package.json
```

## API Endpoints

### Interview
- `POST /api/interview/question` - Generate interview question
- `POST /api/interview/evaluate` - Evaluate answer
- `POST /api/interview/complete` - Complete interview and get results
- `GET /api/interviews` - Get user's interview history

### Resume
- `POST /api/resume/upload` - Upload and parse resume

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `MONGODB_URI` | MongoDB connection string | Yes | - |
| `OLLAMA_BASE_URL` | Ollama server URL | Yes | `http://localhost:11434` |
| `OLLAMA_MODEL` | Ollama model name | Yes | `qwen2.5:7b` |
| `CHROMADB_URL` | ChromaDB server URL | No | `http://localhost:8000` |
| `NEXTAUTH_URL` | NextAuth URL | No | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | NextAuth secret | No | - |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | No | - |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | No | - |

## Troubleshooting

### Ollama Connection Issues
- Ensure Ollama is running: `ollama serve`
- Verify the model is installed: `ollama list`
- Check if the port is accessible: `curl http://localhost:11434`

### MongoDB Connection Issues
- Verify MongoDB is running
- Check your connection string format
- Ensure your IP is whitelisted (for MongoDB Atlas)

### Resume Parsing Issues
- Ensure the PDF is not password protected
- Check that the PDF contains text (not scanned images)
- Verify pdf-parse is installed correctly

## Future Enhancements

- Multi-agent architecture for specialized interviewers
- Live coding interviews with code execution
- Screen sharing for technical interviews
- Mock recruiter mode with realistic interviewer personas
- Team hiring dashboard for recruiters
- AI-generated personalized learning plans
- Integration with video conferencing platforms
- Mobile app support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on the GitHub repository.
