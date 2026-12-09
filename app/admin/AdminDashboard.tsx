"use client";

import { useEffect, useMemo, useState } from "react";
import { RiCalendarCheckLine, RiFileChartLine, RiMapPin2Line, RiMoneyRupeeCircleLine, RiRouteLine, RiToolsLine, RiSparkling2Line, RiGraduationCapLine, RiLineChartLine, RiPriceTag3Line, RiStackLine, RiTeamLine } from "@remixicon/react";
import Link from "next/link";
import { DEFAULT_PRODUCTS, effectivePrices, type ProductPricing } from "./pricing/data";
import { loadPricing } from "./pricing/load";
import AdminHero from "./components/AdminHero";
import { ChartCard, Donut, SERIES, StatTile, inrCompact } from "./components/charts";
import { SectionTitle, remember } from "./components/ui";
import { RECENT_KEY, openPalette } from "./components/CommandPalette";
import { HBarChart } from "./components/charts";
import { askCopilot } from "./components/CopilotDrawer";
import { buildAlerts, fetchSummary, getJson, sourceLabel, stageLabel, type Alert, type Summary } from "./lib/ops";
import type { Reminder } from "./crm/lib/types";

const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const MODULES: { href: string; title: string; desc: string; Icon: typeof RiPriceTag3Line }[] = [
  { href: "/admin/assistant", title: "AI Copilot", Icon: RiSparkling2Line, desc: "Ask anything: quotes, follow-ups, prices, deals, market rates and solar news." },
  { href: "/admin/today", title: "Today", Icon: RiCalendarCheckLine, desc: "Who to call, what to say, reminders and AI alerts." },
  { href: "/admin/reports", title: "Reports", Icon: RiFileChartLine, desc: "Today, weekly and monthly reports — copy or WhatsApp." },
  { href: "/admin/prospects", title: "Prospect finder", Icon: RiMapPin2Line, desc: "Factories, hospitals, schools near any city — add as leads." },
  { href: "/admin/accounts", title: "Accounting & GST", Icon: RiMoneyRupeeCircleLine, desc: "Receivables, expenses, payables, project profit, GST." },
  { href: "/admin/operations", title: "Installation & route", Icon: RiRouteLine, desc: "Project checklists, serials, commissioning, route planner." },
  { href: "/admin/tools", title: "Solar toolbox", Icon: RiToolsLine, desc: "Row spacing, strings, cables, battery, bill analysis, SLD." },
  { href: "/admin/pricing", title: "Pricing", Icon: RiPriceTag3Line, desc: "Supplier price lists, our purchase rates and quotes." },
  { href: "/admin/crm", title: "CRM", Icon: RiTeamLine, desc: "Leads, follow-ups, pipeline and quotations." },
  { href: "/admin/erp", title: "ERP", Icon: RiStackLine, desc: "Products, stock, vendors, purchase orders and invoices." },
  { href: "/admin/analytics", title: "Analytics", Icon: RiLineChartLine, desc: "Website traffic and lead performance." },
  { href: "/admin/training", title: "Training", Icon: RiGraduationCapLine, desc: "Team training material and calling scripts." },
];

type Backend = "checking" | "online" | "offline";
type Biz = {
  kpis: { leads: number; leadsPrev: number; won: number; wonPrev: number; revenue: number; revenuePrev: number; kwCommissioned: number };
  trend: { leads: number; won: number; revenue: number; kwCommissioned: number }[];
};

