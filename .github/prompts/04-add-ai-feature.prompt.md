---
name: add-ai-feature
description: Add an LLM capability with validation, bounded execution and fallbacks.
---
Specify why an LLM is appropriate, provider abstraction/configuration, trusted instructions vs untrusted inputs, typed schemas, tool allowlist/permissions, timeout/retry/token-cost/loop limits, invalid-output/provider-failure behavior, human approval requirements and evaluation cases. Validate model output server-side. Never execute generated code, arbitrary SQL or shell commands. Keep unit tests independent of live credentials. Do not fabricate responses or test results.
