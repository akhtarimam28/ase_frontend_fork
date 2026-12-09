"use client";

import { useMemo, useState } from "react";
import { RiPrinterLine, RiSparkling2Line, RiUserAddLine } from "@remixicon/react";
import AdminHero from "../../components/AdminHero";
import { ChartCard, LineChart, SERIES, StatTile } from "../../components/charts";
import { toast } from "../../components/ui";
import { askCopilot } from "../../components/CopilotDrawer";
import * as calc from "../../../lib/solar/calc";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const hourLabel = (h: number) => (h === 0 ? "12a" : h < 12 ? `${h}a` : h === 12 ? "12p" : `${h - 12}p`);

export default function BillAnalysis() {
  const [b, setB] = useState({ units: 600, bill: 4500, fixed: 150, sanctioned: 5, preset: "home", paste: "", name: "", phone: "" });
  const [kwPick, setKwPick] = useState<number | null>(null);
  const set = (k: keyof typeof b) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setB((x) => ({ ...x, [k]: e.target.type === "number" ? Number(e.target.value) : e.target.value }));

  const bill = useMemo(() => calc.billAnalysis({ monthlyUnits: b.units, monthlyBill: b.bill, fixedCharge: b.fixed, sanctionedKw: b.sanctioned || undefined }), [b.units, b.bill, b.fixed, b.sanctioned]);
  const parsed = b.paste.trim() ? calc.parseIntervals(b.paste) : null;
  const weights = parsed?.weights ?? calc.LOAD_PRESETS[b.preset].weights;
  const load = useMemo(() => calc.loadFromWeights(weights, b.units), [weights, b.units]);
  const sizes = useMemo(() => {
    const billKw = "suggested_kw" in bill ? Number(bill.suggested_kw) : 3;
    return [
      { id: "zero", label: "Zero-export", kw: calc.largestSize(load, 98), note: "All solar used on-site — best where export isn't paid" },
      { id: "balanced", label: "Balanced", kw: calc.largestSize(load, 70), note: "≥70% self-use, good payback" },
      { id: "bill", label: "Bill-based (net metering)", kw: billKw, note: "Covers the yearly bill with net metering" },
    ].map((s) => ({ ...s, fit: calc.fitSolar(load, s.kw) }));
  }, [load, bill]);
  const chosen = kwPick ?? sizes[2].kw;
  const solar = calc.solarCurve(chosen);
  const daytime = Math.round((load.slice(6, 18).reduce((x, y) => x + y, 0) / Math.max(0.01, load.reduce((x, y) => x + y, 0))) * 100);

  async function saveLead() {
    if (!b.name.trim() || b.phone.replace(/\D/g, "").length < 10) return toast("Enter customer name and 10-digit phone", "error");
    const r = await fetch("/api/leads", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: b.name.trim(), phone: b.phone.trim(), monthlyUnits: b.units, monthlyBill: b.bill, requiredKW: chosen, source: "call", requirement: `${chosen} kW — from bill analysis (${b.units} units/month)` }),
    });
    const d = await r.json().catch(() => ({}));
    if (r.ok) toast(`Lead created${d.lead?.leadNo ? ` — ${d.lead.leadNo}` : ""}`);
    else toast(d.error ?? (r.status === 401 ? "Log in to the CRM first" : "Could not save"), "error");
  }

  const input = "mt-1 w-full rounded-lg border border-black/10 px-3 py-2 text-sm text-foreground outline-none focus:border-brand-red";
  return (
    <div className="min-h-screen pb-16">
      <AdminHero eyebrow="Toolbox · Bill & load" title="Bill & load analysis" subtitle="Bill se system size, savings aur payback — aur load curve vs solar se zero-export / balanced / bill-based size." image="/services/on-grid-solar-systems.webp"
        actions={<button type="button" onClick={() => window.print()} className="flex items-center gap-1.5 rounded-lg border border-white/40 px-4 py-2.5 text-sm text-white hover:bg-white/10 print:hidden"><RiPrinterLine className="h-4 w-4" /> Print report</button>} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:px-8">
        <aside className="space-y-4">
          <section className="rounded-2xl border border-black/5 bg-white p-5">
            <h3 className="font-display text-lg font-medium">Electricity bill</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-medium text-muted">
              <label>Units / month<input type="number" value={b.units} onChange={set("units")} className={input} /></label>
              <label>Bill amount ₹<input type="number" value={b.bill} onChange={set("bill")} className={input} /></label>
              <label>Fixed charge ₹<input type="number" value={b.fixed} onChange={set("fixed")} className={input} /></label>
              <label>Sanctioned load kW<input type="number" value={b.sanctioned} onChange={set("sanctioned")} className={input} /></label>
            </div>
          </section>
          <section className="rounded-2xl border border-black/5 bg-white p-5">
            <h3 className="font-display text-lg font-medium">Load pattern</h3>
            <select value={b.preset} onChange={set("preset")} className={input}>{Object.entries(calc.LOAD_PRESETS).map(([k, p]) => <option key={k} value={k}>{p.label}</option>)}</select>
            <label className="mt-3 block text-xs font-medium text-muted">Or paste meter interval data (24/48/96 values)
              <textarea value={b.paste} onChange={set("paste")} rows={3} className={`${input} font-mono text-xs`} placeholder="0.4, 0.4, 0.3, …" />
            </label>
            {parsed?.error && <p className="mt-1 text-xs text-red-600">{parsed.error}</p>}
            <p className="mt-2 text-xs text-muted">Daytime share of load: <b className="text-foreground">{daytime}%</b></p>
          </section>
          <section className="rounded-2xl border border-black/5 bg-white p-5 print:hidden">
            <h3 className="font-display text-lg font-medium">Save as lead</h3>
            <input value={b.name} onChange={set("name")} placeholder="Customer name" className={input} />
            <input value={b.phone} onChange={set("phone")} placeholder="Mobile number" className={input} />
            <button type="button" onClick={saveLead} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white"><RiUserAddLine className="h-4 w-4" /> Create lead with {chosen} kW</button>
          </section>
        </aside>

        <div className="min-w-0 space-y-6">
          {"error" in bill ? <p className="text-sm text-red-600">{String(bill.error)}</p> : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatTile label="Effective tariff" value={`₹${bill.effective_tariff}`} hint="per unit" />
                <StatTile label="Suggested system" value={`${bill.suggested_kw} kW`} hint={bill.capped_by_sanctioned_load ? "capped by sanctioned load" : "from bill"} tone={bill.capped_by_sanctioned_load ? "alert" : undefined} />
                <StatTile label="Monthly saving" value={inr(Number(bill.monthly_saving))} hint={`${inr(Number(bill.annual_saving))} / year`} color={SERIES[2]} />
                <StatTile label="Bill after solar" value={inr(Number(bill.bill_after_solar))} hint={`was ${inr(b.bill)}`} />
              </div>
              {bill.note && <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">⚠ {String(bill.note)}</p>}
            </>
          )}

          <div className="grid gap-3 md:grid-cols-3">
            {sizes.map((s) => (
              <button key={s.id} type="button" onClick={() => setKwPick(s.kw)} className={`rounded-2xl border p-4 text-left transition ${chosen === s.kw ? "border-brand-red bg-surface-warm" : "border-black/5 bg-white hover:border-brand-red/40"}`}>
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{s.label}</span>
                <span className="mt-1 block font-display text-2xl font-medium text-foreground">{s.kw} kW</span>
                <span className="mt-1 block text-xs text-muted">{s.note}</span>
                <span className="mt-2 block text-xs text-foreground/80">Self-use {s.fit.usedPct}% · covers {s.fit.coveragePct}% of load · export {s.fit.exported} kWh/day</span>
              </button>
            ))}
          </div>

          <ChartCard
            eyebrow={`Typical day · ${chosen} kW`}
            title="Load vs solar generation"
            legend={[{ label: "Load (kWh)", color: SERIES[1] }, { label: "Solar (kWh)", color: SERIES[3] }]}
            table={{ head: ["Hour", "Load kWh", "Solar kWh", "Used on-site"], rows: calc.HOURS.map((h) => [hourLabel(h), load[h].toFixed(2), solar[h].toFixed(2), Math.min(load[h], solar[h]).toFixed(2)]) }}
            action={<button type="button" onClick={() => askCopilot(`Bill analysis: ${b.units} units/month, bill ₹${b.bill}, sanctioned ${b.sanctioned} kW, load pattern ${calc.LOAD_PRESETS[b.preset].label}, daytime share ${daytime}%. Options: ${sizes.map((s) => `${s.label} ${s.kw} kW (self-use ${s.fit.usedPct}%)`).join("; ")}. Client ko kaunsa size recommend karun aur kyun? Ek WhatsApp message bhi do.`)} className="flex items-center gap-1 rounded-full border border-black/10 px-3 py-1 text-xs text-muted hover:border-brand-red hover:text-brand-red"><RiSparkling2Line className="h-3.5 w-3.5" /> Recommend</button>}
          >
            <LineChart labels={calc.HOURS.map(hourLabel)} series={[{ name: "Load", data: load.map((x) => +x.toFixed(2)), color: SERIES[1] }, { name: "Solar", data: solar.map((x) => +x.toFixed(2)), color: SERIES[3] }]} format={(x) => x.toFixed(1)} />
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
