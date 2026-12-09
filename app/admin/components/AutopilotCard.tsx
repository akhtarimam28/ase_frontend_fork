"use client";

import { useEffect, useState } from "react";
import { RiCheckLine, RiFileCopyLine, RiRefreshLine, RiRobot2Line, RiWhatsappLine } from "@remixicon/react";
import { toast } from "./ui";

type Action = { tool: string; args: Record<string, unknown>; title: string; preview: string[] };
type Suggestion = { id: string; kind: string; title: string; why: string; phone?: string; draft?: string; action?: Action | null };
type Data = { day: string; brief: { text: string; counts: Record<string, number> }; suggestions: Suggestion[]; generatedAt: string };

const KIND: Record<string, string> = { followup: "bg-red-100 text-red-700", stale: "bg-amber-100 text-amber-800", quote: "bg-violet-100 text-violet-700", payment: "bg-green-100 text-green-700", new: "bg-sky-100 text-sky-700" };
const wa = (phone: string, text: string) => `https://wa.me/91${phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(text)}`;

/** Daily autopilot: brief + suggested actions (drafts are templates; writes need Approve). */
export default function AutopilotCard({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<Data | null>(null);
  const [off, setOff] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const load = (refresh = false) =>
    fetch(`/api/autopilot${refresh ? "?refresh=1" : ""}`, { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: Data) => {
        setData(d);
        setSel(d.suggestions.filter((x) => x.action).map((x) => x.id));
      })
      .catch(() => setOff(true));
  useEffect(() => {
    load();
  }, []);

  async function approve() {
    setBusy(true);
    let ok = 0;
    for (const sg of data?.suggestions ?? []) {
      if (!sg.action || !sel.includes(sg.id) || done.includes(sg.id)) continue;
      const r = await fetch("/api/admin-agent/execute", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tool: sg.action.tool, args: sg.action.args }) });
      if (r.ok) (ok++, setDone((d) => [...d, sg.id]));
    }
    setBusy(false);
    toast(`${ok} action${ok === 1 ? "" : "s"} done`);
  }

  if (off || !data) return null;
  const list = compact ? data.suggestions.slice(0, 4) : data.suggestions;
  const pending = data.suggestions.filter((x) => x.action && sel.includes(x.id) && !done.includes(x.id)).length;

  return (
    <section className="rounded-2xl border border-brand-red/20 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-display text-lg font-medium"><RiRobot2Line className="h-5 w-5 text-brand-red" /> Autopilot</p>
        <span className="flex items-center gap-2 text-xs text-muted">
          {new Date(data.generatedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}
          <button type="button" onClick={() => load(true)} aria-label="Refresh" className="hover:text-brand-red"><RiRefreshLine className="h-4 w-4" /></button>
        </span>
      </div>
      <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-surface p-3 text-xs text-foreground">{data.brief.text.replace(/\*/g, "")}</pre>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => navigator.clipboard.writeText(data.brief.text).then(() => toast("Brief copied"))} className="flex items-center gap-1 rounded-lg border border-black/10 px-2.5 py-1.5 text-xs"><RiFileCopyLine className="h-3.5 w-3.5" /> Copy</button>
        <a href={`https://wa.me/?text=${encodeURIComponent(data.brief.text)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs text-white"><RiWhatsappLine className="h-3.5 w-3.5" /> Send to me</a>
      </div>
      {list.length === 0 ? (
        <p className="mt-3 text-sm text-muted">No suggested actions today 🎉</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {list.map((sg) => (
            <li key={sg.id} className={`rounded-xl border p-3 ${done.includes(sg.id) ? "border-green-200 bg-green-50" : "border-black/5"}`}>
              <div className="flex items-start gap-2">
                {sg.action && !done.includes(sg.id) && <input type="checkbox" checked={sel.includes(sg.id)} onChange={(e) => setSel((xs) => (e.target.checked ? [...xs, sg.id] : xs.filter((x) => x !== sg.id)))} className="mt-1" aria-label="Include" />}
                {done.includes(sg.id) && <RiCheckLine className="mt-0.5 h-4 w-4 text-green-600" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground"><span className={`mr-1.5 rounded-full px-1.5 py-0.5 text-[10px] uppercase ${KIND[sg.kind] ?? "bg-surface"}`}>{sg.kind}</span>{sg.title}</p>
                  <p className="text-xs text-muted">{sg.why}{sg.action ? ` · ${sg.action.title}` : ""}</p>
                </div>
                {sg.phone && sg.draft && <a href={wa(sg.phone, sg.draft)} target="_blank" rel="noopener noreferrer" title={sg.draft} className="flex shrink-0 items-center gap-1 rounded-lg bg-green-600 px-2 py-1 text-xs text-white"><RiWhatsappLine className="h-3.5 w-3.5" /> Draft</a>}
              </div>
            </li>
          ))}
        </ul>
      )}
      {pending > 0 && <button type="button" disabled={busy} onClick={approve} className="mt-3 w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60">Approve {pending} selected action{pending > 1 ? "s" : ""}</button>}
      <p className="mt-2 text-[11px] text-muted">Prepared automatically every morning at 8:30. Nothing is sent or changed without your tap.</p>
    </section>
  );
}