export default function AdminDashboard() {
  const [products, setProducts] = useState<ProductPricing[]>(DEFAULT_PRODUCTS);
  const [backend, setBackend] = useState<Backend>("checking");
  const [history, setHistory] = useState<{ at: string; label: string; changes: string[] }[]>([]);
  const [biz, setBiz] = useState<Biz | null>(null);
  const [recent, setRecent] = useState<{ label: string; href: string }[]>([]);
  const [now, setNow] = useState(0);
  const [cc, setCc] = useState<{ sum: Summary | null; due: Reminder[]; alerts: Alert[] } | null>(null);

  useEffect(() => {
    setProducts(loadPricing());
    setNow(Date.now());
    // Command center: last 30 days + reminders due (needs the CRM session; hidden otherwise).
    const t = new Date();
    Promise.all([fetchSummary(new Date(t.getTime() - 30 * 864e5), t), getJson<{ reminders: Reminder[] }>("/reminders?due=until_today")]).then(([sum, rem]) => {
      if (!sum && !rem) return;
      const due = rem?.reminders ?? [];
      const start = new Date(t).setHours(0, 0, 0, 0);
      setCc({ sum, due, alerts: buildAlerts(sum, null, due.filter((r) => new Date(r.dueAt).getTime() < start)) });
    });
    setHistory(remember.get("astral-admin-pricing-history-v1", []));
    setRecent(remember.get<{ label: string; href: string }[]>(RECENT_KEY, []).slice(0, 6));
    // Business numbers only when a CRM admin session exists; otherwise the pricing view stands alone.
    fetch("/api/analytics?months=6", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.kpis && setBiz(d))
      .catch(() => {});
    fetch("/api/health", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setBackend(d?.ok && d.db !== false ? "online" : "offline"))
      .catch(() => setBackend("offline"));
  }, []);

  const stats = useMemo(() => {
    const skus = products.reduce((n, p) => n + p.rows.length, 0);
    const isPriced = (r: ProductPricing["rows"][number]) => r.distributorPrice > 0 || r.ourPrice !== undefined || r.clientPrice !== undefined;
    const priced = products.reduce((n, p) => n + p.rows.filter(isPriced).length, 0);
    const ranges = products
      .map((p) => {
        const prices = p.rows.filter(isPriced).map((r) => effectivePrices(r, p).our ?? r.distributorPrice).filter((v) => v > 0);
        return { label: p.label, min: Math.min(...prices), max: Math.max(...prices), count: prices.length };
      })
      .filter((r) => r.count);
    const top = Math.max(1, ...ranges.map((r) => r.max));
    // Edits per week over the last 8 weeks, oldest first.
    const WEEK = 7 * 864e5;
    const weekly = Array.from({ length: 8 }, (_, k) => history.filter((h) => { const age = now - new Date(h.at).getTime(); return age >= (7 - k) * WEEK && age < (8 - k) * WEEK; }).length);
    return { skus, priced, ranges, top, weekly };
  }, [products, history, now]);

  return (
    <div className="min-h-screen">
      <AdminHero
        eyebrow="Admin panel"
        title="Dashboard"
        subtitle="Astral Solar and Engineering — internal tools."
        image="/hero/plant-1.webp"
        actions={
          <span
            className={`rounded-full px-4 py-2 text-sm font-medium backdrop-blur ${
              backend === "online" ? "bg-green-500/20 text-green-100" : backend === "offline" ? "bg-red-500/25 text-red-100" : "bg-white/15 text-white/80"
            }`}
          >
            ● Backend &amp; database: {backend === "online" ? "Connected" : backend === "offline" ? "Offline" : "Checking…"}
          </span>
        }
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {cc && (
          <section>
            <SectionTitle eyebrow="Command center" title="What needs you now" aside={<Link href="/admin/today" className="text-sm font-medium text-brand-red hover:underline">Open Today →</Link>} />
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-black/5 bg-white p-5">
                <p className="font-display text-lg font-medium">Today&apos;s plan</p>
                <p className="mt-1 text-sm text-muted">{cc.due.length} reminder{cc.due.length === 1 ? "" : "s"} due</p>
                <ul className="mt-3 space-y-2">
                  {cc.due.slice(0, 5).map((r) => (
                    <li key={r._id} className="flex items-center justify-between gap-2 text-sm">
                      <span className="truncate">{r.lead?.name ?? r.title}</span>
                      <span className="shrink-0 text-xs text-muted">{new Date(r.dueAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => askCopilot("Aaj kisko call karun? Talking points aur WhatsApp messages do")} className="mt-4 w-full rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white">AI call plan</button>
              </div>
              <div className="rounded-2xl border border-black/5 bg-white p-5">
                <p className="font-display text-lg font-medium">AI alerts</p>
                <ul className="mt-3 space-y-2">
                  {cc.alerts.length === 0 && <li className="text-sm text-muted">All good — no alerts.</li>}
                  {cc.alerts.slice(0, 5).map((a, i) => (
                    <li key={i} className={`rounded-xl border-l-4 px-3 py-2 text-sm ${a.level === "red" ? "border-red-500 bg-red-50" : a.level === "amber" ? "border-amber-500 bg-amber-50" : "border-green-500 bg-green-50"}`}>
                      <span className="font-medium">{a.title}</span>
                      {a.ask && <button type="button" onClick={() => askCopilot(a.ask)} className="ml-2 text-xs text-brand-red hover:underline">Let AI handle</button>}
                    </li>
                  ))}
                </ul>
              </div>
              {cc.sum && (
                <div className="rounded-2xl border border-black/5 bg-white p-5">
                  <p className="font-display text-lg font-medium">Funnel · last 30 days</p>
                  <div className="mt-3"><HBarChart rows={cc.sum.funnel.filter((f) => ["new", "contacted", "qualified", "quoted", "won"].includes(f.stage)).map((f) => ({ label: stageLabel(f.stage), value: f.count, color: f.stage === "won" ? SERIES[2] : SERIES[0] }))} format={(n) => String(n)} /></div>
                  <p className="mt-3 text-xs text-muted">Top sources: {[...cc.sum.bySource].sort((a, b) => b.leads - a.leads).slice(0, 3).map((x) => `${sourceLabel(x.source)} (${x.leads})`).join(" · ") || "—"}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {biz && (
          <section>
            <SectionTitle eyebrow="Business · last 6 months" title="Growth at a glance" aside={<Link href="/admin/analytics" className="text-sm font-medium text-brand-red hover:underline">Full analytics →</Link>} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile label="New leads" value={biz.kpis.leads} now={biz.kpis.leads} prev={biz.kpis.leadsPrev} spark={biz.trend.map((t) => t.leads)} />
              <StatTile label="Deals won" value={biz.kpis.won} now={biz.kpis.won} prev={biz.kpis.wonPrev} spark={biz.trend.map((t) => t.won)} color={SERIES[2]} />
              <StatTile label="Revenue collected" value={inrCompact(biz.kpis.revenue)} now={biz.kpis.revenue} prev={biz.kpis.revenuePrev} spark={biz.trend.map((t) => t.revenue)} color={SERIES[1]} />
              <StatTile label="kW commissioned" value={biz.kpis.kwCommissioned} spark={biz.trend.map((t) => t.kwCommissioned)} color={SERIES[3]} />
            </div>
          </section>
        )}

        <section>
          <SectionTitle eyebrow="At a glance" title="Pricing snapshot" aside={<Link href="/admin/pricing" className="text-sm font-medium text-brand-red hover:underline">Open price lists →</Link>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile label="Product lines" value={products.length} hint={`${products.filter((p) => p.source?.supplierName).length} with supplier source`} />
            <StatTile label="Priced SKUs" value={stats.priced} hint={`of ${stats.skus} models listed`} />
            <StatTile label="Prices awaited" value={stats.skus - stats.priced} hint={stats.skus - stats.priced ? "Ask supplier for these" : "Everything is priced"} tone={stats.skus - stats.priced ? "alert" : undefined} />
            <StatTile label="Price edits · 8 weeks" value={stats.weekly.reduce((a, b) => a + b, 0)} spark={stats.weekly} hint={history[0] ? `Last: ${new Date(history[0].at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}` : "No edits yet"} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <ChartCard
              eyebrow="Our cost, ex-GST"
              title="Price range by line"
              table={{ head: ["Line", "Lowest", "Highest", "SKUs"], rows: stats.ranges.map((r) => [r.label, formatInr(r.min), formatInr(r.max), r.count]) }}
            >
              <div className="space-y-4">
                {stats.ranges.map((r, i) => (
                  <div key={r.label}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="truncate text-foreground">{r.label}</span>
                      <span className="shrink-0 tabular-nums text-muted">{inrCompact(r.min)} – {inrCompact(r.max)}</span>
                    </div>
                    <div className="relative mt-1.5 h-3 rounded-full bg-surface">
                      <div
                        className="absolute h-3 rounded-full"
                        style={{ left: `${(r.min / stats.top) * 100}%`, width: `${Math.max(1.5, ((r.max - r.min) / stats.top) * 100)}%`, background: SERIES[i % SERIES.length] }}
                        title={`${formatInr(r.min)} – ${formatInr(r.max)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ChartCard>
            <ChartCard eyebrow="Catalogue mix" title="Models per line" table={{ head: ["Line", "Models"], rows: products.map((p) => [p.label, p.rows.length]) }}>
              <Donut parts={products.map((p) => ({ label: p.label, value: p.rows.length }))} format={(n) => String(Math.round(n))} />
            </ChartCard>
          </div>

          <div className="mt-4 rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-medium text-foreground">Recent price edits</h3>
              <Link href="/admin/pricing#history" className="text-sm text-brand-red hover:underline">All history →</Link>
            </div>
            {history.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No edits yet. Saved changes on the pricing page show up here.</p>
            ) : (
              <ol className="mt-4 space-y-3 border-l border-black/10 pl-5">
                {history.slice(0, 5).map((h) => (
                  <li key={h.at} className="relative">
                    <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-red ring-4 ring-white" />
                    <div className="text-sm text-foreground">
                      <span className="font-medium">{h.label}</span> · {h.changes.length} change{h.changes.length > 1 ? "s" : ""}
                    </div>
                    <div className="text-xs text-muted">{new Date(h.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} — {h.changes[0]}</div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        {recent.length > 0 && (
          <section>
            <SectionTitle eyebrow="Pick up where you left off" title="Recently opened" />
            <div className="flex flex-wrap gap-2">
              {recent.map((r) => (
                <Link key={r.href} href={r.href} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-foreground transition hover:border-brand-red hover:text-brand-red">
                  {r.label}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <SectionTitle eyebrow="Internal tools" title="Modules" aside={<button type="button" onClick={openPalette} className="text-sm text-muted hover:text-brand-red">Tip: press Ctrl K to jump anywhere</button>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group flex gap-4 rounded-2xl border border-black/5 bg-white p-5 transition hover:border-brand-red hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                  <m.Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between">
                    <span className="font-display text-lg font-medium text-foreground group-hover:text-brand-red">{m.title}</span>
                    <span className="text-foreground/25 transition group-hover:translate-x-1 group-hover:text-brand-red" aria-hidden>→</span>
                  </span>
                  <span className="mt-1 block text-sm text-muted">{m.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
