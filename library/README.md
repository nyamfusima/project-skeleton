# Reusable library

`library/` is the canonical source for reusable guidance. The `.github/skills/` and `.claude/skills/` folders mirror the canonical skill files for assistants that discover skills from their native locations. When improving a skill, update the canonical `library/skills/<name>/SKILL.md` first and synchronize both assistant-specific copies. See the [skill index](skills/README.md).

- `rules/`: broad standards to adapt into project-level instruction files.
- `skills/`: focused playbooks; select only what the project needs.
- `prompts/`: reusable prompts; replace bracketed inputs with project context.
- `checklists/`: human/agent review gates.
- `templates/`: starting documents; tailor them rather than leaving placeholders.
- See `../docs/agents/README.md` for assistant-neutral agent role contracts and native `.github/agents/` / `.claude/agents/` entry points.
