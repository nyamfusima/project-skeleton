# Claude Code project guidance

Read `AGENTS.md` for the shared engineering working agreement and `README.md` for the project workflow. Select only relevant guidance from `library/rules/`, `library/skills/`, `library/prompts/` and `workflows/` based on the current task.

Before broad changes, inspect the repository, state assumptions and propose a plan. Keep tasks bounded, preserve contracts and avoid unrelated edits. Build a thin vertical slice, add tests, run checks and report exact results. Review all generated diffs.

Frontend work must follow the existing design system and avoid generic AI-looking UI. API work must validate input and enforce authorization server-side. AI features must treat retrieved/model/tool output as untrusted, validate outputs, constrain tools and bound cost/latency. Never expose secrets or claim checks/deployments that were not performed.
