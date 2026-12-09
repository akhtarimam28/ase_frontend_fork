"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RiAddLine, RiCheckLine, RiDeleteBinLine, RiWhatsappLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { BarChart, ChartCard, Donut, HBarChart, SERIES, StatTile, inrCompact } from "../components/charts";
import { EmptyState, PageSkeleton, toast } from "../components/ui";
import { fetchSummary, getJson, inr, type Summary } from "../lib/ops";

type Doc = { _id: string; docNo: string; date: string; customer?: { name?: string; phone?: string }; total: number; amountPaid: number; amountCredited?: number; status: string };
type Expense = { _id: string; date: string; description: string; vendor?: string; category: string; amount: number; gst: number; status: "paid" | "payable"; dueDate?: string; project?: { projectNo?: string } };
type Profit = { id: string; projectNo: string; customer?: string; kw?: number; stage: string; revenue: number; cost: number; profit: number; margin_pct: number | null; final: boolean };

const TABS = ["Receivables", "Expenses & payables", "Project profit", "GST & P&L"] as const;
const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" });

async function call(path: string, method: string, body?: unknown) {
  const r = await fetch(`/api${path}`, { method, credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error ?? "Failed");
  return d;
}

export default function Accounts() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Receivables");
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [exps, setExps] = useState<Expense[]>([]);
  const [cats, setCats] = useState<string[]>([]);
  const [profit, setProfit] = useState<Profit[]>([]);
  const [months, setMonths] = useState<{ label: string; s: Summary | null }[]>([]);
  const [authed, setAuthed] = useState(true);
  const [now, setNow] = useState(0);
  const [form, setForm] = useState({ description: "", vendor: "", amount: "", gst: "", category: "", status: "paid", dueDate: "" });

  const load = useCallback(async () => {
    const [d, e, p] = await Promise.all([
      getJson<{ docs: Doc[] }>("/sales-docs?type=invoice&status=issued,partially_paid,paid"),
      getJson<{ expenses: Expense[]; categories: string[] }>("/expenses"),
      getJson<{ projects: Profit[] }>("/reports/project-profit"),
    ]);
    if (!d) return setAuthed(false), setDocs([]);
    setDocs(d.docs);
    setExps(e?.expenses ?? []);
    setCats(e?.categories ?? []);
    setProfit(p?.projects ?? []);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    setNow(Date.now());
    load();
    const base = new Date();
    Promise.all(
      Array.from({ length: 6 }, (_, i) => {
        const from = new Date(base.getFullYear(), base.getMonth() - (5 - i), 1);
        const to = new Date(base.getFullYear(), base.getMonth() - (5 - i) + 1, 0, 23, 59, 59);
        return fetchSummary(from, to).then((s) => ({ label: from.toLocaleDateString("en-IN", { month: "short" }), s }));
      }),
    ).then(setMonths);
  }, [load]);

  const open = useMemo(() => (docs ?? []).map((d) => ({ ...d, balance: Math.max(0, d.total - d.amountPaid - (d.amountCredited ?? 0)), age: now ? Math.floor((now - new Date(d.date).getTime()) / 864e5) : 0 })).filter((d) => d.balance > 0.5), [docs, now]);
  const buckets = [
    { label: "0–30 days", min: 0, max: 30, color: "#0ca30c" },
    { label: "31–60 days", min: 31, max: 60, color: SERIES[3] },
    { label: "61–90 days", min: 61, max: 90, color: SERIES[0] },
    { label: "90+ days", min: 91, max: 1e9, color: "#7f1d1d" },
  ].map((b) => ({ ...b, value: open.filter((d) => d.age >= b.min && d.age <= b.max).reduce((t, d) => t + d.balance, 0) }));
  const payables = exps.filter((e) => e.status === "payable");

  async function addExpense(e: React.FormEvent) {
    e.preventDefault();
    try {
      await call("/expenses", "POST", { description: form.description, vendor: form.vendor || undefined, amount: Number(form.amount), gst: Number(form.gst) || 0, category: form.category || undefined, status: form.status, dueDate: form.dueDate || undefined });
      setForm({ description: "", vendor: "", amount: "", gst: "", category: "", status: "paid", dueDate: "" });
      toast("Expense added");
      load();
    } catch (err) {
      toast((err as Error).message, "error");
    }
  }
  async function suggest(text: string) {
    if (text.length < 3 || form.category) return;
    const r = await getJson<{ category: string }>(`/expenses/suggest?text=${encodeURIComponent(text)}`);
    if (r && r.category !== "Uncategorised") setForm((f) => ({ ...f, category: f.category || r.category }));
  }

  const input = "rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red";
  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Admin panel · Money" title="Accounting & GST" subtitle="Invoices, receivables, expenses & payables, project profit and GST — first-draft helper; your CA's books stay the record." image="/services/industrial-solar-solutions.webp"
        actions={<Link href="/admin/erp/sales/invoices" className="rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">Invoices →</Link>} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="-mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1">
          {TABS.map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm ${tab === t ? "bg-foreground text-white" : "bg-white text-foreground/80 hover:bg-black/5"}`}>{t}</button>)}
        </div>
        {!docs ? <PageSkeleton /> : !authed ? (
          <EmptyState title="Log in to the CRM as admin" hint="Accounts are built from invoices, payments and expenses." action={<Link href="/admin/crm/login" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Log in</Link>} />
        ) : tab === "Receivables" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <StatTile label="Total receivable" value={inrCompact(open.reduce((t, d) => t + d.balance, 0))} hint={`${open.length} open invoices`} />
              <StatTile label="Overdue 30+ days" value={inrCompact(buckets.slice(1).reduce((t, b) => t + b.value, 0))} tone={buckets.slice(1).some((b) => b.value) ? "alert" : undefined} />
              <StatTile label="Oldest" value={open.length ? `${Math.max(...open.map((d) => d.age))} days` : "—"} />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <ChartCard eyebrow="By age" title="Receivable aging" table={{ head: ["Bucket", "Amount"], rows: buckets.map((b) => [b.label, inr(b.value)]) }}>
                <Donut parts={buckets.map((b) => ({ label: b.label, value: b.value, color: b.color }))} format={inrCompact} />
              </ChartCard>
              <section className="rounded-2xl border border-black/5 bg-white p-5">
                <h3 className="font-display text-xl font-medium">Collect these</h3>
                {open.length === 0 ? <p className="mt-2 text-sm text-muted">Nothing outstanding 🎉</p> : (
                  <ul className="mt-3 divide-y divide-black/5">
                    {[...open].sort((a, b) => b.age - a.age).map((d) => (
                      <li key={d._id} className="flex flex-wrap items-center gap-3 py-2.5 text-sm">
                        <span className="min-w-0 flex-1"><span className="font-medium text-foreground">{d.customer?.name ?? "—"}</span> <span className="text-muted">· {d.docNo} · {day(d.date)}</span></span>
                        <span className={`rounded-full px-2 py-0.5 text-xs ${d.age > 60 ? "bg-red-100 text-red-700" : d.age > 30 ? "bg-amber-100 text-amber-800" : "bg-surface text-muted"}`}>{d.age} d</span>
                        <span className="w-28 text-right font-medium tabular-nums">{inr(d.balance)}</span>
                        {d.customer?.phone && <a href={`https://wa.me/91${d.customer.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(`Namaste ${d.customer.name?.split(" ")[0] ?? ""} ji 🙏\nInvoice ${d.docNo} ka balance ${inr(d.balance)} pending hai. Jab convenient ho, payment kar dijiye. Dhanyavaad!`)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white"><RiWhatsappLine className="h-3.5 w-3.5" /> Remind</a>}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>
        ) : tab === "Expenses & payables" ? (
          <div className="space-y-6">
            <form onSubmit={addExpense} className="grid gap-2 rounded-2xl border border-black/5 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1.2fr_1fr_auto]">
              <input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} onBlur={(e) => suggest(e.target.value)} placeholder="Description (e.g. Truck freight Ranchi site)" className={input} />
              <input value={form.vendor} onChange={(e) => setForm({ ...form, vendor: e.target.value })} placeholder="Vendor" className={input} />
              <input required type="number" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount ex-GST" className={input} />
              <input type="number" step="any" value={form.gst} onChange={(e) => setForm({ ...form, gst: e.target.value })} placeholder="GST ₹" className={input} />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}><option value="">Auto category</option>{cats.map((c) => <option key={c}>{c}</option>)}</select>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={input}><option value="paid">Paid</option><option value="payable">Payable (unpaid)</option></select>
              <button type="submit" className="flex items-center justify-center gap-1 rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white"><RiAddLine className="h-4 w-4" /> Add</button>
              {form.status === "payable" && <label className="text-xs text-muted sm:col-span-2">Due date <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className={`${input} ml-2`} /></label>}
            </form>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatTile label="Expenses (all)" value={inrCompact(exps.reduce((t, e) => t + e.amount, 0))} hint={`${exps.length} entries`} />
              <StatTile label="Payables open" value={inrCompact(payables.reduce((t, e) => t + e.amount + e.gst, 0))} hint={`${payables.length} unpaid`} tone={payables.some((p) => p.dueDate && now && new Date(p.dueDate).getTime() < now) ? "alert" : undefined} />
              <StatTile label="Input GST" value={inrCompact(exps.reduce((t, e) => t + e.gst, 0))} />
            </div>
            <section className="overflow-x-auto rounded-2xl border border-black/5 bg-white">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-surface text-xs text-muted"><tr>{["Date", "Description", "Category", "Amount", "GST", "Status", ""].map((h) => <th key={h} className="px-4 py-2.5 font-medium">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-black/5">
                  {exps.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-muted">No expenses yet.</td></tr>}
                  {exps.map((e) => (
                    <tr key={e._id}>
                      <td className="px-4 py-2.5 text-muted">{day(e.date)}</td>
                      <td className="px-4 py-2.5"><span className="text-foreground">{e.description}</span>{e.vendor && <span className="text-muted"> · {e.vendor}</span>}</td>
                      <td className="px-4 py-2.5"><span className="rounded-full bg-surface px-2 py-0.5 text-xs">{e.category}</span></td>
                      <td className="px-4 py-2.5 tabular-nums">{inr(e.amount)}</td>
                      <td className="px-4 py-2.5 tabular-nums text-muted">{inr(e.gst)}</td>
                      <td className="px-4 py-2.5">{e.status === "payable" ? <button type="button" onClick={() => call(`/expenses/${e._id}`, "PATCH", { status: "paid" }).then(() => { toast("Marked paid"); load(); }, (x) => toast(x.message, "error"))} className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800 hover:bg-amber-200"><RiCheckLine className="h-3 w-3" /> Mark paid{e.dueDate ? ` · due ${day(e.dueDate)}` : ""}</button> : <span className="text-xs text-green-700">Paid</span>}</td>
                      <td className="px-4 py-2.5"><button type="button" aria-label="Delete" onClick={() => call(`/expenses/${e._id}`, "DELETE").then(() => { toast("Deleted"); load(); }, (x) => toast(x.message, "error"))} className="text-muted hover:text-red-600"><RiDeleteBinLine className="h-4 w-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        ) : tab === "Project profit" ? (
          profit.length === 0 ? <EmptyState title="No projects yet" hint="Won leads become projects; book expenses to a project to see its actual profit." /> : (
            <div className="space-y-6">
              <ChartCard eyebrow="Revenue − booked cost" title="Profit by project" table={{ head: ["Project", "Customer", "Revenue", "Cost", "Profit", "Margin"], rows: profit.map((p) => [p.projectNo, p.customer ?? "", inr(p.revenue), inr(p.cost), inr(p.profit), p.margin_pct === null ? "—" : `${p.margin_pct}%`]) }}>
                <HBarChart rows={profit.map((p) => ({ label: `${p.projectNo} ${p.customer ?? ""}`, value: Math.max(0, p.profit), sub: `${p.margin_pct ?? "—"}% margin${p.final ? "" : " (in progress)"}`, color: (p.margin_pct ?? 0) < 8 ? SERIES[0] : "#0ca30c" }))} format={inrCompact} />
              </ChartCard>
              <p className="text-xs text-muted">Margins under 8% are flagged red. In-progress projects show a forecast until all costs are booked.</p>
            </div>
          )
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-2">
              <ChartCard eyebrow="Last 6 months" title="Collections vs expenses" legend={[{ label: "Collections", color: "#0ca30c" }]} table={{ head: ["Month", "Collections", "Expenses", "Net"], rows: months.map((m) => [m.label, inr(m.s?.collections ?? 0), inr(m.s?.expenses.total ?? 0), inr((m.s?.collections ?? 0) - (m.s?.expenses.total ?? 0))]) }}>
                <BarChart labels={months.map((m) => m.label)} data={months.map((m) => (m.s?.collections ?? 0) - (m.s?.expenses.total ?? 0))} format={inrCompact} color="#0ca30c" />
                <p className="mt-2 text-xs text-muted">Bars show net (collections − expenses) per month.</p>
              </ChartCard>
              <ChartCard eyebrow="Indicative" title="GST: output vs input" table={{ head: ["Month", "Output GST", "Input GST", "Net payable"], rows: months.map((m) => [m.label, inr(m.s?.invoiced.gst_output ?? 0), inr(m.s?.expenses.gst_input ?? 0), inr(Math.max(0, (m.s?.invoiced.gst_output ?? 0) - (m.s?.expenses.gst_input ?? 0)))]) }}>
                <BarChart labels={months.map((m) => m.label)} data={months.map((m) => Math.max(0, (m.s?.invoiced.gst_output ?? 0) - (m.s?.expenses.gst_input ?? 0)))} format={inrCompact} color={SERIES[1]} />
                <p className="mt-2 text-xs text-muted">Net GST payable = output on invoices − input on booked expenses. Confirm with your CA before filing.</p>
              </ChartCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
