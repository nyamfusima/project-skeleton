# PROJECT SKELETON

**Your personal engineering playbook, reusable AI skills and project launch system.**

This repository is your working manual for building software. It is not an application template that every project must copy wholesale. It is the source of your standards, workflows, prompts, specialist-agent instructions and reusable skills. Start each new project by consulting it, selecting only what the project needs, and adapting the selected instructions to that project's actual stack and constraints.

> **Working principle:** understand first, design deliberately, build one complete slice, verify continuously, then deploy safely. AI accelerates the work; you remain responsible for the decisions and the code.

---

## 1. How to use this repository

When starting a new project:

1. Create the new project folder and initialise Git.
2. Write down the problem statement and who has the problem.
3. Use the `01-discovery` skill and `01-understand-problem` prompt to turn the brief into requirements and acceptance criteria.
4. Use `02-architecture` to compare suitable architectures and stacks. Do not choose technologies just because they are familiar.
5. Select the relevant skills from `library/skills/` and copy/adapt them into the new repo's agent/skill location. Keep only what applies.
6. Add the core rules from `library/rules/` to the new project's `AGENTS.md`, `CLAUDE.md`, or Copilot instructions. The adapter guide explains where each tool expects files.
7. Build a thin, end-to-end vertical slice before expanding the feature set.
8. Test, review, threat-model, document and deploy using the checklists in this repository.

**Do not copy the entire skeleton into every project by default.** It contains optional guidance for frontend, backend, AI, data, integrations, mobile and deployment. Select the useful parts, then add project-specific rules. The project's actual brief, security requirements and platform constraints always take precedence over generic defaults.

### Copy a skill into a new project (Windows PowerShell)

From the new project's root, copy only the skill you need. Replace the source path with where you keep this repository.

```powershell
# GitHub Copilot skill
New-Item -ItemType Directory -Force .github\skills | Out-Null
Copy-Item -Recurse "C:\path\to\project-skeleton\library\skills\01-discovery" .github\skills\

# Claude Code skill
New-Item -ItemType Directory -Force .claude\skills | Out-Null
Copy-Item -Recurse "C:\path\to\project-skeleton\library\skills\01-discovery" .claude\skills\
```

Or copy the relevant prompt and ask Claude Code/Copilot to adapt it to the project. Start with `library/prompts/00-adapt-toolkit-to-project.md` when you want the assistant to inspect the new repo and select the right rules and skills. See `docs/ASSISTANT-SETUP.md` for assistant-specific locations.

### Quick start checklist for a new project

- [ ] Create the repository and add `.gitignore`, `README.md` and environment-variable example files.
- [ ] Capture the problem, users, outcomes, constraints and non-goals.
- [ ] Define measurable acceptance criteria and the smallest useful MVP.
- [ ] Identify data sensitivity, auth, permissions, external services and deployment constraints.
- [ ] Compare stack options; record the choice and trade-offs.
- [ ] Define architecture, boundaries, API/data contracts and a simple project structure.
- [ ] Configure formatting, linting, type checks, tests and CI early.
- [ ] Build one end-to-end happy path; then cover failure states.
- [ ] Run security, accessibility, responsive and quality checks.
- [ ] Document setup, environment variables, migrations, operations and deployment.
- [ ] Deploy to a staging/preview environment, smoke-test, then promote to production.

---

## 2. The end-to-end workflow

| Phase | Goal | Use |
|---|---|---|
| 0. Setup | Clean repo, tooling, working agreement | `workflows/00-repository-setup.md` |
| 1. Discover | Understand the real problem and user | `01-discovery` skill; prompt 01 |
| 2. Specify | Scope MVP, acceptance criteria and edge cases | `02-requirements` skill; prompt 02 |
| 3. Architect | Choose stack, boundaries, data model and API contracts | `03-architecture` skill; prompt 03 |
| 4. Plan | Break work into small verifiable tasks | `04-implementation-planning` skill; prompt 04 |
| 5. Build | Implement a thin vertical slice, then iterate | `05-vertical-slice` skill; prompt 05 |
| 6. Integrate AI | Add models/tools only where they add value | `06-ai-feature-engineering` skill |
| 7. Verify | Tests, Bug Hunter, QA and security reviews | skills 07–10; prompts 06–08 |
| 8. Release | CI, environment, deployment, smoke tests and rollback | `workflows/08-release-and-deployment.md` |
| 9. Maintain | Monitor, handle incidents, improve safely | `workflows/09-maintenance.md` |

