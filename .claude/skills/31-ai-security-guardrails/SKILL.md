---
name: 31-ai-security-guardrails
description: Threat-model AI data and tool flows, including prompt injection, unsafe output, and abuse controls.
---

# AI security and guardrails

## Use when
Models process external/user content, access tools/data, or influence consequential decisions.

## Inputs
Data-flow diagram, tools and permissions, corpus sources, user roles, sensitive data, impact of errors, and abuse scenarios.

## Workflow
1. Identify assets, trust boundaries, actors, data flows, and impact if model behavior is manipulated.
2. Treat user/retrieved/tool content as untrusted; delimit it, but enforce policy in code and permissions.
3. Apply least-privilege tools, server-side authorization, output validation, quotas, timeouts, and bounded actions.
4. Prevent unauthorized context inclusion and cross-tenant retrieval; minimize and redact data.
5. Use confirmation/review for consequential actions; provide safe refusal and recovery paths.
6. Test direct/indirect prompt injection, exfiltration, tool abuse, malformed output, denial of service, and overreliance.
7. Log security events with minimized data; document escalation, kill switch, and incident response.

## Deliverables and checks
Threat model, control mapping, abuse tests, residual risk, and response plan. Verify controls at enforcement boundaries, not prompt text alone.

## Common mistakes
Calling a system prompt a security control; giving an agent broad credentials; treating filters as complete protection; logging sensitive prompts.
