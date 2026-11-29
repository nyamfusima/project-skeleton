const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export type DemoResponse = { result: string; mode: string };

export async function sendDemoMessage(message: string): Promise<DemoResponse> {
  const response = await fetch(`${API_BASE}/api/demo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return (await response.json()) as DemoResponse;
}
