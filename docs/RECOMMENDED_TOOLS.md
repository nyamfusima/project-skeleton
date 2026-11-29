# Recommended tools

Recommendations are optional. Confirm current official capabilities, licensing, security posture, support and pricing before adopting; product plans change. Prefer tools already in the repository and team's workflow.

## Development

- **VS Code:** editor with language extensions/debugger; alternatives include JetBrains IDEs or Vim/Neovim. Unneeded for a repo-specific command task.
- **GitHub Copilot / Claude Code:** coding assistants; use only with approved data handling and repository rules. Review generated changes and tool permissions.
- **GitHub:** hosting, code review and Actions; alternatives include GitLab/Bitbucket. Not required for local-only work.
- **Docker:** reproducible containers/local services; alternatives include Podman or native runtimes. Avoid for simple static projects when it adds friction.

## Frontend

- **shadcn/ui / Radix:** editable React components/primitives; alternatives include framework-native or other accessible libraries.
- **21st.dev / Magic UI:** component discovery/presentation patterns. Inspect source, license, accessibility, package requirements and maintenance before adoption; often unnecessary for small custom interfaces.
- **Lucide:** consistent icon set; use an existing design-system icon library when present.
- **Tailwind CSS:** utility styling; use project conventions or CSS modules instead if that better fits.
- **Playwright:** browser automation across engines; alternatives include WebdriverIO/Cypress. Add when browser-level journeys matter, not for every component.

## Backend and data

- **FastAPI:** Python API framework; alternatives include Django, Flask, ASP.NET, Spring, Go frameworks, or platform-native handlers.
- **PostgreSQL:** relational database with broad capabilities; choose based on data/ops needs.
- **Supabase:** managed Postgres plus associated services; compare identity, hosting, region, access policy and plan limits with alternatives.
- **Redis:** cache/queue primitives; add only for a measured use case and explicit persistence/failure policy.
- **Postman / Bruno:** API exploration and collections; Bruno supports file-oriented workflows. Use curl/httpie or contract tests for small APIs.

## AI engineering

- **OpenAI / Anthropic / Google Gemini:** model providers. Compare current model quality, API support, region, retention, reliability, latency, and pricing against the task; avoid provider lock-in only when portability is a real need.
- **Langfuse:** LLM tracing/evaluation option; alternatives include provider telemetry or other observability systems. Review data retention and hosting model.
- **RAGAS:** RAG evaluation framework; use task-specific labeled evaluation too, and validate evaluator limits.
- **Pydantic:** Python data validation; use the project's existing schema/validation approach where appropriate.

## Infrastructure and operations

- **Google Cloud Run:** managed container execution; compare with other managed container/app services and workload constraints.
- **Vercel:** frontend-oriented build/hosting workflows; alternatives include static hosts and cloud platforms.
- **GitHub Actions:** CI/CD in GitHub; alternatives include native CI from hosting provider or other CI systems.
- **Sentry:** error/performance monitoring; alternatives include platform telemetry and open-source services. Configure PII scrubbing and retention.

Before selecting any paid or hosted tool, check official pricing, limits, terms and current feature availability. Do not include credentials or customer content in evaluation without authorization.
