"use client";

import Link from "next/link";
import { BarChart, ChartCard, Donut, LineChart, SERIES, inrCompact } from "../components/charts";
import { PageSkeleton } from "../components/ui";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../crm/lib/api";
import { SEGMENTS, SOURCES, STAGES, card, inr } from "../crm/lib/constants";
import { useCurrentUser } from "../crm/components/CrmShell";
import { ErrorText, PageHeader } from "../crm/components/ui";
import { PROJECT_STAGES } from "../erp/lib/constants";
import { Stat } from "../erp/components/ui";

type Row = {
  key: string;
  name?: string;
  leads: number;
  won: number;
  lost: number;
  conversion: number | null;
  wonValue: number;
  avgDeal: number | null;
  medianResponseDays: number | null;
  avgCycleDays: number | null;
  openNow?: number;
};

type Severity = "high" | "medium" | "low" | "good";

type AnalyticsData = {
  kpis: {
    leads: number;
    leadsPrev: number;
    won: number;
    wonPrev: number;
    winRate: number | null;
    wonValue: number;
    avgDeal: number | null;
    revenue: number;
    revenuePrev: number;
    pipelineValue: number;
    openLeads: number;
    medianResponseDays: number | null;
    avgCycleDays: number | null;
    avgBuildDays: number | null;
    kwCommissioned: number;
    receivable: number;
    overdue: number;
  };
  trend: { month: string; leads: number; won: number; wonValue: number; revenue: number; kwCommissioned: number }[];
  funnel: { stage: string; count: number; fromPrev: number | null }[];
  lostAt: Record<string, number>;
  lostReasons: { reason: string; count: number; share: number | null }[];
  bySource: Row[];
  bySegment: Row[];
  byCity: Row[];
  byRep: Row[];
  pipeline: {
    ageByStage: { stage: string; count: number; avgIdleDays: number | null; value: number }[];
    stale: number;
    staleValue: number;
    noFollowUp: number;
    overdueFollowUp: number;
    untouchedNew: number;
    unassigned: number;
  };
  quotes: { total: number; sent: number; accepted: number; rejected: number; pendingOver15d: number; acceptRate: number | null };
  projectStages: { stage: string; active: number; avgDays: number | null; stuck: number }[];
  aging: { current: number; d0_30: number; d31_60: number; d61_90: number; d90plus: number };
  insights: { severity: Severity; area: string; title: string; detail: string; action: string }[];
};

const label = (opts: { value: string; label: string }[], v: string) => opts.find((o) => o.value === v)?.label ?? v;
const stageLabel = (v: string) => label(STAGES, v);
const fmtDays = (d: number | null) => (d == null ? "—" : d < 1 ? `${Math.round(d * 24)} hr` : `${d.toFixed(1)} din`);
const fmtPct = (p: number | null) => (p == null ? "—" : `${p}%`);
const monthLabel = (m: string) => new Date(`${m}-01`).toLocaleString("en-IN", { month: "short", year: "2-digit" });

function change(now: number, prev: number) {
  if (!prev) return null;
  const c = Math.round(((now - prev) / prev) * 100);
  return <span className={c >= 0 ? "text-emerald-600" : "text-red-600"}>{c >= 0 ? "▲" : "▼"} {Math.abs(c)}% vs pichhla period</span>;
}

const SEVERITY: Record<Severity, { label: string; cls: string }> = {
  high: { label: "Urgent", cls: "border-l-red-500 bg-red-50" },
  medium: { label: "Dhyan dein", cls: "border-l-amber-500 bg-amber-50" },
  low: { label: "Sudhaar", cls: "border-l-sky-500 bg-sky-50" },
  good: { label: "Achha chal raha", cls: "border-l-emerald-500 bg-emerald-50" },
};

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className={`${card} mt-6 p-5`}>
      <h2 className="font-display text-xl font-medium text-foreground">{title}</h2>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bar({ value, max, cls = "bg-brand-red" }: { value: number; max: number; cls?: string }) {
  return (
    <div className="h-4 flex-1 rounded bg-surface">
      <div className={`h-4 rounded ${cls}`} style={{ width: `${max ? Math.max(2, (value / max) * 100) : 0}%` }} />
    </div>
  );
}

