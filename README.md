# Personal AI Engineering Toolkit

A reusable engineering handbook for starting, building, testing, and operating software projects. It supports websites, APIs, SaaS products, AI systems, automation, and enterprise applications without prescribing one stack. The `backend/` and `frontend/` directories are an optional FastAPI and React reference app; they are not required in projects that reuse this guidance.

**Default loop:** understand the problem → define acceptance criteria → choose the simplest fitting design → build one complete slice → verify it → release safely → learn from operation.

## Quick start: adapt a new repository

1. Create/clone the target GitHub repository. Keep this toolkit separately available or copy only selected files.
2. Add the problem statement and run [`00-adapt-toolkit-to-project`](library/prompts/00-adapt-toolkit-to-project.md) or the [universal adaptation prompt](library/prompts/16-universal-project-adaptation.md).
3. Follow [project discovery](library/prompts/01-understand-problem.md), [requirements](library/prompts/02-requirements-and-mvp.md), [stack selection](library/prompts/11-stack-selection.md), and [architecture](library/prompts/12-architecture-generation.md).
4. Pick a relevant [project playbook](docs/playbooks/README.md), then select only the needed [skills](library/skills/README.md) and [agents](docs/agents/README.md).
5. Generate project-specific [`AGENTS.md`](library/templates/AGENTS.md) and/or [`CLAUDE.md`](library/templates/CLAUDE.md), architecture docs and implementation plan. Use the [readiness checklist](library/checklists/project-readiness.md).
6. Build the smallest useful end-to-end slice, test it, review security/UX, and prepare deployment and operations.

For an onboarding of existing code, inspect before copying or replacing anything. The project brief, data policy, and existing contracts take precedence over generic toolkit defaults.

## Lifecycle handbook

| Stage | Guide and reusable material |
|---|---|
| 1. Understand the problem | [Discovery skill](library/skills/01-discovery/SKILL.md), [problem prompt](library/prompts/01-understand-problem.md), [project brief](library/templates/PROJECT_BRIEF.md) |
| 2. Discover requirements | [Requirements skill](library/skills/02-requirements/SKILL.md), [MVP prompt](library/prompts/02-requirements-and-mvp.md), [kickoff checklist](library/checklists/project-kickoff.md) |
| 3. Choose a stack | [Stack selection prompt](library/prompts/11-stack-selection.md), [tools guide](docs/RECOMMENDED_TOOLS.md) |
| 4. Generate architecture | [Architecture skill](library/skills/03-architecture/SKILL.md), [architecture prompt](library/prompts/12-architecture-generation.md), [architecture template](library/templates/ARCHITECTURE.md), [ADR template](library/templates/ADR.md) |
| 5. Set up a repository | [Setup workflow](workflows/00-repository-setup.md), [README template](library/templates/README.project-template.md), [environment template](library/templates/ENV.example) |
| 6. Configure assistants | [Assistant setup](docs/ASSISTANT-SETUP.md), [rules](library/rules/), [rule generation prompt](library/prompts/13-project-rules-generation.md) |
| 7. Select agents and skills | [Agent contracts](docs/agents/README.md), [selection prompt](library/prompts/14-agent-skill-selection.md), [skills index](library/skills/README.md) |
| 8. Build frontend/backend | [Vertical slice skill](library/skills/05-vertical-slice/SKILL.md), [frontend standard](library/rules/frontend-no-ai-slop.md), [backend/API skill](library/skills/12-backend-api/SKILL.md) |
| 9. Integrate AI | [AI feature skill](library/skills/06-ai-feature-engineering/SKILL.md), [RAG](library/skills/27-rag-retrieval/SKILL.md), [agent systems](library/skills/26-agentic-systems/SKILL.md), [AI safety rules](library/rules/ai-systems-safety.md) |
| 10. Test and debug | [Testing strategy](library/skills/07-testing-strategy/SKILL.md), [debug prompt](library/prompts/10-debug-with-evidence.md), [test plan template](library/templates/TEST_PLAN.md) |
| 11. Review security and quality | [Security checklist](library/checklists/api-security-review.md), [frontend review](library/checklists/frontend-review.md), [QA release gate](library/skills/10-qa-release-gate/SKILL.md) |
| 12–14. Prepare, deploy, maintain | [Release workflow](workflows/08-release-and-deployment.md), [CI templates](.github/workflows-templates/README.md), [runbook](library/templates/DEPLOYMENT_RUNBOOK.md), [maintenance](workflows/09-maintenance.md) |

