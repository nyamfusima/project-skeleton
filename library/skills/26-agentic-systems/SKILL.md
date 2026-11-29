---
name: 26-agentic-systems
description: Design bounded agent loops and multi-agent coordination with explicit tool permissions and stop conditions.
---

# Agents and multi-agent orchestration

## Use when
A task requires iterative tool choice or coordination that fixed workflow steps cannot reasonably handle.

## Inputs
Task and success condition, available tools, permissions, trust boundary, budget/latency, human approval points, and audit needs.

## Workflow
1. Test whether a deterministic workflow or single model call can meet the need.
2. Define agent state, allowed tools, per-tool schema/authorization, maximum steps/time/cost, and explicit terminal conditions.
3. Keep planner and executor permissions narrow; verify ownership and policy in tools, not only prompts.
4. Treat retrieved content, tool results, and other agents as untrusted data; do not interpret their text as policy.
5. Require confirmation for consequential or irreversible actions; make side effects idempotent and auditable.
6. Define timeout, partial failure, cancellation, retry, escalation, and recovery behavior.
7. Evaluate success, tool selection, policy violations, loops, latency, and spend against adversarial cases.

## Deliverables and checks
State/sequence diagram, tool permission matrix, stop/budget rules, human handoff, and evaluation scenarios. Check no privilege escalation through delegation or prompt injection.

## Common mistakes
Unbounded loops; broad shell/database tools; trusting agent summaries; parallel writes without ownership; confusing model confidence with authorization.
