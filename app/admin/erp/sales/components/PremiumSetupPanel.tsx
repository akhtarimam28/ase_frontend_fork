"use client";

import { useState } from "react";
import { btnSecondary, card, inputCls, labelCls } from "../../../crm/lib/constants";
import type { KV, PremiumSpec, QuoteLayout, QuoteType, SectionId } from "../../lib/sales";
import { ALL_SECTIONS, QUOTE_TYPES, SECTION_LABELS, premiumDefaults, sectionsFor, typeSubtitle } from "../../lib/quoteTypes";

// Downscale an uploaded picture to a ≤1200px JPEG data URL so it can live inside quoteLayout.
async function toDataUrl(file: File, max = 1200): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k);
    c.height = Math.round(img.height * k);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.78);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Images({ title, value, max, onChange }: { title: string; value: string[]; max: number; onChange: (v: string[]) => void }) {
  const [url, setUrl] = useState("");
  return (
    <div>
      <div className="mb-1 text-sm font-semibold">{title} <span className="font-normal text-muted">({value.length}/{max})</span></div>
      <div className="flex flex-wrap gap-2">
        {value.map((src, i) => (
          <div key={i} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-20 w-28 rounded border object-cover" />
            <button type="button" onClick={() => onChange(value.filter((_, n) => n !== i))} className="absolute right-0.5 top-0.5 rounded bg-white/90 px-1 text-xs text-red-600">×</button>
          </div>
        ))}
      </div>
      {value.length < max && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input type="file" accept="image/*" multiple className="text-xs" onChange={async (e) => {
            const files = [...(e.target.files ?? [])].slice(0, max - value.length);
            onChange([...value, ...(await Promise.all(files.map((f) => toDataUrl(f))))]);
            e.target.value = "";
          }} />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…or paste image URL" className={`${inputCls} w-64`} />
          <button type="button" className={btnSecondary} onClick={() => { if (url) { onChange([...value, url]); setUrl(""); } }}>Add</button>
        </div>
      )}
    </div>
  );
}

// Editable rows of label / text / extra, with a reset back to the quote type's defaults.
function KVEditor({ title, value, fallback, cols, onChange }: { title: string; value?: KV[]; fallback: KV[]; cols: [string, string, string?]; onChange: (v: KV[] | undefined) => void }) {
  const rows = value?.length ? value : fallback;
  const set = (n: number, patch: Partial<KV>) => onChange(rows.map((r, i) => (i === n ? { ...r, ...patch } : r)));
  return (
    <details className="rounded border border-black/10 p-3">
      <summary className="cursor-pointer text-sm font-semibold">{title} <span className="font-normal text-muted">({rows.length}{value?.length ? ", edited" : ", default"})</span></summary>
      <div className="mt-2 space-y-1">
        {rows.map((r, n) => (
          <div key={n} className="flex gap-1">
            <input value={r.k} onChange={(e) => set(n, { k: e.target.value })} placeholder={cols[0]} className={`${inputCls} w-44 py-1 text-xs`} />
            <textarea rows={1} value={r.v} onChange={(e) => set(n, { v: e.target.value })} placeholder={cols[1]} className={`${inputCls} min-h-0 py-1 text-xs`} />
            {cols[2] && <input value={r.x ?? ""} onChange={(e) => set(n, { x: e.target.value })} placeholder={cols[2]} className={`${inputCls} w-44 py-1 text-xs`} />}
            <button type="button" onClick={() => onChange(rows.filter((_, i) => i !== n))} className="px-1 text-muted hover:text-red-600" aria-label="Remove">×</button>
          </div>
        ))}
        <div className="flex gap-3 pt-1">
          <button type="button" onClick={() => onChange([...rows, { k: "", v: "" }])} className="text-xs font-semibold text-brand-red">+ Add row</button>
          {value?.length ? <button type="button" onClick={() => onChange(undefined)} className="text-xs text-muted underline">Reset to default</button> : null}
        </div>
        <div className="text-[11px] text-muted">Tokens: {"{total} {valid} {roof} {netmeter} {netmeterShort} {brands} {gstNo}"}</div>
      </div>
    </details>
  );
}

