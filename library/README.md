# Reusable library

`library/` is the canonical source for reusable guidance. The `.github/skills/` and `.claude/skills/` folders mirror these skill files for assistants that discover skills from their native locations. When improving a skill, update the canonical `library/skills/<name>/SKILL.md` first and copy it to the assistant-specific folder(s).

- `rules/`: broad standards to adapt into project-level instruction files.
- `skills/`: focused playbooks; select only what the project needs.
- `prompts/`: reusable prompts; replace bracketed inputs with project context.
- `checklists/`: human/agent review gates.
- `templates/`: starting documents; tailor them rather than leaving placeholders.
