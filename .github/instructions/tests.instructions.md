---
applyTo: "**/*test*.py, **/*.test.ts, **/*.test.tsx"
---
- Test observable behavior, not private implementation details.
- Include normal, invalid-input and expected-failure cases.
- Keep tests deterministic; mock external services.
- Do not require live model credentials for unit tests.
- Never claim tests passed unless they were run.
