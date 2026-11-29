---
name: 14-deployment-devops
description: "Prepare a repeatable, secure release process."
---

# Deployment and DevOps

## Procedure
1. Confirm runtime, region, traffic, data residency, budget, background jobs and network needs.
2. Select the simplest platform that supports these requirements; do not default to Kubernetes.
3. Containerize only when useful; use small trusted base images and non-root runtime where feasible.
4. Separate dev/staging/prod configuration and secrets.
5. Add CI for lint, type checks, tests, build and security/dependency checks appropriate to the project.
6. Plan migrations, health/readiness checks, logs, metrics, alerts and backups.
7. Deploy staging, smoke-test critical flows, then promote to production.
8. Verify actual deployed behavior and prepare rollback/forward-fix.

## Output
Deployment diagram, environment matrix, CI/CD plan, runbook, smoke tests and rollback steps.
