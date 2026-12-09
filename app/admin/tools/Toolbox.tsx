"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RiSparkling2Line } from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import { remember } from "../components/ui";
import { askCopilot } from "../components/CopilotDrawer";
import * as calc from "../../lib/solar/calc";

type Field = { key: string; label: string; type?: "number" | "select" | "check" | "text"; options?: [string, string][]; def: string | number | boolean; hint?: string };
type Tool = { id: string; tab: string; title: string; intro: string; fields: Field[]; run: (v: Record<string, string | number | boolean>) => unknown };

const n = (v: unknown) => Number(v) || 0;
const TOOLS: Tool[] = [
  {
    id: "rows", tab: "Layout & spacing", title: "Row spacing (no shade 9 AM–3 PM)", intro: "Tilted rows ke beech kitni doori chahiye taaki winter solstice par bhi 9 se 3 baje shade na pade.",
    fields: [{ key: "latitude", label: "Latitude °", def: 23.35 }, { key: "tiltDeg", label: "Tilt °", def: 23 }, { key: "slopeLengthM", label: "Slope length (m)", def: 2.278, hint: "1 module portrait = 2.278 m" }],
    run: (v) => calc.rowSpacing({ latitude: n(v.latitude), tiltDeg: n(v.tiltDeg), slopeLengthM: n(v.slopeLengthM) }),
  },
  {
    id: "roof", tab: "Layout & spacing", title: "Roof layout", intro: "Chhat ki lambai-chaudai se kitne Vikram 600 Wp panel aur kitne kW aayenge.",
    fields: [{ key: "roofLengthM", label: "Roof length E–W (m)", def: 12 }, { key: "roofWidthM", label: "Roof depth N–S (m)", def: 8 }, { key: "setbackM", label: "Setback (m)", def: 0.6 }, { key: "obstructionPct", label: "Obstructions %", def: 10 }, { key: "tiltDeg", label: "Tilt °", def: 23 }, { key: "flush", label: "Flush mounted (tin shed)", type: "check", def: false }],
    run: (v) => calc.roofLayout({ roofLengthM: n(v.roofLengthM), roofWidthM: n(v.roofWidthM), setbackM: n(v.setbackM), obstructionPct: n(v.obstructionPct), tiltDeg: n(v.tiltDeg), flush: Boolean(v.flush) }),
  },
  {
    id: "area", tab: "Layout & spacing", title: "Roof area → kW", intro: "Sirf area pata ho to quick estimate.",
    fields: [{ key: "areaSqft", label: "Shadow-free area (sq.ft)", def: 500 }, { key: "utilisation", label: "Usable fraction", def: 0.7 }],
    run: (v) => calc.roofToKw({ areaSqft: n(v.areaSqft), utilisation: n(v.utilisation) }),
  },
  {
    id: "tilt", tab: "Layout & spacing", title: "Tilt, orientation & shade loss", intro: "Galat direction ya shade se kitna generation loss hoga.",
    fields: [{ key: "tiltDeg", label: "Tilt °", def: 23 }, { key: "azimuthDeg", label: "Azimuth ° (180 = south)", def: 180 }, { key: "shadePct", label: "Shade %", def: 0 }],
    run: (v) => calc.tiltOrientation({ tiltDeg: n(v.tiltDeg), azimuthDeg: n(v.azimuthDeg), shadePct: n(v.shadePct) }),
  },
  {
    id: "strings", tab: "Strings", title: "String sizing", intro: "Modules per string aur strings — Voc cold aur Vmp hot ke saath inverter limits check.",
    fields: [{ key: "modules", label: "Modules (600 Wp)", def: 10 }, { key: "maxDcV", label: "Inverter max DC V", def: 500 }, { key: "mpptMin", label: "MPPT min V", def: 125 }, { key: "mpptMax", label: "MPPT max V", def: 425 }, { key: "mppts", label: "No. of MPPT", def: 2 }, { key: "tminC", label: "Site min temp °C", def: 5 }],
    run: (v) => calc.stringSizing({ modules: n(v.modules), tminC: n(v.tminC), inverter: { maxDcV: n(v.maxDcV), mpptMin: n(v.mpptMin), mpptMax: n(v.mpptMax), mppts: n(v.mppts) } }),
  },
  {
    id: "cable", tab: "Cables", title: "Cable size & voltage drop", intro: "Current aur length se copper cable size (DC ≤ 2%, AC ≤ 3% drop).",
    fields: [{ key: "current", label: "Current (A)", def: 13.54 }, { key: "lengthM", label: "One-way length (m)", def: 20 }, { key: "system", label: "System", type: "select", options: [["dc", "DC (string)"], ["ac1", "AC single phase"], ["ac3", "AC three phase"]], def: "dc" }, { key: "voltage", label: "Voltage", def: 222, hint: "String Vmp, 230 or 415" }],
    run: (v) => calc.cableSizing({ current: n(v.current), lengthM: n(v.lengthM), system: v.system as "dc" | "ac1" | "ac3", voltage: n(v.voltage) }),
  },
  {
    id: "prot", tab: "Cables", title: "Protection devices", intro: "DC fuse, SPD, MCB, RCCB, earthing aur LA ratings.",
    fields: [{ key: "kw", label: "Inverter kW", def: 5 }, { key: "phase", label: "Phase", type: "select", options: [["1", "Single phase"], ["3", "Three phase"]], def: "1" }],
    run: (v) => calc.protectionSizing({ kw: n(v.kw), phase: n(v.phase) as 1 | 3 }),
  },
  {
    id: "bank", tab: "Battery & off-grid", title: "Battery bank sizing", intro: "Daily energy aur backup days se battery bank (series × parallel) aur PV recharge.",
    fields: [{ key: "dailyKwh", label: "Backup energy per day (kWh)", def: 6 }, { key: "autonomyDays", label: "Autonomy days", def: 1 }, { key: "chemistry", label: "Chemistry", type: "select", options: [["lifepo4", "LiFePO4 (Deye LV)"], ["lead_acid", "Lead-acid tubular"]], def: "lifepo4" }, { key: "peakKw", label: "Peak load kW", def: 2.5 }],
    run: (v) => calc.batteryBank({ dailyKwh: n(v.dailyKwh), autonomyDays: n(v.autonomyDays), chemistry: v.chemistry as "lifepo4" | "lead_acid", peakKw: n(v.peakKw) }),
  },
  {
    id: "load", tab: "Battery & off-grid", title: "Appliance load calculator", intro: "Har line: naam, watt, qty, ghante (comma se). Inverter aur battery size milega.",
    fields: [{ key: "list", label: "Appliances", type: "text", def: "Fan, 75, 4, 10\nLED, 10, 10, 6\nFridge, 200, 1, 12\nTV, 120, 1, 5\nAC 1.5 ton, 1500, 1, 4" }, { key: "backupHours", label: "Backup hours", def: 4 }],
    run: (v) => calc.loadCalc({
      backupHours: n(v.backupHours),
      appliances: String(v.list).split("\n").map((l) => l.split(",").map((x) => x.trim())).filter((p) => p[0] && Number(p[1])).map(([name, watt, qty, hours]) => ({ name, watt: Number(watt), qty: Number(qty) || 1, hours: Number(hours) || 1 })),
    }),
  },
  {
    id: "roi", tab: "Money", title: "Savings, payback & EMI", intro: "Client proposal ke numbers.",
    fields: [{ key: "kw", label: "System kW", def: 5 }, { key: "systemCost", label: "Price incl. GST (₹)", def: 300000 }, { key: "subsidy", label: "Subsidy (₹)", def: 78000 }, { key: "tariff", label: "Tariff ₹/unit", def: 7 }, { key: "loanPct", label: "Loan %", def: 0 }, { key: "ratePct", label: "Interest %", def: 9.5 }, { key: "tenureYears", label: "Tenure years", def: 5 }],
    run: (v) => calc.proposalNumbers({ kw: n(v.kw), systemCost: n(v.systemCost), subsidy: n(v.subsidy), tariff: n(v.tariff), loanPct: n(v.loanPct), ratePct: n(v.ratePct), tenureYears: n(v.tenureYears) }),
  },
  {
    id: "gst", tab: "Money", title: "GST calculator", intro: "Inclusive/exclusive, CGST+SGST ya IGST.",
    fields: [{ key: "amount", label: "Amount (₹)", def: 105000 }, { key: "rate", label: "GST", type: "select", options: [["0.05", "5% (inverter / system)"], ["0.18", "18% (battery / BOS)"], ["0.12", "12%"]], def: "0.05" }, { key: "inclusive", label: "Amount includes GST", type: "check", def: true }, { key: "interState", label: "Inter-state (IGST)", type: "check", def: false }],
    run: (v) => calc.gstCalc({ amount: n(v.amount), rate: n(v.rate), inclusive: Boolean(v.inclusive), interState: Boolean(v.interState) }),
  },
  {
    id: "install", tab: "Install", title: "Installation checklist", intro: "Before → installation → commissioning → handover.",
    fields: [{ key: "systemType", label: "System", type: "select", options: [["ongrid", "On-grid"], ["hybrid", "Hybrid"], ["offgrid", "Off-grid"]], def: "hybrid" }],
    run: (v) => calc.installChecklist(v.systemType as "ongrid" | "hybrid" | "offgrid"),
  },
];
const TABS = [...new Set(TOOLS.map((t) => t.tab))];
const KEY = "astral-toolbox-v1";