### A good default development loop

1. Read the requirement and inspect the existing code before editing.
2. State the intended change and acceptance criteria.
3. Identify the files and interfaces likely to change.
4. Make the smallest coherent implementation.
5. Run the narrow relevant test first, then broader checks.
6. Inspect the diff for unrelated changes, security issues and generated-code mistakes.
7. Update docs/config/tests when behavior changes.
8. Summarise what changed, what was tested, what failed and what remains.

Never ask an agent to "build the whole app" in one unbounded task. Give it a defined outcome, context, allowed files, constraints and verification steps.

---

## 3. Repository map

```text
project-skeleton/
├── README.md                         # This personal operating manual
├── AGENTS.md                         # Cross-tool baseline for coding agents
├── library/
│   ├── rules/                        # Copy/adapt core engineering standards
│   ├── skills/                       # Portable, reusable task playbooks
│   ├── prompts/                      # Reusable prompts for any assistant
│   ├── checklists/                   # Review, release and quality gates
│   └── templates/                    # Project brief, ADR, env and README templates
├── .github/
│   ├── copilot-instructions.md        # GitHub Copilot repository guidance
│   ├── agents/                       # Copilot specialist agents
│   ├── instructions/                 # File/path-specific instructions
│   ├── prompts/                      # Copilot prompt files
│   └── skills/                       # Copilot-compatible skill examples
├── .claude/                          # Claude Code instructions and agent definitions
├── workflows/                        # Step-by-step project lifecycle guides
├── docs/                             # Architecture notes and decision records
├── backend/                          # Optional FastAPI reference implementation
├── frontend/                         # Optional React + TypeScript reference implementation
└── docker-compose.yml                # Optional local reference stack
```

The `backend/` and `frontend/` folders are a small runnable reference stack, not mandatory architecture. Remove them or replace them when a project uses a different design.

---

## 4. AI-assisted development: how to work with agents

Use the orchestrator as a coordinator, not as an unquestioned authority. It should inspect the repo, ask about missing requirements, produce a plan and delegate bounded work. Specialist agents should work from agreed interfaces and avoid editing the same files simultaneously.

| Agent | Best used for |
|---|---|
| Orchestrator / Architect | Understand brief, choose workflow, plan and coordinate |
| Frontend / UI Engineer | UX flows, React components, responsive UI and accessibility |
| Backend Engineer | API design, domain logic, persistence and integrations |
| AI Engineer | LLM workflows, structured outputs, RAG, tools and evaluations |
| API Security Reviewer | Auth, authorization, validation, secrets, abuse and OWASP risks |
| QA Engineer | Test strategy, coverage, regression and release readiness |
| Bug Hunter | Adversarial exploration, edge cases, repro steps and defect reports |
| DevOps / Release Engineer | Docker, CI/CD, cloud deployment, observability and rollback |

### The handoff format

Every delegated task should include:

- **Outcome:** what must work when finished.
- **Context:** relevant product behavior, files and architecture.
- **Scope:** files or modules allowed to change.
- **Contract:** API, types, schemas or interfaces to preserve.
- **Constraints:** stack, design system, security, performance and compatibility.
- **Acceptance criteria:** observable pass/fail conditions.
- **Verification:** exact tests, commands or manual checks to run.
- **Handoff:** changed files, decisions, tests run, known gaps.

Do not parallelise tasks that depend on an unsettled API or data contract. Agree the contract first, then split frontend/backend work.

### Rules for AI-generated code

