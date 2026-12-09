"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "./lib/api";
import { STAGES, card, inr } from "./lib/constants";
import type { DashboardSummary } from "./lib/types";
import { useCurrentUser } from "./components/CrmShell";
import { ErrorText, PageHeader } from "./components/ui";
import { ChartCard, HBarChart, SERIES, StatTile, inrCompact } from "../components/charts";
import { PageSkeleton } from "../components/ui";

export default function Dashboard() {
  const me = useCurrentUser();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [trend, setTrend] = useState<{ leads: number; won: number }[] | null>(null);

  useEffect(() => {
    api<DashboardSummary>("/dashboard/summary").then(setData).catch((e) => setError(e.message));
    // Trend sparklines are admin-only data; plain fetch so a 403 doesn't redirect.
    if (me.role === "admin")
      fetch("/api/analytics?months=6", { credentials: "same-origin" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d?.trend && setTrend(d.trend))
        .catch(() => {});
  }, [me.role]);

  if (error) return <ErrorText error={error} />;
  if (!data) return <PageSkeleton />;

  const openStages = STAGES.filter((s) => s.value !== "won" && s.value !== "lost");
  const openCount = openStages.reduce((n, s) => n + (data.byStage[s.value]?.count ?? 0), 0);
  const pipelineValue = openStages.reduce((n, s) => n + (data.byStage[s.value]?.value ?? 0), 0);


  const spark = (k: "leads" | "won") => trend?.map((t) => t[k]);
  return (
    <>
      <PageHeader title="Dashboard" subtitle={`Namaste, ${me.name} — aaj ka kaam yahan se shuru karein`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Link href="/admin/crm/leads"><StatTile label="Open leads" value={openCount} spark={spark("leads")} /></Link>
        <Link href="/admin/crm/follow-ups"><StatTile label="Follow-ups today" value={data.dueToday} hint="Call these first" /></Link>
        <Link href="/admin/crm/follow-ups"><StatTile label="Overdue" value={data.overdue} tone={data.overdue > 0 ? "alert" : undefined} hint={data.overdue ? "Needs attention" : "All caught up"} /></Link>
        <Link href="/admin/crm/pipeline"><StatTile label="Pipeline value" value={inrCompact(pipelineValue)} color={SERIES[1]} /></Link>
        <StatTile label="Won this month" value={data.wonThisMonth.count} hint={inr(data.wonThisMonth.value)} spark={spark("won")} color={SERIES[2]} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ChartCard
          eyebrow="Pipeline"
          title="Leads by stage"
          action={<Link href="/admin/crm/pipeline" className="text-sm text-brand-red hover:underline">Open board →</Link>}
          table={{ head: ["Stage", "Leads", "Value"], rows: STAGES.map((st) => [st.label, data.byStage[st.value]?.count ?? 0, inr(data.byStage[st.value]?.value ?? 0)]) }}
        >
          <HBarChart
            rows={STAGES.map((st) => ({
              label: st.label,
              value: data.byStage[st.value]?.count ?? 0,
              sub: inr(data.byStage[st.value]?.value ?? 0),
              color: st.value === "won" ? SERIES[2] : st.value === "lost" ? "#9a9aa0" : SERIES[0],
            }))}
            format={(n) => String(n)}
          />
        </ChartCard>
        {me.role === "admin" && data.byRep.length > 0 ? (
          <ChartCard eyebrow="Team" title="Rep leaderboard" table={{ head: ["Rep", "Leads", "Won", "Conversion"], rows: data.byRep.map((r) => [r.name, r.total, r.won, r.total ? `${Math.round((r.won / r.total) * 100)}%` : "—"]) }}>
            <ol className="space-y-3">
              {[...data.byRep].sort((a, b) => b.won - a.won).map((r, n) => {
                const conv = r.total ? Math.round((r.won / r.total) * 100) : 0;
                return (
                  <li key={r._id ?? "none"} className="flex items-center gap-3 text-sm">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium ${n === 0 ? "bg-brand-red text-white" : "bg-surface text-muted"}`}>{n + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex justify-between gap-2"><span className="truncate font-medium text-foreground">{r.name}</span><span className="tabular-nums text-muted">{r.won}/{r.total} · {conv}%</span></span>
                      <span className="mt-1 block h-2 rounded-full bg-surface"><span className="block h-2 rounded-full bg-brand-red" style={{ width: `${conv}%` }} /></span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </ChartCard>
        ) : (
          <ChartCard eyebrow="Quick start" title="What to do now">
            <ul className="space-y-2 text-sm">
              <li><Link className="text-brand-red hover:underline" href="/admin/crm/follow-ups">→ Aaj ke follow-ups call karein</Link></li>
              <li><Link className="text-brand-red hover:underline" href="/admin/crm/leads">→ Nayi leads check karein</Link></li>
              <li><Link className="text-brand-red hover:underline" href="/admin/crm/quotations">→ Pending quotations follow up</Link></li>
            </ul>
          </ChartCard>
        )}
      </div>
    </>
  );
}
