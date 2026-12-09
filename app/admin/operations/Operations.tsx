"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RiAddLine, RiCheckboxBlankCircleLine, RiCheckboxCircleFill, RiCloseLine, RiMapPin2Line, RiPrinterLine, RiRouteLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { StatTile } from "../components/charts";
import { EmptyState, PageSkeleton, toast } from "../components/ui";
import { getJson } from "../lib/ops";
import * as calc from "../../lib/solar/calc";
import { CITIES, DEPOT, approxPoint, cityOf, mapsDirections, optimiseRoute, type Stop } from "../../lib/solar/routing";

type Project = {
  _id: string; projectNo: string; stage: string; capacityKW?: number; systemType?: "ongrid" | "hybrid" | "offgrid";
  customer?: { name?: string; phone?: string; address?: string; city?: string };
  checklist?: { key: string; done: boolean; doneAt?: string }[]; serials?: { panels?: string[]; inverter?: string; battery?: string };
};
const TABS = ["Project checklist", "Route planner"] as const;

export default function Operations() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Project checklist");
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [authed, setAuthed] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const r = await getJson<{ projects: Project[] }>("/projects?stage=survey,design,procurement,installation,net_metering,commissioned");
    if (!r) return setAuthed(false), setProjects([]);
    setProjects(r.projects);
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    load();
  }, [load]);

  async function patch(p: Project, body: Record<string, unknown>) {
    const r = await fetch(`/api/projects/${p._id}/checklist`, { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return toast(d.error ?? "Failed", "error");
    setProjects((ps) => ps?.map((x) => (x._id === p._id ? { ...x, checklist: d.checklist, serials: d.serials } : x)) ?? null);
  }

  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Admin panel · Operations" title="Installation & operations" subtitle="Project checklists with serials and commissioning report, plus a route planner for site visits and installs." image="/services/epc-services.webp"
        actions={<Link href="/admin/erp/projects" className="rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">All projects →</Link>} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="-mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1">
          {TABS.map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm ${tab === t ? "bg-foreground text-white" : "bg-white text-foreground/80 hover:bg-black/5"}`}>{t}</button>)}
        </div>
        {tab === "Route planner" ? <RoutePlanner projects={projects ?? []} /> : !projects ? <PageSkeleton /> : !authed ? (
          <EmptyState title="Log in to see projects" action={<Link href="/admin/crm/login" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Log in</Link>} />
        ) : projects.length === 0 ? (
          <EmptyState title="No active projects" hint="Won leads become projects from the lead page (Create project)." />
        ) : (
          <div className="space-y-3">
            {projects.map((p) => {
              const steps = calc.installChecklist(p.systemType ?? "ongrid");
              const all = [...steps.before, ...steps.installation, ...steps.commissioning, ...steps.handover];
              const doneCount = all.filter((s) => p.checklist?.find((c) => c.key === s)?.done).length;
              const pct = Math.round((doneCount / all.length) * 100);
              const isOpen = openId === p._id;
              return (
                <section key={p._id} className="rounded-2xl border border-black/5 bg-white">
                  <button type="button" onClick={() => setOpenId(isOpen ? null : p._id)} className="flex w-full flex-wrap items-center gap-3 p-4 text-left">
                    <span className="min-w-0 flex-1">
                      <span className="font-display text-lg font-medium text-foreground">{p.customer?.name ?? p.projectNo}</span>
                      <span className="block text-xs text-muted">{p.projectNo} · {p.capacityKW ?? "?"} kW {p.systemType ?? ""} · {p.customer?.city ?? ""} · stage {p.stage.replace("_", " ")}</span>
                    </span>
                    <span className="w-40"><span className="block h-2 rounded-full bg-surface"><span className="block h-2 rounded-full bg-green-500" style={{ width: `${pct}%` }} /></span><span className="mt-1 block text-right text-xs tabular-nums text-muted">{doneCount}/{all.length} steps</span></span>
                  </button>
                  {isOpen && (
                    <div className="grid gap-6 border-t border-black/5 p-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                      <div className="grid gap-4 sm:grid-cols-2">
                        {(Object.entries(steps) as [string, string[]][]).map(([phase, list]) => (
                          <div key={phase}>
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{phase}</p>
                            <ul className="mt-1.5 space-y-1">
                              {list.map((s) => {
                                const done = p.checklist?.find((c) => c.key === s)?.done ?? false;
                                return (
                                  <li key={s}>
                                    <button type="button" onClick={() => patch(p, { key: s, done: !done })} className="flex w-full items-start gap-2 rounded-lg px-2 py-1 text-left text-sm hover:bg-surface">
                                      {done ? <RiCheckboxCircleFill className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> : <RiCheckboxBlankCircleLine className="mt-0.5 h-4 w-4 shrink-0 text-muted" />}
                                      <span className={done ? "text-muted line-through" : "text-foreground"}>{s}</span>
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-4">
                        <div className="rounded-xl bg-surface p-3">
                          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Serial numbers</p>
                          {(["inverter", "battery"] as const).map((k) => (
                            <label key={k} className="mt-2 block text-xs capitalize text-muted">{k}
                              <input defaultValue={p.serials?.[k] ?? ""} onBlur={(e) => e.target.value !== (p.serials?.[k] ?? "") && patch(p, { serials: { [k]: e.target.value } })} className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-foreground" />
                            </label>
                          ))}
                          <label className="mt-2 block text-xs text-muted">Panel serials (comma separated)
                            <textarea defaultValue={p.serials?.panels?.join(", ") ?? ""} onBlur={(e) => patch(p, { serials: { panels: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) } })} rows={2} className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 font-mono text-xs text-foreground" />
                          </label>
                        </div>
                        <div className="rounded-xl bg-surface p-3">
                          <div className="flex items-center justify-between"><p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Commissioning report</p><button type="button" onClick={() => window.print()} className="flex items-center gap-1 text-xs text-brand-red"><RiPrinterLine className="h-3.5 w-3.5" /> Print</button></div>
                          <pre className="mt-2 whitespace-pre-wrap text-[11px] leading-relaxed text-foreground">{calc.commissioningReportTemplate({ customer: p.customer?.name ?? "", kw: p.capacityKW ?? 0, systemType: p.systemType ?? "", modules: Math.ceil(((p.capacityKW ?? 0) * 1200) / 600), strings: "", inverter: p.serials?.inverter ? `S/N ${p.serials.inverter}` : "", battery: p.serials?.battery ? `S/N ${p.serials.battery}` : undefined })}</pre>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function RoutePlanner({ projects }: { projects: Project[] }) {
  const [stops, setStops] = useState<Stop[]>([]);
  const [input, setInput] = useState("");
  const [back, setBack] = useState(true);
  const [leads, setLeads] = useState<{ _id: string; name: string; city?: string; address?: string; location?: { lat?: number; lng?: number } }[]>([]);

  useEffect(() => {
    getJson<{ leads: typeof leads }>("/leads?tab=followup&limit=50").then((r) => r && setLeads(r.leads));
  }, []);

  const candidates = useMemo(() => [
    ...projects.map((p) => ({ id: `p-${p._id}`, name: `${p.customer?.name ?? p.projectNo} (install)`, text: `${p.customer?.address ?? ""} ${p.customer?.city ?? ""}`, pt: null as [number, number] | null })),
    ...leads.map((l) => ({ id: `l-${l._id}`, name: `${l.name} (follow-up)`, text: `${l.address ?? ""} ${l.city ?? ""}`, pt: l.location?.lat && l.location.lng ? ([l.location.lat, l.location.lng] as [number, number]) : null })),
  ].map((c) => ({ ...c, pt: c.pt ?? approxPoint(c.id, c.text) })).filter((c) => c.pt), [projects, leads]);

  const add = (s: Stop) => setStops((xs) => (xs.some((x) => x.id === s.id) ? xs : [...xs, s]));
  const route = stops.length ? optimiseRoute(CITIES[DEPOT], stops, back) : null;
  const all = route ? [CITIES[DEPOT], ...route.order.map((s) => s.pt)] : [];
  const lats = all.map((p) => p[0]), lngs = all.map((p) => p[1]);
  const [minLat, maxLat, minLng, maxLng] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  const xy = (p: [number, number]) => [20 + ((p[1] - minLng) / Math.max(0.01, maxLng - minLng)) * 360, 20 + ((maxLat - p[0]) / Math.max(0.01, maxLat - minLat)) * 220];

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <section className="rounded-2xl border border-black/5 bg-white p-4">
          <p className="font-display text-lg font-medium">Add stops</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const c = cityOf(input);
              if (!c) return toast(`Unknown place — try: ${Object.keys(CITIES).slice(0, 6).join(", ")}…`, "error");
              add({ id: `c-${input}-${Date.now()}`, name: input.trim(), pt: approxPoint(input + Date.now(), c)! });
              setInput("");
            }}
            className="mt-2 flex gap-2"
          >
            <input value={input} onChange={(e) => setInput(e.target.value)} list="jh-cities" placeholder="Town / area (e.g. Bokaro)" className="min-w-0 flex-1 rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red" />
            <datalist id="jh-cities">{Object.keys(CITIES).map((c) => <option key={c} value={c} />)}</datalist>
            <button type="submit" className="rounded-lg bg-brand-red px-3 text-white" aria-label="Add"><RiAddLine className="h-4 w-4" /></button>
          </form>
          {candidates.length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-muted">From CRM (installs & follow-ups):</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {candidates.map((c) => <button key={c.id} type="button" onClick={() => add({ id: c.id, name: c.name, pt: c.pt! })} className={`rounded-full px-2.5 py-1 text-xs ${stops.some((s) => s.id === c.id) ? "bg-brand-red text-white" : "bg-surface text-foreground/80 hover:bg-black/5"}`}>+ {c.name}</button>)}
              </div>
            </div>
          )}
          <label className="mt-3 flex items-center gap-2 text-xs text-muted"><input type="checkbox" checked={back} onChange={(e) => setBack(e.target.checked)} /> Return to {DEPOT} office</label>
        </section>
        {stops.length > 0 && (
          <ul className="space-y-1">
            {stops.map((s) => <li key={s.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-sm"><span className="truncate">{s.name}</span><button type="button" onClick={() => setStops((xs) => xs.filter((x) => x.id !== s.id))} aria-label="Remove"><RiCloseLine className="h-4 w-4 text-muted" /></button></li>)}
          </ul>
        )}
      </aside>
      <div className="min-w-0 space-y-4">
        {!route ? <EmptyState title="Add 2+ stops to plan the day" hint="Exact best order for up to 8 stops; road distance ≈ 1.3 × straight line. No map API needed." /> : (
          <>
            <div className="grid gap-4 sm:grid-cols-4">
              <StatTile label="Total distance" value={`${route.km} km`} hint={route.asListedKm > route.km ? `saves ${route.asListedKm - route.km} km vs listed order` : "already optimal"} />
              <StatTile label="Drive time" value={`${route.hours} h`} hint="at ~40 km/h" />
              <StatTile label="Fuel" value={`${route.fuelLitres} L`} hint={`≈ ₹${Math.round(route.fuelLitres * 100).toLocaleString("en-IN")} at ₹100/L`} />
              <StatTile label="Stops" value={route.order.length} hint={route.exact ? "exact optimum" : "2-opt heuristic"} />
            </div>
            <section className="rounded-2xl border border-black/5 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-xl font-medium"><RiRouteLine className="h-5 w-5 text-brand-red" /> Best order</h3>
                <a href={mapsDirections(CITIES[DEPOT], route.order)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white"><RiMapPin2Line className="h-4 w-4" /> Open in Google Maps</a>
              </div>
              <svg viewBox="0 0 400 260" className="mt-4 h-auto w-full rounded-xl bg-surface" role="img" aria-label="Route sketch">
                <polyline points={[...all, ...(back ? [CITIES[DEPOT]] : [])].map((p) => xy(p).join(",")).join(" ")} fill="none" stroke="#e94a27" strokeWidth={2} strokeDasharray="5 4" />
                {all.map((p, i) => { const [x, y] = xy(p); return <g key={i}><circle cx={x} cy={y} r={i ? 9 : 11} fill={i ? "#fff" : "#0b0b0c"} stroke="#e94a27" strokeWidth={2} /><text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="600" fill={i ? "#e94a27" : "#fff"}>{i || "HQ"}</text></g>; })}
              </svg>
              <ol className="mt-4 space-y-1 text-sm">
                <li className="text-muted">Start: {DEPOT} office</li>
                {route.order.map((s, i) => <li key={s.id}><b className="text-brand-red">{i + 1}.</b> {s.name}</li>)}
                {back && <li className="text-muted">Return: {DEPOT}</li>}
              </ol>
              <p className="mt-3 text-xs text-muted">Locations are approximate (town centre) unless a site GPS was saved on the lead. Distances are estimates.</p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
