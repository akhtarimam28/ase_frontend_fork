"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RiFileCopyLine, RiPrinterLine, RiWhatsappLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { ChartCard, Donut, HBarChart, SERIES, StatTile, inrCompact } from "../components/charts";
import { EmptyState, PageSkeleton, SectionTitle, toast } from "../components/ui";
import { PERIOD_LABEL, fetchSummary, inr, periodRange, reportText, sourceLabel, stageLabel, type Period, type Summary } from "../lib/ops";

export default function Reports() {
  const [period, setPeriod] = useState<Period>("week");
  const [data, setData] = useState<{ now: Summary | null; prev: Summary | null } | null>(null);

  useEffect(() => {
    let alive = true;
    const { from, to, prevFrom, prevTo } = periodRange(period);
    Promise.all([fetchSummary(from, to), fetchSummary(prevFrom, prevTo)]).then(([now, prev]) => alive && setData({ now, prev }));
    return () => {
      alive = false;
    };
  }, [period]);

  const s = data?.now;
  const p = data?.prev ?? null;
  const text = s ? reportText(period, s, p) : "";

  return (
    <div className="min-h-screen pb-16">
      <AdminHero
        eyebrow="Admin panel · Reports"
        title="Business reports"
        subtitle="Today, this week and this month — compared with the previous period. Copy or send on WhatsApp in one tap."
        image="/services/commercial-solar-solutions.webp"
        actions={
          <div className="flex rounded-full bg-white/15 p-1 backdrop-blur">
            {(["today", "week", "month"] as Period[]).map((x) => (
              <button key={x} type="button" onClick={() => { setData(null); setPeriod(x); }} className={`rounded-full px-4 py-2 text-sm font-medium transition ${period === x ? "bg-white text-foreground" : "text-white hover:bg-white/10"}`}>
                {PERIOD_LABEL[x]}
              </button>
            ))}
          </div>
        }
      />
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {!data ? (
          <PageSkeleton />
        ) : !s ? (
          <EmptyState title="Reports need the CRM login" hint="Log in to the CRM as admin — reports are built from leads, quotations, invoices, payments and expenses." action={<Link href="/admin/crm/login" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Log in</Link>} />
        ) : (
          <>
            <section>
              <SectionTitle
                eyebrow={`${new Date(s.range.from).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – ${new Date(s.range.to).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`}
                title={`${PERIOD_LABEL[period]} at a glance`}
                aside={
                  <div className="flex flex-wrap gap-2 print:hidden">
                    <button type="button" onClick={() => navigator.clipboard.writeText(text).then(() => toast("Report copied"), () => toast("Copy blocked", "error"))} className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm hover:border-brand-red"><RiFileCopyLine className="h-4 w-4" /> Copy</button>
                    <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"><RiWhatsappLine className="h-4 w-4" /> WhatsApp</a>
                    <button type="button" onClick={() => window.print()} className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm hover:border-brand-red"><RiPrinterLine className="h-4 w-4" /> Print</button>
                  </div>
                }
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatTile label="New leads" value={s.leads.new} now={s.leads.new} prev={p?.leads.new} hint={`${s.leads.hot} hot · ${s.leads.qualified} qualified`} />
                <StatTile label="Calls & messages" value={s.activity.calls + s.activity.whatsapp} now={s.activity.calls + s.activity.whatsapp} prev={p ? p.activity.calls + p.activity.whatsapp : undefined} hint={`${s.activity.calls} calls · ${s.activity.whatsapp} WhatsApp · ${s.activity.visits} visits`} />
                <StatTile label="Quotations" value={s.quotes.count} now={s.quotes.count} prev={p?.quotes.count} hint={inr(s.quotes.value)} />
                <StatTile label="Deals won" value={s.won.count} now={s.won.count} prev={p?.won.count} hint={inr(s.won.value)} color={SERIES[2]} />
                <StatTile label="Collections" value={inrCompact(s.collections)} now={s.collections} prev={p?.collections} color={SERIES[1]} />
                <StatTile label="Invoiced" value={inrCompact(s.invoiced.value)} hint={`${s.invoiced.count} invoices · GST ${inr(s.invoiced.gst_output)}`} />
                <StatTile label="Expenses" value={inrCompact(s.expenses.total)} now={s.expenses.total} prev={p?.expenses.total} hint={`Project ${inrCompact(s.expenses.project)} · Overhead ${inrCompact(s.expenses.overhead)}`} />
                <StatTile label="Open pipeline" value={inrCompact(s.pipeline.value)} hint={`${s.pipeline.open} leads · ${s.pipeline.stale} idle 7+ days`} tone={s.pipeline.stale ? "alert" : undefined} />
              </div>
            </section>

            <div className="grid gap-4 lg:grid-cols-2">
              <ChartCard eyebrow="Leads created this period" title="Sales funnel" table={{ head: ["Stage", "Leads", "From previous"], rows: s.funnel.map((f, i) => [stageLabel(f.stage), f.count, i && s.funnel[i - 1].count ? `${Math.round((f.count / s.funnel[i - 1].count) * 100)}%` : "—"]) }}>
                <HBarChart rows={s.funnel.filter((f) => f.stage !== "survey_done").map((f) => ({ label: stageLabel(f.stage), value: f.count, color: f.stage === "won" ? SERIES[2] : SERIES[0] }))} format={(n) => String(n)} />
              </ChartCard>
              <ChartCard eyebrow="Where leads came from" title="Lead sources" table={{ head: ["Source", "Leads", "Won", "Conversion", "Value"], rows: s.bySource.map((x) => [sourceLabel(x.source), x.leads, x.won, x.leads ? `${Math.round((x.won / x.leads) * 100)}%` : "—", inr(x.value)]) }}>
                {s.bySource.length ? <Donut parts={s.bySource.map((x) => ({ label: sourceLabel(x.source), value: x.leads }))} format={(n) => String(Math.round(n))} /> : <p className="text-sm text-muted">No new leads in this period.</p>}
              </ChartCard>
              <ChartCard eyebrow="All open leads, right now" title="Pipeline by stage" table={{ head: ["Stage", "Leads", "Value"], rows: s.pipeline.byStage.map((x) => [stageLabel(x.stage), x.count, inr(x.value)]) }}>
                <HBarChart rows={s.pipeline.byStage.map((x) => ({ label: stageLabel(x.stage), value: x.count, sub: inr(x.value) }))} format={(n) => String(n)} color={SERIES[1]} />
              </ChartCard>
              <ChartCard eyebrow="Money in vs out" title="Cash this period" table={{ head: ["Item", "Amount"], rows: [["Collections", inr(s.collections)], ["Expenses", inr(s.expenses.total)], ["Net", inr(s.collections - s.expenses.total)], ["GST output", inr(s.invoiced.gst_output)], ["GST input", inr(s.expenses.gst_input)], ["Payables open", inr(s.payables.total)]] }}>
                <HBarChart rows={[{ label: "Collections", value: s.collections, color: "#0ca30c" }, { label: "Expenses", value: s.expenses.total, color: SERIES[0] }, { label: "Payables open", value: s.payables.total, color: SERIES[3] }]} format={inrCompact} />
                <p className="mt-4 text-sm text-muted">Net cash: <b className={s.collections - s.expenses.total >= 0 ? "text-green-700" : "text-red-600"}>{inr(s.collections - s.expenses.total)}</b> · GST payable (approx.): <b className="text-foreground">{inr(Math.max(0, s.invoiced.gst_output - s.expenses.gst_input))}</b></p>
              </ChartCard>
            </div>

            <section className="rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-medium text-foreground">Report text</h3>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-surface p-4 text-sm text-foreground">{text}</pre>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
