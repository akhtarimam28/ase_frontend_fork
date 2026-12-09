"use client";

import Link from "next/link";
import { ChartCard, Donut, HBarChart, SERIES, StatTile, inrCompact } from "../components/charts";
import { PageSkeleton } from "../components/ui";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../crm/lib/api";
import { card, inr } from "../crm/lib/constants";
import { ErrorText, PageHeader } from "../crm/components/ui";
import { useCurrentUser } from "../crm/components/CrmShell";
import { PROJECT_STAGES } from "./lib/constants";
import type { ErpSummary } from "./lib/types";
import { Stat } from "./components/ui";

export default function Dashboard() {
  const me = useCurrentUser();
  const router = useRouter();
  const [data, setData] = useState<ErpSummary | null>(null);
  const [trend, setTrend] = useState<{ revenue: number; kwCommissioned: number }[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Sales reps only have access to their projects.
    if (me.role !== "admin") return router.replace("/admin/erp/projects");
    api<ErpSummary>("/erp/summary").then(setData).catch((e) => setError(e.message));
    fetch("/api/analytics?months=6", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.trend && setTrend(d.trend))
      .catch(() => {});
  }, [me.role, router]);

  if (error) return <ErrorText error={error} />;
  if (!data) return <PageSkeleton />;

  const active = PROJECT_STAGES.filter((s) => s.value !== "closed").reduce((n, s) => n + (data.projectsByStage[s.value]?.count ?? 0), 0);

  const due = Math.max(0, data.receivable.amount - data.overdue.amount);
  return (
    <>
      <PageHeader title="ERP dashboard" subtitle="Projects, stock, purchasing and receivables at a glance" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/erp/projects"><StatTile label="Active projects" value={active} spark={trend?.map((t) => t.kwCommissioned)} color={SERIES[3]} hint="kW commissioned trend" /></Link>
        <Link href="/admin/erp/sales/invoices"><StatTile label="Receivable" value={inrCompact(data.receivable.amount)} hint={`${data.receivable.count} open invoices`} color={SERIES[1]} /></Link>
        <Link href="/admin/erp/payments"><StatTile label="Overdue" value={inrCompact(data.overdue.amount)} hint={`${data.overdue.count} invoices past due`} tone={data.overdue.count ? "alert" : undefined} /></Link>
        <Link href="/admin/erp/payments"><StatTile label="Collected this month" value={inrCompact(data.collectedThisMonth)} spark={trend?.map((t) => t.revenue)} color={SERIES[2]} /></Link>
        <Link href="/admin/erp/inventory"><StatTile label="Stock value" value={inrCompact(data.stockValue)} hint="at purchase price" /></Link>
        <Link href="/admin/erp/inventory?low=1"><StatTile label="Low stock items" value={data.lowStock} tone={data.lowStock ? "alert" : undefined} hint="at or below reorder level" /></Link>
        <Link href="/admin/erp/purchase/orders"><StatTile label="Open purchase orders" value={data.openPOs.count} hint={inr(data.openPOs.value)} /></Link>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ChartCard
          eyebrow="Execution"
          title="Projects by stage"
          action={<Link href="/admin/erp/projects" className="text-sm text-brand-red hover:underline">All projects →</Link>}
          table={{ head: ["Stage", "Projects", "kW"], rows: PROJECT_STAGES.map((st) => [st.label, data.projectsByStage[st.value]?.count ?? 0, data.projectsByStage[st.value]?.kw ?? 0]) }}
        >
          <HBarChart rows={PROJECT_STAGES.map((st) => ({ label: st.label, value: data.projectsByStage[st.value]?.count ?? 0, sub: `${data.projectsByStage[st.value]?.kw ?? 0} kW` }))} format={(n) => String(n)} />
        </ChartCard>
        <ChartCard eyebrow="Cash" title="Receivables" table={{ head: ["Bucket", "Amount"], rows: [["Not yet due", inr(due)], ["Overdue", inr(data.overdue.amount)]] }}>
          <Donut parts={[{ label: "Not yet due", value: due, color: "#0ca30c" }, { label: "Overdue", value: data.overdue.amount, color: "#e94a27" }]} format={inrCompact} />
        </ChartCard>
      </div>
    </>
  );
}
