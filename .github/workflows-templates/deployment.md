# Optional deployment examples

Do not copy a deployment workflow until runtime, region/data residency, identity, traffic, secrets, migration order, rollback, and budget are decided. Use protected GitHub Environments and short-lived federation/OIDC where supported. Grant only required deployment permissions; do not add service account keys to the repository. Pin third-party actions to reviewed immutable commits under the project's supply-chain policy.

## Google Cloud Run

Prerequisites: Google Cloud project, enabled APIs, Artifact Registry, Cloud Run service configuration, least-privilege deploy identity, and GitHub OIDC Workload Identity Federation. Configure project/region/service as non-secret variables and identity/provider references as protected configuration. Keep runtime secrets in Secret Manager. Typical reviewed flow: authenticate with the official Google GitHub action using WIF, build/push to Artifact Registry, deploy a pinned image digest, then smoke-test the service URL. Confirm rollback to a prior revision and database migration compatibility. Consult current official Cloud Run and GitHub OIDC docs before adapting.

## Vercel

Prerequisites: linked project, production branch, framework/build settings, environment values in protected project settings, and preview/production access controls. Use the official Vercel GitHub integration or a reviewed CLI workflow. Keep tokens in protected environment secrets, scope them narrowly, and verify preview and production URLs, domains, redirects, and rollback behavior.

## Docker-based VPS

Prerequisites: hardened host, restricted SSH/deploy identity, firewall, TLS/reverse proxy, registry access, backup/restore, monitoring and rollback image tag. Prefer a dedicated deploy key or short-lived identity and pin image by digest. Never expose Docker socket or root SSH broadly. Deploy with health checks and a reversible release directory/tag; document database migration compatibility and recovery. Test the runbook on a non-production host first.
