# 08 — Release and deployment

## Select a platform
Choose based on actual runtime, region/data residency, network access, traffic, background jobs, storage, compliance, budget and team operations. Examples include Vercel/Netlify/Cloudflare Pages for frontend hosting; Cloud Run, Azure Container Apps, AWS App Runner/ECS, Render or Fly.io for containerised services. Kubernetes is an option when complexity and team capability justify it, not a default.

## Prepare
- Separate local, staging and production environments.
- Configure secrets in protected environment settings or a secret manager.
- Lock dependencies and build reproducibly.
- Review container image, non-root execution, exposed ports and health checks where Docker is used.
- Review database migrations, indexes, backups and rollback/forward-fix plan.
- Configure auth callbacks, CORS, domains, TLS, webhooks and external integration URLs.
- Configure structured logs, error reporting, metrics and alerts appropriate to the service.

## Release
1. CI must pass required checks.
2. Deploy to preview/staging.
3. Run smoke tests for login, core user journey, API health and critical integrations.
4. Check logs and metrics for errors.
5. Promote to production using a controlled rollout.
6. Verify the actual production URL and core workflows.
7. Monitor after release and keep rollback instructions accessible.

## Report honestly
State the deployment target, environment, deployed commit/version, URL if public, smoke tests performed, known gaps and rollback plan. A successful CLI exit code alone is not proof of a healthy release.
