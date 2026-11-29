---
applyTo: "backend/**/*.py"
---
- Use Python type hints and focused functions.
- Validate request data with Pydantic.
- Keep route handlers thin; put reusable business logic in services.
- Return deliberate HTTP errors; never leak tracebacks.
- Add pytest coverage for success, invalid input and failure cases.
- Never log secrets or unnecessary personal information.
