# AI Engineering Assessment Starter

A Copilot-first full-stack starter for a four-hour AI application assessment.

**Stack:** FastAPI, Pydantic, React, TypeScript, Vite and Docker. The demo works without an LLM key; connect a provider only when the brief requires it.

## Quick start

1. Copy `.env.example` to `.env`.
2. Backend:
   - `cd backend`
   - `python -m venv .venv`
   - Windows: `.venv\Scripts\Activate.ps1`; macOS/Linux: `source .venv/bin/activate`
   - `pip install -r requirements.txt`
   - `uvicorn app.main:app --reload --port 8000`
3. Frontend in another terminal:
   - `cd frontend`
   - `npm install`
   - `npm run dev`
4. Open http://localhost:5173. API docs: http://localhost:8000/docs.
5. Tests: `cd backend && pytest`; then `cd frontend && npm run test && npm run build`.

Docker: `docker compose up --build`.

## GitHub Copilot
Open in VS Code with GitHub Copilot Chat. Read `AGENTS.md` and `.github/copilot-instructions.md`. Specialist agents live in `.github/agents/`; reusable prompts in `.github/prompts/`; focused skills in `.github/skills/`. If your Copilot version does not surface a custom agent or prompt automatically, open its Markdown file and use its instructions in chat.

## Structure
- `.github/agents/`: orchestrator, frontend, backend, AI, security/QA roles
- `.github/prompts/`: brief analysis, architecture, vertical slice, AI feature, debugging, review
- `.github/instructions/`: path-specific coding guidance
- `.github/skills/`: reusable task playbooks
- `backend/`: FastAPI starter and tests
- `frontend/`: React + TypeScript starter
- `docs/`: architecture, assessment playbook, decision log and demo script

The assessment brief always takes priority over this template. Keep the MVP small, get one vertical slice working, verify it and explain trade-offs. Never claim a test passed unless it was run.
