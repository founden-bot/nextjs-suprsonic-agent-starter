const BASE_URL = (process.env.SUPRSONIC_BASE_URL || "https://suprsonic.ai").replace(/\/+$/, "");

export async function suprsonicCall<T = unknown>(path: string, body: Record<string, unknown>): Promise<T> {
  const apiKey = process.env.SUPRSONIC_API_KEY;
  if (!apiKey) throw new Error("Missing SUPRSONIC_API_KEY (100 free credits at https://suprsonic.ai/app/api)");
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Suprsonic ${path} failed (${res.status}): ${await res.text()}`);
  return res.json() as Promise<T>;
}