function Value({ v }: { v: unknown }): React.ReactNode {
  if (v === null || v === undefined) return <span className="text-muted">—</span>;
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (typeof v === "number") return v.toLocaleString("en-IN");
  if (Array.isArray(v)) {
    if (v.length && typeof v[0] === "object") {
      const cols = Object.keys(v[0] as object);
      return (
        <div className="overflow-x-auto">
          <table className="mt-1 w-full text-xs">
            <thead><tr className="text-muted">{cols.map((c) => <th key={c} className="py-1 pr-3 text-left font-medium">{c.replace(/_/g, " ")}</th>)}</tr></thead>
            <tbody>{v.map((row, i) => <tr key={i} className="border-t border-black/5">{cols.map((c) => <td key={c} className="py-1 pr-3 tabular-nums"><Value v={(row as Record<string, unknown>)[c]} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    }
    return <ul className="list-disc space-y-0.5 pl-4">{v.map((x, i) => <li key={i}>{String(x)}</li>)}</ul>;
  }
  if (typeof v === "object") return <Result data={v as Record<string, unknown>} nested />;
  return String(v);
}

function Result({ data, nested }: { data: Record<string, unknown>; nested?: boolean }) {
  return (
    <dl className={`grid gap-x-4 gap-y-2 text-sm ${nested ? "" : "sm:grid-cols-2"}`}>
      {Object.entries(data).filter(([k]) => k !== "assumptions").map(([k, v]) => (
        <div key={k} className={`rounded-xl bg-surface px-3 py-2 ${Array.isArray(v) || (v && typeof v === "object") ? "sm:col-span-2" : ""}`}>
          <dt className="text-xs capitalize text-muted">{k.replace(/_/g, " ")}</dt>
          <dd className="font-medium text-foreground"><Value v={v} /></dd>
        </div>
      ))}
    </dl>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const [vals, setVals] = useState<Record<string, string | number | boolean>>(() => Object.fromEntries(tool.fields.map((f) => [f.key, f.def])));
  const out = useMemo(() => {
    try {
      return tool.run(vals) as Record<string, unknown>;
    } catch {
      return { error: "Check the inputs" };
    }
  }, [tool, vals]);
  return (
    <section className="hero-rise rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-medium text-foreground">{tool.title}</h3>
          <p className="mt-1 text-sm text-muted">{tool.intro}</p>
        </div>
        <button type="button" onClick={() => askCopilot(`${tool.title}: inputs ${JSON.stringify(vals)} → result ${JSON.stringify(out).slice(0, 1200)}. Simple Hinglish mein samjhao aur koi risk ho to batao.`)} className="flex items-center gap-1 rounded-full border border-black/10 px-3 py-1.5 text-xs text-muted hover:border-brand-red hover:text-brand-red">
          <RiSparkling2Line className="h-3.5 w-3.5" /> Explain
        </button>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tool.fields.map((f) => (
          <label key={f.key} className={`block text-xs font-medium text-muted ${f.type === "text" ? "sm:col-span-2 lg:col-span-3" : ""}`}>
            {f.label}
            {f.type === "select" ? (
              <select value={String(vals[f.key])} onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))} className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-foreground outline-none focus:border-brand-red">
                {f.options!.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            ) : f.type === "check" ? (
              <span className="mt-2 flex items-center gap-2 text-sm text-foreground"><input type="checkbox" checked={Boolean(vals[f.key])} onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.checked }))} /> Yes</span>
            ) : f.type === "text" ? (
              <textarea value={String(vals[f.key])} onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))} rows={5} className="mt-1 w-full rounded-lg border border-black/10 px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-brand-red" />
            ) : (
              <input type="number" step="any" value={String(vals[f.key])} onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))} className="mt-1 w-full rounded-lg border border-black/10 px-3 py-2 text-sm text-foreground outline-none focus:border-brand-red" />
            )}
            {f.hint && <span className="mt-0.5 block text-[11px] font-normal text-muted/80">{f.hint}</span>}
          </label>
        ))}
      </div>
      <div className="mt-5"><Result data={out} /></div>
      {typeof out.assumptions === "string" && <p className="mt-3 text-xs text-muted">Assumptions: {out.assumptions}. Final design ko datasheet aur DISCOM rules se verify karein.</p>}
    </section>
  );
}

export default function Toolbox() {
  const [tab, setTab] = useState(TABS[0]);
  useEffect(() => {
    const t = remember.get<string>(KEY, TABS[0]);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore last tab
    if (TABS.includes(t)) setTab(t);
  }, []);
  return (
    <div className="min-h-screen pb-16">
      <AdminHero
        eyebrow="Admin panel · Solar toolbox"
        title="Solar toolbox"
        subtitle="Engineer ke roz ke calculators — layout & row spacing, strings, cables, protection, battery & off-grid, savings and GST."
        image="/services/rooftop-solar-systems.webp"
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/tools/bill" className="rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">Bill & load analysis</Link>
            <Link href="/admin/tools/sld" className="rounded-lg border border-white/40 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10">SLD designer</Link>
          </div>
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="-mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1">
          {TABS.map((t) => (
            <button key={t} type="button" onClick={() => { setTab(t); remember.set(KEY, t); }} className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${tab === t ? "bg-foreground text-white" : "bg-white text-foreground/80 hover:bg-black/5"}`}>{t}</button>
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {TOOLS.filter((t) => t.tab === tab).map((t) => <ToolCard key={t.id} tool={t} />)}
        </div>
      </div>
    </div>
  );
}
