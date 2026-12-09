import { BackendError, requireAdmin } from "../../../lib/agent/backend";
import { WRITE_TOOLS, executeWrite } from "../../../lib/agent/tools";

// Runs one write action the admin explicitly confirmed in the Copilot UI.
export async function POST(req: Request) {
  const session = await requireAdmin(req);
  if (session instanceof Response) return session;
  let body: { tool?: string; args?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  if (!body.tool || !WRITE_TOOLS.has(body.tool) || typeof body.args !== "object") return Response.json({ error: "Unknown action" }, { status: 400 });
  try {
    return Response.json(await executeWrite(session, body.tool, body.args));
  } catch (e) {
    const status = e instanceof BackendError ? e.status : 500;
    return Response.json({ error: e instanceof Error ? e.message : "Action failed" }, { status: status >= 400 && status < 600 ? status : 500 });
  }
}
