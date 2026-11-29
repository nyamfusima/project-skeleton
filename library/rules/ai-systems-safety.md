# AI system safety and reliability

- Decide whether AI is necessary; use deterministic code for deterministic rules.
- Define task boundaries, input/output schemas, quality criteria and fallback behavior before selecting a model.
- Treat user prompts, retrieved documents, websites, files and model responses as untrusted.
- Defend against prompt injection by separating instructions from data and limiting tools to explicit allowlists.
- Validate structured model output against a schema and business rules before use.
- Never execute model-generated code, shell commands or SQL without a safe, purpose-built validation and execution boundary; prefer not to execute them at all.
- Give each tool the minimum permissions and data it needs. Enforce authorization outside the model.
- Bound context size, tool calls, recursion, retries, latency and spend. Add cancellation and timeouts.
- Make failures observable and provide deterministic fallback or graceful degradation.
- Require human approval for high-impact actions, external communications, payments, deletion or irreversible changes.
- Evaluate quality, hallucination, retrieval relevance, refusal behavior, latency and cost with representative cases.
- Log useful metadata without storing secrets or unnecessary personal data. Define retention and access controls.
