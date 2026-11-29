# Using the toolkit with coding assistants

## GitHub Copilot in VS Code
- Repository-wide instructions: `.github/copilot-instructions.md`
- Specialist agents: `.github/agents/*.agent.md`
- Prompt files: `.github/prompts/*.prompt.md`
- Skills: `.github/skills/<skill-name>/SKILL.md`
- Path-specific instructions: `.github/instructions/`

Open Copilot Chat and choose the relevant agent/prompt if your VS Code version exposes them. Otherwise open the Markdown file and ask Copilot to follow it.

## Claude Code
- Shared project guidance: `CLAUDE.md` and `AGENTS.md`
- Specialist agent definitions: `.claude/agents/`
- Skills: `.claude/skills/<skill-name>/SKILL.md`

Copy relevant files into the new project and adapt paths/commands. Claude Code feature support can vary by version; check the installed version's documentation when a file is not discovered automatically.

## Other assistants
Use `AGENTS.md` and the portable `library/` Markdown as the source of truth. Paste or copy the relevant skill into the assistant's supported instruction/skill mechanism. Do not assume every assistant understands the same folder convention or frontmatter.

## Bootstrap prompt
Start with `library/prompts/00-adapt-toolkit-to-project.md`. It tells the assistant to inspect the new project, select relevant rules/skills and merge instructions without blindly overwriting existing guidance.
