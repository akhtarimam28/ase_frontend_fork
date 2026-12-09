import { requireAdmin } from "../../lib/agent/backend";
import { PROSPECT_TYPES, type TypeId } from "../../lib/solar/prospects";
import { searchProspects } from "../../lib/solar/prospect-search";

// OpenStreetMap prospect search for the admin page (identified, cached, rate-limited server-side). Admin-only.
export async function GET(req: Request) {
  const session = await requireAdmin(req);
  if (session instanceof Response) return session;
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") ?? "").trim();
  const radiusKm = Math.min(15, Math.max(1, Number(u.searchParams.get("radius")) || 5));
  const types = (u.searchParams.get("types") ?? "").split(",").filter((t): t is TypeId => PROSPECT_TYPES.some((p) => p.id === t));
  if (!q) return Response.json({ error: "Enter a city, area or pincode" }, { status: 400 });
  if (!types.length) return Response.json({ error: "Pick at least one business type" }, { status: 400 });
  try {
    return Response.json(await searchProspects(q, radiusKm, types));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Search failed";
    return Response.json({ error: msg }, { status: /one search/i.test(msg) ? 429 : /busy/i.test(msg) ? 503 : 502 });
  }
}
