// Server-side calls to the Express API, made with the caller's own CRM session cookie,
// so the agent can only read or change what the logged-in user could.

const API = process.env.API_URL ?? "http://localhost:5000";
export const COOKIE = "astral_crm_token";

export type Session = { cookie: string; user: { _id: string; name: string; role: string } };

export class BackendError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function backend<T = unknown>(session: Pick<Session, "cookie">, path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch(`${API}/api${path}`, {
      method: init.method ?? (init.body ? "POST" : "GET"),
      headers: { Cookie: `${COOKIE}=${session.cookie}`, ...(init.body ? { "Content-Type": "application/json" } : {}) },
      body: init.body ? JSON.stringify(init.body) : undefined,
      signal: ctrl.signal,
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new BackendError(res.status, (data as { error?: string }).error ?? `Backend ${res.status}`);
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}

/** Reads the cookie from the incoming request and confirms an admin session with the backend. */
export async function requireAdmin(req: Request): Promise<Session | Response> {
  const cookie = req.headers
    .get("cookie")
    ?.split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  if (!cookie) return Response.json({ error: "Please log in to the CRM first." }, { status: 401 });
  try {
    const { user } = await backend<{ user: Session["user"] }>({ cookie }, "/auth/me");
    if (user.role !== "admin") return Response.json({ error: "AI Copilot is for admins only." }, { status: 403 });
    return { cookie, user };
  } catch (e) {
    const status = e instanceof BackendError ? e.status : 503;
    return Response.json({ error: status === 401 ? "Session expired — please log in again." : "Backend is not reachable. Is it running?" }, { status: status === 401 ? 401 : 503 });
  }
}
