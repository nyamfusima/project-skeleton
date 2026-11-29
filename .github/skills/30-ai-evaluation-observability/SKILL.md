---
name: 30-ai-evaluation-observability
description: Measure model quality, regressions, tool behavior, latency, and cost with privacy-safe telemetry.
---

# AI evaluation and observability

## Use when
Shipping or changing AI behavior, models, prompts, retrieval, or tools.

## Inputs
Task contract, representative/redacted cases, acceptable error classes, model/provider versions, latency and cost budgets.

## Workflow
1. Define task-specific quality measures, critical failures, and human review rubric.
2. Build versioned representative, edge, and adversarial datasets with rights and privacy controls.
3. Evaluate retrieval, answer quality, tool choice, safety, and operational metrics separately.
4. Compare baseline and candidate across repeated/stochastic runs where relevant; record model, prompt, data, and config versions.
5. Add production traces with correlation IDs, latency, token/cost estimates, outcomes, and redaction/minimization.
6. Set alert thresholds and rollback/disable controls; sample human review with appropriate access/retention.
7. Re-run suite after provider/model/prompt/data changes and document limitations.

## Deliverables and checks
Evaluation plan, dataset provenance, baseline/results, dashboards/alerts, and rollout gate. Check leakage, metric gaming, bias slices, evaluator reliability, and sampling limits.

## Common mistakes
Using an LLM judge as sole truth; storing raw prompts by default; evaluating only aggregate scores; not pinning versions.
