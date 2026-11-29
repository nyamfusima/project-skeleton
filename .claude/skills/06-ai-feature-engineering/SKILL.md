---
name: 06-ai-feature-engineering
description: "Design reliable LLM, agent, retrieval and tool-using features."
---

# AI feature engineering

## Procedure
1. Establish why AI is needed and define a deterministic baseline.
2. Define task boundaries, inputs, output schema, evaluation criteria and fallback behavior.
3. Select model/provider based on quality, latency, cost, privacy, region and operational constraints.
4. Design prompts with clear instruction/data separation. Treat retrieved content as untrusted.
5. Validate output schemas and business rules before downstream use.
6. Constrain tools with explicit allowlists, server-side authorization and least privilege.
7. Bound tokens, context, tool calls, retries, recursion, timeout and spend.
8. Add representative evaluations, adversarial cases, tracing and cost/latency measurement.
9. Add human approval for consequential or irreversible actions.

## Output
AI design note, schemas, prompt version, tool permissions, eval dataset, fallback, safety risks, latency/cost budget and tests.
