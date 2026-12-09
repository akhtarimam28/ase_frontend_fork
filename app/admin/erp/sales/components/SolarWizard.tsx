"use client";

import { useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, card, inputCls, inr, labelCls } from "../../../crm/lib/constants";
import { ErrorText } from "../../../crm/components/ui";
import { SEGMENTS } from "../../../crm/lib/constants";
import { SYSTEM_TYPES } from "../../lib/constants";
import type { Product } from "../../lib/types";
import type { DocItem, SolarSpec } from "../../lib/sales";

type Props = {
  products: Product[];
  initial?: SolarSpec;
  defaultTariff?: number;
  onGenerated: (r: { items: DocItem[]; solarSpec: SolarSpec }) => void;
};

// kW + panel/inverter/battery → editable BOM with subsidy and savings (backend utils/solarBom.js).
export default function SolarWizard({ products, initial, defaultTariff, onGenerated }: Props) {
  const of = (c: string) => products.filter((p) => p.category === c);
  const [form, setForm] = useState({
    kw: String(initial?.kw ?? "3"),
    systemType: initial?.systemType ?? "ongrid",
    segment: initial?.segment ?? "residential",
    panel: of("panel")[0]?._id ?? "",
    inverter: of("inverter")[0]?._id ?? "",
    inverterQty: "1",
    battery: "",
    batteryQty: "1",
    tariff: String(initial?.tariff ?? defaultTariff ?? 8),
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  async function generate() {
    setBusy(true);
    try {
      const body = { ...form, battery: form.battery || undefined };
      onGenerated(await api<{ items: DocItem[]; solarSpec: SolarSpec }>("/sales-docs/solar-preview", { body }));
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const select = (k: keyof typeof form, label: string, list: Product[], optional = false) => (
    <div className="sm:col-span-2">
      <label className={labelCls}>{label}</label>
      <select value={form[k]} onChange={set(k)} className={inputCls}>
        {optional && <option value="">— none —</option>}
        {list.map((p) => (
          <option key={p._id} value={p._id}>
            {[p.brand, p.name].filter(Boolean).join(" ")}
            {p.wattage ? ` · ${p.wattage} Wp` : p.capacityKw ? ` · ${p.capacityKw} kW` : p.capacityAh ? ` · ${p.capacityAh} Ah` : ""} · {inr(p.salePrice)} (stock {p.onHand})
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className={`${card} mb-6 border-amber-200 bg-amber-50/40 p-5`}>
      <h2 className="font-display text-xl font-medium mb-3 text-amber-800">☀ Solar System Builder</h2>
      <div className="grid gap-3 sm:grid-cols-4">
        <div><label className={labelCls}>System Size (kW)</label><input type="number" step="any" value={form.kw} onChange={set("kw")} className={inputCls} /></div>
        <div>
          <label className={labelCls}>System Type</label>
          <select value={form.systemType} onChange={set("systemType")} className={inputCls}>
            {SYSTEM_TYPES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Segment</label>
          <select value={form.segment} onChange={set("segment")} className={inputCls}>
            {SEGMENTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>Tariff (₹/unit)</label><input type="number" step="any" value={form.tariff} onChange={set("tariff")} className={inputCls} /></div>
        {select("panel", "Solar Panel", of("panel"))}
        {select("inverter", "Inverter", of("inverter"))}
        <div><label className={labelCls}>Inverter Qty</label><input type="number" value={form.inverterQty} onChange={set("inverterQty")} className={inputCls} /></div>
        <div />
        {form.systemType !== "ongrid" && (
          <>
            {select("battery", "Battery", of("battery"), true)}
            <div><label className={labelCls}>Battery Qty</label><input type="number" value={form.batteryQty} onChange={set("batteryQty")} className={inputCls} /></div>
          </>
        )}
      </div>
      {!of("panel").length && <p className="mt-3 text-xs text-amber-800">Add panels (with Wattage) and inverters in Inventory first.</p>}
      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={generate} disabled={busy || !form.panel || !form.inverter} className={btnPrimary}>
          {busy ? "Calculating…" : "Generate BOM"}
        </button>
        <span className="text-xs text-muted">Replaces the line items below; you can edit them afterwards. Rates for structure, cable, BOS and installation come from Settings.</span>
      </div>
      <div className="mt-3"><ErrorText error={error} /></div>
    </div>
  );
}
