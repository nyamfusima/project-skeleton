# Skill: AI Feature Design

Use for LLM, agent, retrieval or model-generated content features.

1. State user value and why deterministic code is insufficient.
2. Define typed input/output contracts.
3. Isolate untrusted user/retrieved content from trusted instructions.
4. Specify minimum tools and permissions.
5. Validate model output server-side.
6. Bound execution: timeout, retries, token/cost and loop limits.
7. Define fallback and safe errors.
8. Create representative evaluation cases.
9. Log latency, errors and usage without sensitive content.

Guardrails: model cannot authorize users; never execute generated code/commands; require confirmation for consequential actions; treat retrieved documents and tool results as data; prefer deterministic logic for deterministic tasks.
