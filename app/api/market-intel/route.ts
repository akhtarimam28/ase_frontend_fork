import { backend, requireAdmin } from "../../lib/agent/backend";
import { webResearch } from "../../lib/agent/tools";

// Market intelligence: cached digests (news / policy / tenders) and price checks for tracked items.
const DIGEST: Record<string, { q: string; kind: string }> = {
  news: { q: "India rooftop solar industry news this week (Jharkhand, module & inverter prices, PM Surya Ghar, net metering)", kind: "news" },
  policy: { q: "Latest PM Surya Ghar subsidy, Jharkhand JBVNL net metering and JREDA rooftop solar rules — current amounts and changes", kind: "research" },
  tenders: { q: `Open solar tenders Jharkhand JREDA rooftop and government ${new Date().getFullYear()} with last dates`, kind: "research" },
  prices: { q: `Solar module (per Wp) and hybrid inverter price trend India ${new Date().toLocaleString("en-IN", { month: "long", year: "numeric" })}`, kind: "price" },
};

export async function GET(req: Request) {
  const session = await requireAdmin(req);
  if (session instanceof Response) return session;
  const kind = new URL(req.url).searchParams.get("kind") ?? "news";
  const d = DIGEST[kind];
  if (!d) return Response.json({ error: "Unknown digest" }, { status: 400 });
  return Response.json(await webResearch(d.q, d.kind));
}

/** Price check for one tracked item → min / max / avg extracted from sourced findings, saved as a data point. */
export async function POST(req: Request) {
  const session = await requireAdmin(req);
  if (session instanceof Response) return session;
  const { id, item } = (await req.json().catch(() => ({}))) as { id?: string; item?: string };
  if (!id || !item) return Response.json({ error: "id and item required" }, { status: 400 });
  const r = (await webResearch(`${item} price in India today (dealer / e-commerce / EPC). End your answer with one line exactly like: PRICES_JSON {"min":<number>,"max":<number>,"avg":<number>} in INR excluding GST, numbers only, from the sources you found.`, "price")) as { findings?: string; sources?: { url: string }[]; error?: string };
  if (r.error || !r.findings) return Response.json({ error: r.error ?? "No result" }, { status: 503 });
  const m = r.findings.match(/PRICES_JSON\s*(\{[^}]*\})/);
  let nums: { min: number; max: number; avg: number } | null = null;
  try {
    const j = m ? JSON.parse(m[1]) : null;
    if (j && [j.min, j.max, j.avg].every((x: unknown) => typeof x === "number" && x > 0)) nums = { min: j.min, max: j.max, avg: j.avg };
  } catch {}
  if (!nums || !r.sources?.length) return Response.json({ findings: r.findings.replace(/PRICES_JSON[\s\S]*$/, ""), sources: r.sources ?? [], saved: false, note: "Could not extract reliable numbers with sources — not saved." });
  const saved = await backend(session, `/market/${id}/points`, { body: { ...nums, note: r.findings.replace(/PRICES_JSON[\s\S]*$/, "").slice(0, 600), sources: r.sources.map((x) => x.url).slice(0, 8) } }).catch((e) => ({ error: e.message }));
  return Response.json({ ...nums, sources: r.sources, saved: !(saved as { error?: string }).error, findings: r.findings.replace(/PRICES_JSON[\s\S]*$/, "") });
}
