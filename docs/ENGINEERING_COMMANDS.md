# Engineering commands handbook

Use only commands supported by the project. Inspect README, lockfiles and package scripts first. Examples use placeholders; review potentially destructive effects before running. PowerShell commands are included where syntax differs.

## Git and GitHub CLI

| Task | Command |
|---|---|
| Inspect state/diff | `git status --short --branch`; `git diff`; `git diff --staged` |
| Stage selected files | PowerShell/Linux/macOS: `git add path/to/file` (prefer explicit paths over `git add .`) |
| Commit/push | `git commit -m "feat: describe change"`; `git push -u origin <branch>` |
| Recent history | `git log --oneline --graph --decorate -10` |
| Inspect GitHub auth/repo | `gh auth status`; `gh repo view` |
| Create PR | `gh pr create --fill` (review title/body/base before submitting) |

Avoid force-push unless the task explicitly requires it and collaborators are informed. Do not commit `.env`, credentials, local databases, or generated build output.

## Python

```powershell
# Windows PowerShell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest -q
```

```bash
# Linux/macOS
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest -q
```

Use `python -m pip install -e ".[dev]"` only when project metadata defines that extra. Run configured tools, for example `ruff check .`, `ruff format --check .`, or `mypy .`; do not assume they are installed/configured.

## Node.js

```powershell
# PowerShell and Linux/macOS (commands equivalent)
node --version
npm ci                 # reproducible install from lockfile
npm run                # list project scripts
npm run dev
npm test -- --run
npm run build
```

Use the repository's package manager and lockfile (pnpm/yarn/bun where present). `npm audit` reports advisories; review affected paths and upgrade strategy before applying changes.

## Docker / Compose

```text
docker --version
docker compose version
docker compose up --build
docker compose ps
docker compose logs -f <service>
docker compose exec <service> sh
docker compose down
```

`docker compose down -v` removes named volumes and can delete local database data. On Windows, confirm Docker Desktop is running. Start commands from the directory containing the compose file.

## Database migrations

First identify the migration tool from dependencies and existing migration files. Examples only:

```text
alembic upgrade head       # apply Alembic migrations
alembic downgrade -1      # destructive/data-loss risk; inspect migration first
alembic revision --autogenerate -m "describe change"
```

Review generated SQL and test against disposable data before production. Take/verify a backup and plan rollback or forward fix; some schema/data changes are not safely reversible.

## Tests, lint, and debugging

```text
python -m pytest -q
npm test -- --run
npm run lint
npm run build
docker compose logs --tail=100 <service>
```

Only run scripts listed in the project. PowerShell port lookup: `Get-NetTCPConnection -LocalPort 8000`; Linux/macOS: `lsof -i :8000`. To locate a process on Windows, use `Get-Process -Id <PID>`. Avoid printing environment values; inspect variable names/configuration instead.

## Environment variables

PowerShell current process: `$env:NAME = "value"`; clear with `Remove-Item Env:NAME`. Linux/macOS: `export NAME=value`; clear with `unset NAME`. Prefer local untracked `.env` files or managed secret injection. Never put secrets in shell history, screenshots, logs, source, or prompts.

## Deployment examples

Commands depend on project and authenticated CLI. Verify current official docs and target before execution.

```text
gcloud run deploy <service> --image <image-digest> --region <region>
vercel deploy
vercel deploy --prod
docker compose pull && docker compose up -d
```

The last command can replace running services; use a reviewed runbook, health checks and rollback. Do not assume credentials or production authorization exist.
