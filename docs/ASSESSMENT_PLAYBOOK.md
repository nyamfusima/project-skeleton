# Assessment Day Playbook — 10:00 to 14:00

The actual brief takes priority. Timeboxes are guidance, not rigid rules.

## 10:00–10:20 — Discover
Listen, write down the problem, target user, expected outcome and constraints. Ask which services, credentials and deployment environment are available. Identify must-haves. Do not code before understanding the task.

## 10:20–10:40 — Plan and bootstrap
Inspect the repo/environment. Use the `understand-brief` prompt. Agree acceptance criteria, smallest architecture, API contract and one vertical slice. Start backend/frontend early.

## 10:40–12:00 — Build the working slice
Build one complete user journey. Give Copilot narrow tasks with context, file scope, contracts and constraints. Review diffs. Run the app after meaningful changes. Commit a working milestone.

## 12:00–12:45 — Add AI
Use an LLM only where it adds value. Define structured inputs/outputs, validate server-side, add timeouts, bounded retries and fallbacks. Test invalid output and provider failure. Avoid elaborate multi-agent orchestration unless required.

## 12:45–13:30 — Verify
Test happy path and important failure paths. Run backend tests and frontend build. Check logs, secrets, CORS and validation. Ask the security/QA reviewer to inspect the diff. Fix high-impact issues first.

## 13:30–14:00 — Demo
Explain problem, user journey, architecture, where AI is used and why, validation/fallback, tests actually run, limitations and next steps.

## Give Copilot bounded tasks
A good request includes context, scope/files, API contract, constraints and verification commands. Avoid "build the whole app". Prefer "implement this endpoint using this schema; test valid and invalid input; do not change unrelated files."

## Useful phrases
- "I want to agree the API contract before splitting frontend and backend work."
- "I'm using AI to accelerate implementation, but I'll review and test generated changes."
- "Model output is untrusted, so I'm validating it before business logic uses it."
- "I'll get one end-to-end path working before adding more agents."
- "This behavior is verified by the test I just ran; this other part remains untested."

## Final checklist
- [ ] App starts reliably.
- [ ] Main user journey works.
- [ ] Errors are safe and visible.
- [ ] AI output is validated.
- [ ] No secrets committed.
- [ ] Tests/build actually run.
- [ ] Git diff reviewed.
- [ ] Demo and limitations are clear.
