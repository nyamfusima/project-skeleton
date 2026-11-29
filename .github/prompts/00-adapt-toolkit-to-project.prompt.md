# Adapt Project Skeleton to this project

You are onboarding this repository using my personal engineering toolkit. First inspect this project's README, file tree, stack, package scripts, deployment config and existing agent instructions. Do not overwrite existing project rules blindly.

Use the source guidance in `library/rules/`, `library/skills/`, `library/prompts/` and `workflows/` from my Project Skeleton repository (or the files I copied here).

Tasks:
1. Summarise what this project does, its users, current stack and maturity.
2. Identify which core rules apply and merge them into the correct assistant instruction files for this repo (AGENTS.md, CLAUDE.md, .github/copilot-instructions.md or equivalents). Preserve existing project-specific instructions.
3. Recommend only relevant reusable skills and specialist agents. Do not install every skill by default.
4. Create a concise project-specific workflow: discovery, architecture, implementation, testing, security, QA and deployment.
5. Identify missing setup: .gitignore, env example, formatter/linter/type checks, tests, CI, docs and deployment configuration.
6. Keep the current architecture unless there is a clear requirement to change it. Do not modify application code in this onboarding task unless explicitly asked.
7. Report files created/changed, why each was selected, assumptions and next steps.

The project brief and security constraints take priority over generic toolkit defaults.
