# 04 — Working efficiently with AI assistants

## Before asking
Provide the brief, relevant files, stack, constraints, acceptance criteria and definition of done.

## Good task pattern
"Inspect [area]. Implement [specific outcome]. You may change [files]. Preserve [contracts/conventions]. Do not change [constraints]. Add tests for [cases]. Run [commands]. Return files changed, decisions, exact test results and remaining gaps."

## Safe delegation
- Architect: plan and contracts first.
- Frontend/backend: parallel only after contracts are stable; separate file ownership.
- AI engineer: model/tool design, schema, eval and fallback.
- Security reviewer: independent review of trust boundaries.
- Bug Hunter: reproduce and report; do not silently rewrite.
- QA: verify acceptance criteria and release gate.

Review agent output and diffs. A specialist agent is a perspective, not proof of correctness.
