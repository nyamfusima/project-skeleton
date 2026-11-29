# AI agent application

- **Typical architecture:** user-facing API, orchestrator/state machine, narrow tool adapters, policy/authorization layer, persistence for approved state, evaluation and trace pipeline.
- **Skills:** agentic systems, tool calling, prompt/context, AI security, evaluation, API design, auth, background jobs as needed.
- **Agents:** Product Manager, Architect, AI Engineer, Backend, API Security Reviewer, QA, Bug Hunter, AI Evaluator.
- **Security:** enforce permissions in tools; limit steps, time, cost, and data; treat all tool/retrieval output as hostile; confirm irreversible actions; audit action provenance.
- **Testing:** tool contract/denial tests, injection cases, loop/timeout handling, state recovery, task success and escalation metrics.
- **Infrastructure:** explicit kill switch, bounded concurrency, trace retention controls, rate limits and human escalation channel.
- **Failure points:** broad tools, infinite loops, trusting agent summaries, hidden side effects, confusing confidence with correctness.
