import { FormEvent, useState } from "react";
import { sendDemoMessage } from "./api";

export default function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult("");
    setLoading(true);
    try {
      const response = await sendDemoMessage(message);
      setResult(response.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">PROJECT SKELETON REFERENCE</p>
        <h1>Build. Validate. Ship.</h1>
        <p className="intro">A minimal full-stack foundation. Verify the UI-to-API connection before adding project-specific functionality.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="message">Try the demo endpoint</label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe what you want the application to do..." maxLength={2000} required />
          <button type="submit" disabled={loading || !message.trim()}>{loading ? "Sending..." : "Send request"}</button>
        </form>
        {result && <div className="output success" role="status"><strong>API response</strong><p>{result}</p><small>Deterministic demo — no LLM connected.</small></div>}
        {error && <div className="output error" role="alert"><strong>Request failed</strong><p>{error}</p></div>}
        <footer>React · TypeScript · FastAPI · Pydantic</footer>
      </section>
    </main>
  );
}
