export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method: options.method ?? (options.body ? "POST" : "GET"),
    headers: options.body ? { "Content-Type": "application/json" } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
    credentials: "same-origin",
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && typeof window !== "undefined" && !path.startsWith("/auth/")) {
    // Session expired mid-use; a hard reload also resets the shell's cached user.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/admin/crm/login";
  }
  // No JSON error body means the Next rewrite couldn't reach the backend at all.
  if (!res.ok && !data.error && res.status >= 500) {
    throw new ApiError(res.status, "CRM server is not reachable. Is the backend (npm run dev in backend/) running?");
  }
  if (!res.ok) throw new ApiError(res.status, data.error ?? `Request failed (${res.status})`);
  return data as T;
}

// Drops empty strings so optional fields aren't sent as "" to the validator.
export function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v !== undefined)) as Partial<T>;
}
