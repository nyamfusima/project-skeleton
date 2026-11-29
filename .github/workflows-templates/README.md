# Optional GitHub Actions templates

These are examples to copy into a project's `.github/workflows/` after adapting paths, runtimes, lockfiles, scripts, permissions, and branch policy. They are intentionally outside the active `.github/workflows/` directory so this toolkit's optional reference app does not inherit every pipeline. Pin actions to reviewed versions or immutable commit SHAs according to your supply-chain policy. Use minimum `permissions`, protect environments, and never store credentials in workflow files.

| Template | Use when |
|---|---|
| [python-ci.yml](python-ci.yml) | Python project with requirements and pytest; includes Ruff linting. Pin tools according to project policy. |
| [node-ci.yml](node-ci.yml) | Node project with lockfile and lint/type/test/build scripts; configure those scripts before enabling. |
| [frontend-build.yml](frontend-build.yml) | Frontend production build and browser tests. |
| [security-checks.yml](security-checks.yml) | Dependency review plus language-specific audit; review findings rather than auto-failing blindly. |
| [docker-build.yml](docker-build.yml) | Build/validate an image in CI; publishing requires registry and release policy. |
| [pull-request-quality.yml](pull-request-quality.yml) | Small coordinator workflow or replace with separate checks. |

Optional examples: [deployment.md](deployment.md) for Cloud Run, Vercel, and Docker VPS prerequisites and safe setup.
