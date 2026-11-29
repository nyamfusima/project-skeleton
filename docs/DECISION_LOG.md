# Decision log

For each decision record: date, context, decision, alternatives, trade-offs and follow-up.

## Reference application decisions

### Provider agnostic
Context: this reference app should run without provider credentials. Decision: no provider SDK by default. Trade-off: add an adapter when an actual model is required.

### Vertical slice first
Context: the reference app should demonstrate a small end-to-end path. Decision: prioritize one working end-to-end journey. Trade-off: advanced multi-agent features may be deferred.
