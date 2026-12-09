"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RiAddLine, RiCheckLine, RiPrinterLine, RiWhatsappLine } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { toast } from "../components/ui";
import { loadPricing, pricingSnapshot } from "../pricing/load";
import * as calc from "../../lib/solar/calc";

type Opt = { id: string; name: string; systemType: "ongrid" | "hybrid" | "offgrid"; batteryKwh: number };
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function Proposal() {
  const [client, setClient] = useState({ name: "", phone: "", address: "", leadId: "" });
  const [kw, setKw] = useState(5);
  const [phase, setPhase] = useState<1 | 3>(1);
  const [tariff, setTariff] = useState(7);
  const [subsidy, setSubsidy] = useState(0);
  const [loan, setLoan] = useState({ pct: 0, rate: 9.5, years: 5 });
  const [opts, setOpts] = useState<Opt[]>([
    { id: "a", name: "On-grid (net metering)", systemType: "ongrid", batteryKwh: 0 },
    { id: "b", name: "Hybrid with backup", systemType: "hybrid", batteryKwh: 5.12 },
    { id: "c", name: "Hybrid, longer backup", systemType: "hybrid", batteryKwh: 11.8 },
  ]);
  const [chosen, setChosen] = useState("b");
  const [prices, setPrices] = useState<calc.PriceRow[]>([]);
  const [created, setCreated] = useState<{ docNo?: string; href?: string } | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read this browser's price lists after mount
    setPrices(pricingSnapshot(loadPricing()).lines.flatMap((l) => l.rows.map((r) => ({ ...r, line: l.label, gst: l.gst }))));
    const p = new URLSearchParams(window.location.search);
    if (p.get("name")) setClient((c) => ({ ...c, name: p.get("name") ?? "", phone: p.get("phone") ?? "", leadId: p.get("lead") ?? "" }));
    if (p.get("kw")) setKw(Number(p.get("kw")) || 5);
  }, []);

  const results = useMemo(
    () =>
      opts.map((o) => {
        const bom = calc.buildBom({ kw, systemType: o.systemType, phase, batteryKwh: o.batteryKwh || undefined, prices });
        const total = bom.client_incl_gst;
        // Savings/payback only on a complete price — a partial total would mislead the client.
        const nums = total && !bom.missing_rates.length ? calc.proposalNumbers({ kw, systemCost: total, tariff, subsidy: o.systemType === "ongrid" || o.systemType === "hybrid" ? subsidy : 0, loanPct: loan.pct, ratePct: loan.rate, tenureYears: loan.years }) : null;
        return { o, bom, total, nums };
      }),
    [opts, kw, phase, prices, tariff, subsidy, loan],
  );
  const pick = results.find((r) => r.o.id === chosen) ?? results[0];

  async function createQuote() {
    if (!client.name.trim()) return toast("Enter the client name", "error");
    if (pick.bom.missing_rates.length) return toast("Fill missing rates in Pricing → BOS & Services Rate Card first", "error");
    const items = pick.bom.items.filter((i) => i.client).map((i) => ({ description: i.item, qty: i.qty, rate: Math.round(i.client!), gstRate: i.gstRate, unit: i.unit }));
    const r = await fetch("/api/sales-docs", {
      method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "quotation", items, customer: { name: client.name, phone: client.phone || undefined, billingAddress: client.address || undefined, state: "Jharkhand" }, lead: client.leadId || undefined, notes: `${kw} kW ${pick.o.name}${pick.bom.combo_warranty?.startsWith("10") ? " · 10-year warranty on inverter + battery" : ""}`, validTill: new Date(Date.now() + 7 * 864e5).toISOString() }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return toast(d.error ?? (r.status === 401 ? "Log in to the CRM first" : "Could not create"), "error");
    setCreated({ docNo: d.doc?.docNo, href: d.doc?._id ? `/admin/erp/sales/quotations/${d.doc._id}` : undefined });
    toast(`Quotation ${d.doc?.docNo ?? ""} created`);
  }

  const wa = `Namaste ${client.name.split(" ")[0] || ""} ji 🙏\n${kw} kW ${pick.o.name} ka proposal:\n• Price: ${inr(pick.total)} (incl. GST)${subsidy ? `\n• Subsidy (if eligible): ${inr(subsidy)}` : ""}\n• Saving: ~${inr(pick.nums?.year1_savings ?? 0)} per year · payback ~${pick.nums?.payback_years ?? "—"} years${pick.bom.combo_warranty?.startsWith("10") ? "\n• 10-year warranty on inverter + battery" : ""}${created?.docNo ? `\nQuotation no. ${created.docNo}` : ""}\nKoi sawal ho to batayein.`;
  const field = "mt-1 w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red";

  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Money · Quotation Pro" title="Proposal builder" subtitle="2–3 options side by side — price incl. GST, subsidy, EMI, payback and 25-year savings — then create the quotation in one tap." image="/services/residential-solar-solutions.webp"
        actions={<button type="button" onClick={() => window.print()} className="flex items-center gap-1.5 rounded-lg border border-white/40 px-4 py-2.5 text-sm text-white hover:bg-white/10 print:hidden"><RiPrinterLine className="h-4 w-4" /> Print proposal</button>} />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <section className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 print:hidden">
          <label className="text-xs text-muted">Client name<input value={client.name} onChange={(e) => setClient({ ...client, name: e.target.value })} className={field} /></label>
          <label className="text-xs text-muted">Phone<input value={client.phone} onChange={(e) => setClient({ ...client, phone: e.target.value })} className={field} /></label>
          <label className="text-xs text-muted lg:col-span-2">Site address<input value={client.address} onChange={(e) => setClient({ ...client, address: e.target.value })} className={field} /></label>
          <label className="text-xs text-muted">System kW<input type="number" step="any" value={kw} onChange={(e) => setKw(Number(e.target.value))} className={field} /></label>
          <label className="text-xs text-muted">Phase<select value={phase} onChange={(e) => setPhase(Number(e.target.value) as 1 | 3)} className={field}><option value={1}>Single</option><option value={3}>Three</option></select></label>
          <label className="text-xs text-muted">Tariff ₹/unit<input type="number" step="any" value={tariff} onChange={(e) => setTariff(Number(e.target.value))} className={field} /></label>
          <label className="text-xs text-muted">Subsidy ₹ (enter verified amount)<input type="number" value={subsidy} onChange={(e) => setSubsidy(Number(e.target.value))} className={field} /></label>
          <label className="text-xs text-muted">Loan % of net<input type="number" value={loan.pct} onChange={(e) => setLoan({ ...loan, pct: Number(e.target.value) })} className={field} /></label>
          <label className="text-xs text-muted">Interest %<input type="number" step="any" value={loan.rate} onChange={(e) => setLoan({ ...loan, rate: Number(e.target.value) })} className={field} /></label>
          <label className="text-xs text-muted">Tenure (years)<input type="number" value={loan.years} onChange={(e) => setLoan({ ...loan, years: Number(e.target.value) })} className={field} /></label>
        </section>

        <div className="grid gap-4 lg:grid-cols-3">
          {results.map(({ o, bom, total, nums }) => (
            <section key={o.id} onClick={() => setChosen(o.id)} className={`cursor-pointer rounded-2xl border-2 bg-white p-5 transition ${chosen === o.id ? "border-brand-red shadow-[0_10px_40px_rgba(233,74,39,0.15)]" : "border-transparent hover:border-black/10"}`}>
              <div className="flex items-start justify-between gap-2">
                <input value={o.name} onClick={(e) => e.stopPropagation()} onChange={(e) => setOpts((xs) => xs.map((x) => (x.id === o.id ? { ...x, name: e.target.value } : x)))} className="min-w-0 flex-1 bg-transparent font-display text-xl font-medium outline-none" />
                {chosen === o.id && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-white"><RiCheckLine className="h-4 w-4" /></span>}
              </div>
              <div className="mt-2 flex gap-2 text-xs print:hidden" onClick={(e) => e.stopPropagation()}>
                <select value={o.systemType} onChange={(e) => setOpts((xs) => xs.map((x) => (x.id === o.id ? { ...x, systemType: e.target.value as Opt["systemType"] } : x)))} className="rounded-lg border border-black/10 px-2 py-1"><option value="ongrid">On-grid</option><option value="hybrid">Hybrid</option><option value="offgrid">Off-grid</option></select>
                {o.systemType !== "ongrid" && <label className="flex items-center gap-1">Battery<input type="number" step="any" value={o.batteryKwh} onChange={(e) => setOpts((xs) => xs.map((x) => (x.id === o.id ? { ...x, batteryKwh: Number(e.target.value) } : x)))} className="w-16 rounded-lg border border-black/10 px-2 py-1" /> kWh</label>}
              </div>
              <p className="mt-4 font-display text-3xl font-medium tabular-nums text-foreground">{total ? inr(total) : "—"}</p>
              <p className="text-xs text-muted">{bom.missing_rates.length ? <b className="text-amber-700">Partial — priced lines only · </b> : null}incl. GST{subsidy && o.systemType !== "offgrid" && total ? ` · after subsidy ${inr(total - subsidy)}` : ""}</p>
              {bom.combo_warranty && <p className={`mt-2 rounded-lg px-2 py-1 text-xs ${bom.combo_warranty.startsWith("10") ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-800"}`}>{bom.combo_warranty}</p>}
              {nums && (
                <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  {[["Saving / year", inr(nums.year1_savings)], ["Payback", nums.payback_years ? `${nums.payback_years} yrs` : "—"], ["25-yr saving", inr(nums.savings_25y)], ["ROI 25 yr", `${nums.roi_25y_pct}%`], ...(nums.emi ? [["EMI", `${inr(nums.emi)}/mo`], ["Loan", inr(nums.loan_amount ?? 0)]] : [])].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-surface px-3 py-2"><dt className="text-xs text-muted">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>
                  ))}
                </dl>
              )}
              {bom.missing_rates.length > 0 && <p className="mt-3 text-xs text-amber-800">⚠ {bom.missing_rates.length} item rate(s) missing — <Link href="/admin/pricing?line=bos-rates" className="underline" onClick={(e) => e.stopPropagation()}>fill rate card</Link></p>}
              <details className="mt-3 text-xs" onClick={(e) => e.stopPropagation()}>
                <summary className="cursor-pointer text-muted">BOM ({bom.items.length} lines)</summary>
                <ul className="mt-2 space-y-1">{bom.items.map((i) => <li key={i.item} className="flex justify-between gap-2"><span className="truncate">{i.qty} {i.unit} · {i.item}</span><span className="shrink-0 tabular-nums">{i.client ? inr(i.client * i.qty) : <span className="text-amber-700">rate?</span>}</span></li>)}</ul>
              </details>
            </section>
          ))}
        </div>
        {opts.length < 3 && <button type="button" onClick={() => setOpts((xs) => [...xs, { id: String(Date.now()), name: "Option", systemType: "hybrid", batteryKwh: 5.12 }])} className="flex items-center gap-1 text-sm text-brand-red"><RiAddLine className="h-4 w-4" /> Add option</button>}

        <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-black/5 bg-white p-5 print:hidden">
          <button type="button" onClick={createQuote} className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">Create quotation — {pick.o.name}</button>
          {created?.href && <Link href={created.href} className="text-sm font-medium text-brand-red underline">Open {created.docNo} →</Link>}
          {client.phone && <a href={`https://wa.me/91${client.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(wa)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white"><RiWhatsappLine className="h-4 w-4" /> Send proposal on WhatsApp</a>}
          <p className="w-full text-xs text-muted">Client messages never show your cost or supplier names. Subsidy is shown only as you enter it — confirm current rules before promising.</p>
        </section>
      </div>
    </div>
  );
}
