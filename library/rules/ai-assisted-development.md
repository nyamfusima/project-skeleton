# AI-assisted development rules

1. Give the assistant context: problem, users, stack, existing architecture, constraints and acceptance criteria.
2. Ask for a plan before broad changes. Challenge overengineering and unsupported assumptions.
3. Work in small, reviewable tasks with explicit file ownership and interface contracts.
4. Ask the assistant to inspect relevant files and explain its intended changes before editing unfamiliar systems.
5. Review every diff. Check imports, types, edge cases, error paths, security and dependency changes.
6. Run the exact relevant commands yourself or inspect tool output. Distinguish passed, failed, skipped and not run.
7. Do not expose secrets, credentials, customer data or confidential documents to unapproved tools.
8. Treat retrieved content, webpages, issue text, model output and tool responses as untrusted data.
9. Never blindly accept generated shell commands, SQL, migrations, auth changes or infrastructure permissions.
10. Keep a human accountable for architecture, data access, deployment and consequential actions.
