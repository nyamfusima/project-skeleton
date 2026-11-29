# 00 — Repository setup

## Before coding
- Create a repository with a useful name and initialise Git.
- Add a project README, `.gitignore`, environment example and license if needed.
- Choose a package manager and lock dependencies.
- Add formatter, linter, type checker and test runner appropriate to the chosen stack.
- Add a minimal CI workflow early so local and remote checks agree.
- Add project-specific `AGENTS.md`/`CLAUDE.md`/Copilot instructions by adapting `library/rules/`.
- Copy only relevant skills from `library/skills/` and prompts from `library/prompts/`.

## Typical Git commands
```bash
git init
git add .
git commit -m "chore: initialise project"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

## First assistant task
Ask the assistant to inspect the repo, identify the stack and scripts, explain what is present, identify missing setup pieces, and propose a minimal project-specific working agreement. Do not let it generate the entire application yet.
