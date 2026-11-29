---
name: 35-docker-local-development
description: Create reproducible local development containers and compose services proportionate to project needs.
---

# Docker and local development

## Use when
Contributors need reproducible runtimes/services or production uses containers. For a small static project, Docker may add no value.

## Inputs
Runtime and package lockfiles, required services, local OS constraints, network/port needs, persistence, and production parity goals.

## Workflow
1. Inspect existing Dockerfiles, compose config, ignore files, scripts, and expected local workflow.
2. Define the few services and health/dependency conditions needed; avoid mirroring a complex production topology locally without reason.
3. Use deterministic base versions and lockfiles; multi-stage builds where useful; run application as non-root.
4. Keep secrets outside image/build args; mount local config safely; avoid binding services publicly unless required.
5. Add health checks, persistent volumes only where needed, bounded resources, and clear reset steps.
6. Build and start the stack, inspect logs/health, test key flow, stop safely, and document destructive volume cleanup.

## Deliverables and checks
Focused Docker/Compose configuration, verified setup commands, ports and data reset instructions. Check image contents, permissions, secret exposure, reproducibility, and Windows/Linux usability.

## Common mistakes
Using floating tags; root containers; copying `.env` into images; confusing ephemeral and persistent data; suggesting `down -v` without warning of deletion.