Detailed lifecycle guides are in [`workflows/`](workflows/). Project-type guidance covers [AI SaaS, automation, agents, RAG, full-stack SaaS, commerce, websites, dashboards, APIs, and voice AI](docs/playbooks/README.md).

## Skills, prompts, agents, and templates

- **Skills:** reusable playbooks in [`library/skills/`](library/skills/README.md); assistant-native skill folders are `.github/skills/` and `.claude/skills/`.
- **Prompts:** [`library/prompts/`](library/prompts/) covers discovery through deployment and project bootstrap; Copilot prompt-file examples live in `.github/prompts/`.
- **Agents:** [role contracts](docs/agents/README.md), Copilot definitions in `.github/agents/`, Claude Code definitions in `.claude/agents/`. Select by task and assign non-overlapping file ownership.
- **Templates:** [`library/templates/`](library/templates/) includes README, AGENTS, CLAUDE, brief, architecture, API, database, ADR, environment, PR, issues, test plan, runbook, incident, and handover.
- **Rules/checklists:** [`library/rules/`](library/rules/) and [`library/checklists/`](library/checklists/).

### Reuse in another repository

Keep this toolkit as a separate reference repo, or copy selected files into the target repo. Copy the shared agent role contracts alongside selected native agent entry points so their scope and workflows remain available. From the target repo in PowerShell:

```powershell
New-Item -ItemType Directory -Force .github\skills | Out-Null
Copy-Item -Recurse "C:\path\to\project-skeleton\library\skills\01-discovery" .github\skills\
Copy-Item "C:\path\to\project-skeleton\library\templates\AGENTS.md" .\AGENTS.md
```

For Claude Code, use `.claude/skills/` and `.claude/agents/`; see [assistant setup](docs/ASSISTANT-SETUP.md). Adapt copied content and do not install every optional skill or agent by default.

## Prompt examples for Copilot and Claude Code

**Copilot Chat:** “Read `AGENTS.md` and relevant files first. Use the requirements and frontend skills. Implement the acceptance criteria for [feature] in the existing design system. Preserve API contracts, cover loading/empty/error states, add focused tests, and report the exact checks run. Keep edits limited to [scope].”

**Claude Code:** “Inspect repository instructions, scripts, and current implementation before editing. For [outcome], identify assumptions and a short plan, then implement one complete vertical slice. Do not add dependencies without need. Verify [commands], review the diff for unrelated changes, and report failures or unverified behavior.”

Provide bounded tasks with outcome, context, allowed files, interfaces, constraints, acceptance criteria, verification and handoff. Treat agent summaries as claims to verify.

## Commands and tools

See the [commands handbook](docs/ENGINEERING_COMMANDS.md) for Git/GitHub, Python, Node, Docker, migrations, tests, debugging and deployment, including PowerShell and Linux/macOS examples. See [recommended tools](docs/RECOMMENDED_TOOLS.md) for alternatives. Prices and capabilities change; check official current sources. These are options, not requirements.

For the optional reference app, inspect scripts first. `make backend`, `make frontend`, and `make test` are convenience targets. Docker Compose runs from the repository root with `docker compose up --build`; see [architecture](docs/ARCHITECTURE.md) for service details.

## Definition of done

- [ ] User problem, acceptance criteria, assumptions and non-goals are clear.
- [ ] The smallest useful complete flow works with appropriate success and failure states.
- [ ] Authorization/input validation use trusted server boundaries; secrets and private data are protected.
- [ ] Relevant tests/checks ran and exact outcomes and skipped checks are reported.
- [ ] UI changes were reviewed for keyboard access, focus, responsive behavior and realistic content.
- [ ] Diff contains intended changes; docs, environment examples and migrations match implementation.
- [ ] Deployment, smoke checks, monitoring, recovery and rollback are proportionate and understood.
- [ ] No test, security or deployment result is claimed without evidence.

## Reference app boundary

The sample React + TypeScript + Vite frontend and FastAPI backend demonstrate one possible vertical slice. They are optional learning material and do not define a required stack or architecture.
