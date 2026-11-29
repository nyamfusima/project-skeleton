---
name: 25-ai-feature-architecture
description: Decide where probabilistic AI belongs and design provider boundaries, fallbacks, and controls.
---

# AI feature architecture and provider integration

## Use when
Adding model inference, embeddings, speech, vision, or provider switching to a product.

## Inputs
User outcome, deterministic baseline, data classes, provider docs, quality/latency/cost targets, region, and failure tolerance.

## Workflow
1. Verify AI is needed; compare a deterministic or human-assisted baseline.
2. Draw data flow and trust boundaries; classify data and confirm provider retention/region requirements from current terms/docs.
3. Define a provider-neutral domain contract only where it enables real testing or portability; avoid premature abstraction.
4. Set model/task, prompt/schema versions, timeout, token/output limits, retry budget, fallback, and human escalation.
5. Validate model output before it affects state or users; isolate provider errors from domain behavior.
6. Keep keys server-side; redact prompts/responses and define retention/access controls.
7. Add representative evaluation cases and production telemetry with privacy-safe correlation.

## Deliverables and checks
Data-flow diagram, provider/model decision and tradeoffs, behavior contract, failure plan, and evaluation baseline. Check data permissions, spend ceilings, safe fallback, and portability claims.

## Common mistakes
Calling a model for deterministic work; sending excess user data; hiding provider uncertainty; unlimited retries; assuming provider output is valid.