function BreakdownTable({ rows, name }: { rows: Row[]; name: (r: Row) => string }) {
  if (!rows.length) return <p className="text-sm text-muted/70">Is period me koi data nahi.</p>;
  const showOpen = rows.some((r) => r.openNow != null);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-black/5 bg-surface text-xs font-medium uppercase tracking-[0.12em] text-muted">
            <th className="px-3 py-2"></th>
            <th className="px-3 py-2 text-right">Leads</th>
            <th className="px-3 py-2 text-right">Won</th>
            <th className="px-3 py-2 text-right">Lost</th>
            <th className="px-3 py-2 text-right">Win rate</th>
            <th className="px-3 py-2 text-right">Won value</th>
            <th className="px-3 py-2 text-right">Avg deal</th>
            <th className="px-3 py-2 text-right">First response</th>
            <th className="px-3 py-2 text-right">Close time</th>
            {showOpen && <th className="px-3 py-2 text-right">Open now</th>}
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {rows.map((r) => (
            <tr key={r.key} className="border-b border-black/5">
              <td className="px-3 py-2 font-medium">{name(r)}</td>
              <td className="px-3 py-2 text-right">{r.leads}</td>
              <td className="px-3 py-2 text-right">{r.won}</td>
              <td className="px-3 py-2 text-right">{r.lost}</td>
              <td className="px-3 py-2 text-right font-semibold">{fmtPct(r.conversion)}</td>
              <td className="px-3 py-2 text-right">{inr(r.wonValue)}</td>
              <td className="px-3 py-2 text-right">{inr(r.avgDeal ?? undefined)}</td>
              <td className="px-3 py-2 text-right">{fmtDays(r.medianResponseDays)}</td>
              <td className="px-3 py-2 text-right">{fmtDays(r.avgCycleDays)}</td>
              {showOpen && <td className="px-3 py-2 text-right">{r.openNow ?? 0}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Analytics() {
  const me = useCurrentUser();
  const router = useRouter();
  const [months, setMonths] = useState(6);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (me.role !== "admin") return router.replace("/admin/crm");
    api<AnalyticsData>(`/analytics?months=${months}`).then(setData).catch((e) => setError(e.message));
  }, [me.role, router, months]);

  const periodPicker = (
    <select value={months} onChange={(e) => {
        setData(null);
        setMonths(Number(e.target.value));
      }} className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm">
      {[1, 3, 6, 12, 24].map((m) => (
        <option key={m} value={m}>Last {m} month{m > 1 ? "s" : ""}</option>
      ))}
    </select>
  );

  if (error) return <ErrorText error={error} />;
  if (!data) return <PageSkeleton />;

  const { kpis, trend, funnel, pipeline, quotes, aging } = data;
  const funnelMax = Math.max(1, funnel[0]?.count ?? 0);
  const agingRows = [
    { label: "Abhi due nahi", value: aging.current, cls: "bg-emerald-500" },
    { label: "1–30 din late", value: aging.d0_30, cls: "bg-amber-400" },
    { label: "31–60 din late", value: aging.d31_60, cls: "bg-orange-500" },
    { label: "61–90 din late", value: aging.d61_90, cls: "bg-red-500" },
    { label: "90+ din late", value: aging.d90plus, cls: "bg-red-700" },
  ];

  return (
    <>
      <PageHeader title="Growth Analytics" subtitle="Company kaise badh rahi hai, aur kahan rukawat aa rahi hai" actions={periodPicker} />

      {/* 1. Action list first: what to fix this week. */}
      <Section title="Insights & Rukawatein" hint="Data se apne-aap nikle hue points — sabse urgent upar.">
        {data.insights.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {data.insights.map((i, n) => (
              <div key={n} className={`rounded-lg border border-l-4 border-black/5 p-4 ${SEVERITY[i.severity].cls}`}>
                <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  <span>{i.area}</span>
                  <span>{SEVERITY[i.severity].label}</span>
                </div>
                <div className="mt-1 font-semibold text-foreground">{i.title}</div>
                <p className="mt-1 text-sm text-muted">{i.detail}</p>
                <p className="mt-2 text-sm font-medium text-foreground">➜ {i.action}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">Abhi koi badi rukawat nahi dikh rahi. Zyada data aane par insights yahan dikhenge.</p>
        )}
      </Section>

      {/* 2. Headline KPIs. */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="New Leads" value={kpis.leads} sub={change(kpis.leads, kpis.leadsPrev)} />
        <Stat label="Deals Won" value={kpis.won} sub={change(kpis.won, kpis.wonPrev) ?? inr(kpis.wonValue)} />
        <Stat label="Win Rate" value={fmtPct(kpis.winRate)} sub="won ÷ (won + lost)" />
        <Stat label="Collection" value={inr(kpis.revenue)} sub={change(kpis.revenue, kpis.revenuePrev)} />
        <Stat label="Avg Deal Size" value={inr(kpis.avgDeal ?? undefined)} />
        <Stat label="Open Pipeline" value={inr(kpis.pipelineValue)} sub={`${kpis.openLeads} open leads`} />
        <Stat label="First Response" value={fmtDays(kpis.medianResponseDays)} sub="median, lead → pehla contact" tone={kpis.medianResponseDays != null && kpis.medianResponseDays > 1 ? "warn" : undefined} />
        <Stat label="Sales Cycle" value={fmtDays(kpis.avgCycleDays)} sub="lead → won (avg)" />
        <Stat label="kW Commissioned" value={`${kpis.kwCommissioned} kW`} />
        <Stat label="Build Time" value={fmtDays(kpis.avgBuildDays)} sub="project → commissioned (avg)" />
        <Stat label="Receivable" value={inr(kpis.receivable)} />
        <Stat label="Overdue" value={inr(kpis.overdue)} tone={kpis.overdue > 0 ? "bad" : undefined} />
      </div>

      {/* 3. Growth trend: separate charts per measure (never a dual axis); each has a table view. */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ChartCard
          eyebrow="Monthly"
          title="Leads vs deals won"
          legend={[{ label: "Leads", color: SERIES[0] }, { label: "Won", color: SERIES[2] }]}
          table={{ head: ["Month", "Leads", "Won", "Won value"], rows: trend.map((t) => [monthLabel(t.month), t.leads, t.won, inr(t.wonValue)]) }}
        >
          <LineChart labels={trend.map((t) => monthLabel(t.month))} series={[{ name: "Leads", data: trend.map((t) => t.leads), color: SERIES[0] }, { name: "Won", data: trend.map((t) => t.won), color: SERIES[2] }]} />
        </ChartCard>
        <ChartCard eyebrow="Monthly" title="Collection" table={{ head: ["Month", "Collection"], rows: trend.map((t) => [monthLabel(t.month), inr(t.revenue)]) }}>
          <BarChart labels={trend.map((t) => monthLabel(t.month))} data={trend.map((t) => t.revenue)} format={inrCompact} color={SERIES[1]} />
        </ChartCard>
        <ChartCard eyebrow="Monthly" title="kW commissioned" table={{ head: ["Month", "kW"], rows: trend.map((t) => [monthLabel(t.month), t.kwCommissioned]) }}>
          <BarChart labels={trend.map((t) => monthLabel(t.month))} data={trend.map((t) => t.kwCommissioned)} color={SERIES[3]} />
        </ChartCard>
        <ChartCard eyebrow="Monthly" title="Won value" table={{ head: ["Month", "Won value"], rows: trend.map((t) => [monthLabel(t.month), inr(t.wonValue)]) }}>
          <LineChart labels={trend.map((t) => monthLabel(t.month))} series={[{ name: "Won value", data: trend.map((t) => t.wonValue), color: SERIES[4] }]} format={inrCompact} />
        </ChartCard>
      </div>

      <Section title="Sales Funnel" hint="Is period ki leads me se kitni har stage tak pahunchi. Laal % = yahan sabse zyada leads gir rahi hain.">
        <div className="space-y-2">
          {funnel.map((s, i) => {
            const weak = i > 0 && s.fromPrev != null && s.fromPrev < 50;
            return (
              <div key={s.stage} className="flex items-center gap-3 text-sm">
                <span className="w-36 shrink-0 text-muted">{stageLabel(s.stage)}</span>
                <Bar value={s.count} max={funnelMax} cls={s.stage === "won" ? "bg-emerald-500" : "bg-brand-red"} />
                <span className="w-10 text-right font-semibold tabular-nums">{s.count}</span>
                <span className={`w-16 text-right text-xs tabular-nums ${weak ? "font-bold text-red-600" : "text-muted"}`}>{i ? fmtPct(s.fromPrev) : ""}</span>
                <span className="hidden w-24 text-right text-xs text-muted/70 sm:block">{data.lostAt[s.stage] ? `${data.lostAt[s.stage]} lost yahan` : ""}</span>
              </div>
            );
          })}
        </div>
      </Section>

      <div className="grid gap-x-6 lg:grid-cols-2">
        {/* 5. Live pipeline health. */}
        <Section title="Pipeline Health (abhi)" hint="Open leads jahan kaam ruka hua hai.">
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "48 hr se untouched nayi leads", value: pipeline.untouchedNew, href: "/admin/crm/leads?stage=new" },
              { label: "Overdue follow-ups", value: pipeline.overdueFollowUp, href: "/admin/crm/follow-ups" },
              { label: "Next follow-up date nahi", value: pipeline.noFollowUp, href: "/admin/crm/leads" },
              { label: "14+ din se idle", value: pipeline.stale, sub: inr(pipeline.staleValue), href: "/admin/crm/pipeline" },
              { label: "Unassigned", value: pipeline.unassigned, href: "/admin/crm/leads" },
            ].map((x) => (
              <Link key={x.label} href={x.href} className={`rounded-lg border p-3 ${x.value ? "border-amber-300 bg-amber-50" : "border-black/5"}`}>
                <div className="text-xs text-muted">{x.label}</div>
                <div className={`text-xl font-bold tabular-nums ${x.value ? "text-amber-700" : "text-foreground"}`}>{x.value}</div>
                {x.sub && <div className="text-xs text-muted">{x.sub} atka hua</div>}
              </Link>
            ))}
          </div>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                <th className="py-2">Stage</th>
                <th className="py-2 text-right">Leads</th>
                <th className="py-2 text-right">Value</th>
                <th className="py-2 text-right">Avg idle</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {pipeline.ageByStage.map((s) => (
                <tr key={s.stage} className="border-b border-black/5">
                  <td className="py-2">{stageLabel(s.stage)}</td>
                  <td className="py-2 text-right">{s.count}</td>
                  <td className="py-2 text-right">{inr(s.value)}</td>
                  <td className={`py-2 text-right ${s.avgIdleDays != null && s.avgIdleDays > 14 ? "font-semibold text-red-600" : ""}`}>{fmtDays(s.avgIdleDays)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* 6. Why we lose. */}
        <Section title="Deals Kyun Haar Rahe Hain" hint="Lost leads ke reasons.">
          {data.lostReasons.length ? (
            <div className="space-y-2">
              {data.lostReasons.slice(0, 8).map((r) => (
                <div key={r.reason} className="flex items-center gap-3 text-sm">
                  <span className="w-40 shrink-0 truncate capitalize text-muted" title={r.reason}>{r.reason}</span>
                  <Bar value={r.count} max={data.lostReasons[0].count} cls="bg-red-500" />
                  <span className="w-16 text-right tabular-nums">{r.count} · {fmtPct(r.share)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted/70">Is period me koi lost lead nahi.</p>
          )}
          <h3 className="font-display text-xl font-medium mt-6 text-muted">Quotations</h3>
          <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
            <div><div className="text-xs text-muted">Banaye / bheje</div><div className="text-lg font-bold">{quotes.total} / {quotes.sent}</div></div>
            <div><div className="text-xs text-muted">Accept rate</div><div className="text-lg font-bold">{fmtPct(quotes.acceptRate)}</div></div>
            <div><div className="text-xs text-muted">15+ din pending</div><div className={`text-lg font-bold ${quotes.pendingOver15d ? "text-amber-700" : ""}`}>{quotes.pendingOver15d}</div></div>
          </div>
        </Section>
      </div>

      {/* 7. Where growth comes from. */}
      <Section title="Lead Source Performance" hint="Kaunsa channel sabse achhi leads de raha hai — budget yahin lagayein.">
        <BreakdownTable rows={data.bySource} name={(r) => label(SOURCES, r.key)} />
      </Section>
      <Section title="Segment Performance" hint="Residential, commercial, industrial — kaunsa segment zyada profitable hai.">
        <BreakdownTable rows={data.bySegment} name={(r) => label(SEGMENTS, r.key)} />
      </Section>
      <Section title="Team Performance" hint="Har sales rep ka conversion aur speed.">
        <BreakdownTable rows={data.byRep} name={(r) => r.name ?? r.key} />
      </Section>
      <Section title="Top Cities" hint="Kahan se zyada demand aa rahi hai.">
        <BreakdownTable rows={data.byCity} name={(r) => r.key} />
      </Section>

      <div className="grid gap-x-6 lg:grid-cols-2">
        {/* 8. Execution bottlenecks. */}
        <Section title="Project Execution" hint="Har stage me project average kitne din rukta hai. Stuck = 30+ din se same stage.">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                <th className="py-2">Stage</th>
                <th className="py-2 text-right">Active</th>
                <th className="py-2 text-right">Avg time</th>
                <th className="py-2 text-right">Stuck</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {data.projectStages.map((s) => (
                <tr key={s.stage} className="border-b border-black/5">
                  <td className="py-2">{label(PROJECT_STAGES, s.stage)}</td>
                  <td className="py-2 text-right">{s.active}</td>
                  <td className="py-2 text-right">{fmtDays(s.avgDays)}</td>
                  <td className={`py-2 text-right ${s.stuck ? "font-semibold text-red-600" : ""}`}>{s.stuck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* 9. Cash flow. */}
        <Section title="Payment Aging" hint="Bakaya paisa kitna purana hai — 60+ din wala sabse risky.">
          <Donut parts={agingRows.map((a, k) => ({ label: a.label, value: a.value, color: ["#0ca30c", "#b7791f", "#e94a27", "#c2410c", "#7f1d1d"][k] }))} format={inrCompact} />
        </Section>
      </div>
    </>
  );
}
