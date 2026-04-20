# 3D Model Controller

An interactive AI-driven 3D model control system that allows users to manipulate a 3D character or object using natural language commands. The system bridges human language and real-time 3D rendering by combining modern frontend graphics, backend APIs, and LLM-based agents.

Three.js frontend + FastAPI backend + LangChain agent for natural-language 3D model control.

## Stack
- **Frontend**: Three.js (GLB viewer + bone rotation)
- **Backend**: FastAPI (joint control endpoints)
- **Agent**: LangChain + OpenAI (natural language → API calls)

## Quick Start

```bash
# Backend
cd backend
pip install -r requirements.txt
cp ../.env.example ../.env   # fill in your OpenAI key
uvicorn app:app --reload

# Frontend (in a second terminal)
cd frontend
npx serve .   # or just open index.html via Live Server in VS Code
```

## Adding a new joint
1. Add a router file in `backend/routers/`
2. Add a `@tool` in `backend/agent/tools.py`
3. Add the bone name mapping in `frontend/src/model_controller.js`
