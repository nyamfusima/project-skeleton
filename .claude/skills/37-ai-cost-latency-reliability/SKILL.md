---
name: 37-ai-cost-latency-reliability
description: Keep model-backed features within measured quality, latency, availability, and spend budgets.
---

# AI cost, latency, and reliability

## Use when
An AI feature has a response-time or spend target, provider instability, scaling risk, or reliability regression.

## Inputs
Task quality floor, traffic pattern, baseline traces, provider/model choices, data constraints, budget and fallback expectations.

## Workflow
1. Measure per-stage latency, tokens, request volume, retries, failures, and quality on representative usage.
2. Set hard limits for input/output size, concurrency, timeouts, retries, and per-user/tenant spend.
3. Optimize the dominant cost/latency stage: prompt/context reduction, retrieval, batching, caching, smaller suitable model, streaming, or async processing.
4. Compare candidate changes against quality and safety evaluations; do not trade away critical correctness silently.
5. Define provider outage/overload behavior, circuit/fallback, queue bounds, and user-visible partial/degraded states.
6. Add budgets/alerts, sampling, model/version tracking, and safe feature disable/rollback.
7. Re-measure under realistic load and document limits and cost assumptions.

## Deliverables and checks
Baseline and budget, optimization evidence, quality comparison, failure plan, and monitored thresholds. Check tail latency, retries multiplying spend, tenant fairness, privacy, and cache authorization.

## Common mistakes
Choosing cheapest model without quality tests; unbounded retries; caching private outputs across users; reporting estimated cost as invoice truth; hiding degraded service.
