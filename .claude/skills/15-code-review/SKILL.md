---
name: 15-code-review
description: "Review changes for correctness, maintainability and risk."
---

# Code review

## Review order
1. Does the change satisfy the stated requirement and acceptance criteria?
2. Is the design consistent with project architecture and contracts?
3. Are correctness, edge cases, concurrency and failure behavior handled?
4. Are auth, authorization, validation, injection, secrets and privacy handled?
5. Are types, tests, accessibility, performance and maintainability adequate?
6. Are dependencies, migrations, config and documentation appropriate?
7. Are there unrelated changes, dead code, debug statements or misleading claims?

Report only actionable findings, ordered by severity. Include file/line, impact, reproduction or reasoning, and suggested fix. If no findings, state review scope and limitations; do not say "bug-free".