- Treat generated code, model output, retrieved documents and tool results as untrusted until checked.
- Do not paste secrets, customer data or private credentials into unapproved AI tools.
- Review every diff; understand the code you keep.
- Never claim a test, build, deployment or security check passed unless it actually ran successfully.
- Do not let an agent silently change architecture, dependencies, auth behavior or data schemas.
- Ask for the simplest maintainable solution, not the most elaborate one.

---

## 5. Frontend quality: no AI slop

The UI should look intentional, not like a generic AI-generated dashboard. Before building screens, establish the user journey, information hierarchy, design direction and component system.

### Suggested workflow and resources

1. Inspect the product's audience, brand, existing website and visual references.
2. Write a short design brief: tone, density, typography, spacing, color, interaction style and responsive behavior.
3. Check existing project components before adding dependencies.
4. Use a consistent component library where appropriate:
   - [shadcn/ui](https://ui.shadcn.com/) — composable, editable components for React.
   - [21st.dev](https://21st.dev/) — discover and adapt polished UI components/patterns; inspect the code and dependencies before use.
   - [Radix UI](https://www.radix-ui.com/) — accessible low-level primitives.
   - [Tailwind CSS](https://tailwindcss.com/) — utility styling when it fits the project.
   - [Lucide](https://lucide.dev/) — consistent icon set.
   - [Motion](https://motion.dev/) — use animation purposefully, not decoratively.
   - [Storybook](https://storybook.js.org/) — useful when a project has a substantial reusable component system.
5. Build the page shell and one complete user flow before creating every screen.
6. Test mobile, tablet, desktop, keyboard navigation, loading, empty, error and success states.

### Visual quality rules

- Avoid generic gradients, glowing blobs, excessive glassmorphism, random rounded cards and decorative charts unless the product's design direction calls for them.
- Do not use emoji as interface icons. Use one coherent icon library.
- Avoid inconsistent spacing, arbitrary font sizes, mixed radii and too many accent colors. Define design tokens.
- Do not make every element a card. Use whitespace, typography, dividers and hierarchy.
- Use realistic, concise copy and meaningful empty states; no lorem ipsum in final screens.
- Every button must do something. Every form needs validation, feedback and a clear error state.
- Use semantic HTML, visible focus states, sufficient contrast and accessible labels.
- Make layouts responsive by design, not by shrinking desktop layouts at the end.
- Use real product content and relevant imagery. Avoid unrelated stock photos.
- Keep motion subtle, purposeful and respectful of reduced-motion preferences.
- Prefer existing project patterns over installing another library for one small component.

**Never blindly paste a component from a gallery.** Check its license, accessibility, responsive behavior, dependencies, bundle impact, design fit and maintainability. Adapt it to the project's design tokens.

---

## 6. API, security and data quality

Security is part of implementation, not a final polish step. Use least privilege, validate at trust boundaries and make authorization decisions on the server.

Baseline checks:

- Authentication and authorization are separate. Check access to each resource/action; do not trust a hidden frontend button.
- Validate and normalize all input server-side; enforce size, type, format and range limits.
- Use parameterized queries/ORM-safe operations. Never concatenate untrusted input into SQL, shell commands or code.
- Store secrets in a secret manager or environment injection; commit only `.env.example` with placeholders.
- Apply CORS narrowly, secure cookies appropriately, rate-limit sensitive/public endpoints and configure safe headers.
- Avoid leaking stack traces, tokens, personal data or internal identifiers in errors/logs.
- Protect file uploads, webhooks, exports and background jobs with size, type, signature and permission checks.
- Use timeouts, bounded retries, idempotency where appropriate and safe failure behavior for external services.
- Apply least privilege to database users, cloud service accounts, API keys and AI tools.
- Consider tenant isolation, audit logs, retention, backups and deletion requirements when relevant.
- Review dependency vulnerabilities and pin/lock dependencies for reproducible builds.
- Threat-model the actual data flows and abuse cases; do not claim a generic checklist guarantees security.

For AI features, also consider prompt injection, data exfiltration, tool permission boundaries, unsafe generated SQL/code, untrusted retrieval content, output validation, model cost/latency, refusal/fallback behavior and human approval for consequential actions.

---

## 7. Commands worth knowing

Commands vary by stack and OS. These are common examples; use the package manager and scripts actually present in the project.

### Git

```bash
git init
git status
git add .
git commit -m "chore: initial project setup"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
git pull --rebase
git log --oneline --graph --decorate -10
git diff
git diff --staged
```

### Docker

```bash
docker --version
docker compose version
docker compose up --build
docker compose up -d
docker compose ps
docker compose logs -f
docker compose logs -f <service>
docker compose exec <service> sh
docker compose down
docker compose down -v  # destructive: also removes named volumes/data
```

On Windows, start Docker Desktop and wait for the engine to be running before Compose commands. Run Compose from the directory containing `docker-compose.yml`.

### Python / FastAPI

```bash
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
pytest -q
ruff check .
ruff format .
mypy .
```

### Node / React

```bash
node --version
npm --version
npm install
npm run dev
npm run lint
npm run test
npm run build
npm run preview
```

### Debugging and inspection

```bash
# Check listening ports (Windows)
netstat -ano | findstr :8000
# Check listening ports (macOS/Linux)
lsof -i :8000
# Docker resource state
docker compose ps
docker compose logs --tail=100
# Inspect environment keys without printing secret values
```

Never paste secret values into terminal screenshots, logs, issue trackers or AI chats.

---

## 8. Deployment principles

Do not pick a hosting platform before understanding runtime, traffic, region, data residency, budget, compliance, background jobs, networking and operational needs. See `workflows/08-release-and-deployment.md` for the full checklist.

Common options (not universal recommendations):

- **Frontend/static web:** Vercel, Netlify, Cloudflare Pages, or a cloud static hosting service.
- **Containerised API/services:** Google Cloud Run, Azure Container Apps, AWS App Runner/ECS, Fly.io, Render or Kubernetes when justified.
- **Managed database:** managed PostgreSQL or the platform's appropriate database service; choose backups, networking and access controls deliberately.
- **Secrets:** cloud secret manager or deployment platform's protected environment settings.
- **CI/CD:** GitHub Actions or the platform's native pipeline.

Production release checklist:

- [ ] Correct production build and locked dependencies.
- [ ] Secrets configured outside source control; no development credentials.
- [ ] Database migrations reviewed, backed up and tested.
- [ ] Auth, CORS, rate limits, permissions and security headers configured.
- [ ] Health/readiness checks and useful structured logs available.
- [ ] Monitoring/alerts and error tracking configured to the project's needs.
- [ ] Smoke tests cover the most important user journey.
- [ ] Rollback or forward-fix plan is known.
- [ ] Domain, TLS, DNS and environment URLs checked.
- [ ] Privacy, retention and backup requirements addressed.

A successful deploy command is not proof the product works. Verify the deployed URL and critical flows.

---

## 9. Reference application

The `frontend/` and `backend/` directories contain a deliberately small React + TypeScript + Vite frontend and FastAPI backend, with Docker Compose. Use it to learn a working vertical slice or as a starting point when that stack is suitable. It is optional. Its presence does not mean every project should use React or FastAPI.

Local Docker run (from the repository root):

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- API: http://localhost:8000
- API docs: http://localhost:8000/docs

Stop with `Ctrl+C`, then `docker compose down`.

---

## 10. Keeping this toolkit useful

After each meaningful project, improve this repository:

- Add a skill when you repeat a task and discover a reliable method.
- Add a prompt when a recurring request benefits from a consistent input/output format.
- Add a rule only when it is broadly useful; avoid bloating global instructions.
- Record decisions and pitfalls, not just tool lists.
- Remove stale tools, commands and recommendations.
- Keep examples short, tested and adaptable.

**The goal is not to use the most agents or tools. The goal is to consistently ship useful, secure, polished software with less wasted effort.**