export default function PremiumSetupPanel({ layout, onChange, onAllComposite }: { layout: QuoteLayout; onChange: (l: QuoteLayout) => void; onAllComposite: (on: boolean) => void }) {
  const L = layout;
  const P = L.premium ?? {};
  const type = L.quoteType ?? "hybrid";
  const t = QUOTE_TYPES[type];
  const D = premiumDefaults(type);
  const setP = (patch: Partial<PremiumSpec>) => onChange({ ...L, premium: { ...P, ...patch } });
  const num = (k: keyof PremiumSpec, lbl: string, ph?: string) => (
    <div>
      <label className={labelCls}>{lbl}</label>
      <input type="number" step="any" value={(P[k] as number | undefined) ?? ""} placeholder={ph} onChange={(e) => setP({ [k]: e.target.value === "" ? undefined : Number(e.target.value) })} className={inputCls} />
    </div>
  );
  const on = sectionsFor(L);
  const premium = L.template === "premium";

  return (
    <div className={`${card} mt-6 space-y-5 p-5`}>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Quotation design</h2>
        <div className="flex overflow-hidden rounded-lg border border-black/15 text-sm">
          {(["classic", "teal", "premium"] as const).map((v) => (
            <button key={v} type="button" onClick={() => onChange({ ...L, template: v, quoteType: L.quoteType ?? "hybrid" })} className={`px-3 py-1.5 ${(L.template ?? "classic") === v ? "bg-[#0f1f3d] text-white" : "bg-white"}`}>
              {v === "classic" ? "Classic (letterhead)" : v === "teal" ? "Teal (Apr–May style)" : "Premium (Vrindavan)"}
            </button>
          ))}
        </div>
      </div>

      {premium && (
        <>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className={labelCls}>Quote type</label>
              <select value={type} onChange={(e) => onChange({ ...L, quoteType: e.target.value as QuoteType, sections: undefined })} className={inputCls}>
                {(Object.keys(QUOTE_TYPES) as QuoteType[]).map((k) => <option key={k} value={k}>{QUOTE_TYPES[k].label}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2 text-xs text-muted sm:pt-6">Subtitle (auto): <b>{L.subtitle || typeSubtitle(L) || "from first item"}</b> — change it in the Subtitle field below.</div>
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold">Sections in this quote</div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {ALL_SECTIONS.map((id: SectionId) => (
                <label key={id} className="flex items-center gap-1.5 text-xs">
                  <input type="checkbox" checked={on.includes(id)} onChange={(e) => onChange({ ...L, sections: { ...L.sections, [id]: e.target.checked } })} />
                  {SECTION_LABELS[id]}
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            {(t.system || on.includes("generation")) && num("kwp", "Solar capacity (kWp)", "15")}
            {num("batteryKwh", "Battery (kWh)", "15.36")}
            {(t.system || on.includes("generation")) && (
              <>
                {num("tariff", "Tariff ₹/unit", "7")}
                {num("yieldPerKwp", "Yield units/kWp/yr", "1643")}
                {num("escalation", "Tariff escalation (0.03 = 3%)", "0.03")}
                {num("degradation", "Module degradation (0.004)", "0.004")}
              </>
            )}
            {type === "vfd" && (
              <>
                {num("pumpHp", "Pump HP", "5")}
                {num("pumpHead", "Total head (m)", "50")}
                {num("pumpLpd", "Water per day (L) — optional", "auto")}
                {num("dieselLitresPerDay", "Diesel used today (L/day)", "10")}
                {num("dieselPrice", "Diesel ₹/L", "92")}
              </>
            )}
            <div className="sm:col-span-2">
              <label className={labelCls}>Investment row text (package)</label>
              <input value={P.headline ?? ""} onChange={(e) => setP({ headline: e.target.value || undefined })} placeholder="Hybrid Solar Power Plant 15 kWp — complete supply, installation & commissioning" className={inputCls} />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-6">
            <div>
              <label className={labelCls}>GST presentation</label>
              <select value={P.gstMode ?? (t.system ? "7030" : "itemwise")} onChange={(e) => { const m = e.target.value as "7030" | "itemwise"; setP({ gstMode: m }); onAllComposite(m === "7030"); }} className={inputCls}>
                <option value="7030">One package price · GST 70:30 (goods 5% / services 18%)</option>
                <option value="itemwise">Item-wise rate, HSN and GST</option>
              </select>
            </div>
            {t.system && (
              <>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(P.netMetering?.included)} onChange={(e) => setP({ netMetering: { ...P.netMetering, included: e.target.checked } })} /> Net metering included in price</label>
                <span className="text-xs text-muted">Add the net-metering amount to an item&apos;s rate (e.g. I&amp;C); the terms switch to “Included”.</span>
              </>
            )}
          </div>

          {on.includes("generation") && <Images title="Rooftop 3D pictures (Section: Energy Generation)" value={P.images ?? []} max={4} onChange={(images) => setP({ images })} />}
          {on.includes("photos") && <Images title="Installation photos" value={P.photos ?? []} max={6} onChange={(photos) => setP({ photos })} />}

          <div className="grid gap-2">
            {on.includes("warranty") && <KVEditor title="Warranty tiles" value={P.warranty} fallback={D.warranty} cols={["Component", "Value (30 Yrs)", "Small text"]} onChange={(warranty) => setP({ warranty })} />}
            {on.includes("backup") && <KVEditor title="Backup load tiles" value={P.backupLoads} fallback={D.backupLoads} cols={["Name", "Watts", "What runs"]} onChange={(backupLoads) => setP({ backupLoads })} />}
            {on.includes("timeline") && <KVEditor title="Project timeline" value={P.timeline} fallback={D.timeline} cols={["Milestone", "What happens", "Payment"]} onChange={(timeline) => setP({ timeline })} />}
            {on.includes("payment") && <KVEditor title="Payment schedule" value={P.payments} fallback={D.payments} cols={["Stage", "Percent (70)", "Small text"]} onChange={(payments) => setP({ payments })} />}
            {on.includes("customerScope") && <KVEditor title="Customer scope" value={P.customerScope} fallback={D.customerScope} cols={["Item", "Details"]} onChange={(customerScope) => setP({ customerScope })} />}
            {on.includes("exclusions") && <KVEditor title="Exclusions & extra charges" value={P.exclusions} fallback={D.exclusions} cols={["Item", "Details"]} onChange={(exclusions) => setP({ exclusions })} />}
            {on.includes("commercial") && <KVEditor title="Commercial terms" value={P.commercial} fallback={D.commercial} cols={["Item", "Details"]} onChange={(commercial) => setP({ commercial })} />}
            {on.includes("why") && <KVEditor title="Why us tiles" value={P.why} fallback={D.why} cols={["Title", "Big text", "Small text"]} onChange={(why) => setP({ why })} />}
            {on.includes("environment") && <KVEditor title="Other benefits" value={P.benefits} fallback={D.benefits} cols={["Bold start", "Text"]} onChange={(benefits) => setP({ benefits })} />}
            {on.includes("agreement") && <KVEditor title="Terms of agreement" value={P.agreement} fallback={D.agreement} cols={["Bold start", "Text"]} onChange={(agreement) => setP({ agreement })} />}
            {on.includes("notes") && (
              <KVEditor title="Notes & clarifications" value={P.notes?.map((v) => ({ k: "", v }))} fallback={D.notes.map((v) => ({ k: "", v }))} cols={["(unused)", "Note"]} onChange={(rows) => setP({ notes: rows?.map((r) => r.v) })} />
            )}
          </div>
        </>
      )}
    </div>
  );
}
