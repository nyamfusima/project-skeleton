# GitHub Copilot Instructions

Read `/AGENTS.md` for the engineering working agreement. Before implementing a task, inspect the relevant project files, scripts and conventions. For broad tasks, propose a short plan and acceptance criteria first.

Use the reusable material in `/library/skills/`, `/library/prompts/` and `/workflows/` when relevant. Do not apply every skill to every project; select based on the actual requirements and stack.

Priorities:
- Understand the user/problem before choosing architecture or tools.
- Prefer a small end-to-end vertical slice over broad unfinished scaffolding.
- Preserve existing conventions and contracts; avoid unrelated edits and unnecessary dependencies.
- Validate inputs, enforce authorization server-side, protect secrets and treat AI/retrieved/tool output as untrusted.
- Build intentional, accessible, responsive interfaces; avoid generic AI-generated visual patterns.
- Add tests for changed behavior and edge cases. Run checks and report exact results honestly.
- Use bounded, clearly scoped agent tasks. Do not let agents edit overlapping files without coordination.
