"use client";

import { btnSecondary, card, inputCls, labelCls } from "../../../crm/lib/constants";
import type { DocItem, Highlight, QuoteColumn, QuoteLayout, TermLine } from "../../lib/sales";
import { COLUMN_PRESETS, DELIVERY_LINE, EX_FACTORY_LINE, INVERTER_TERMS, NET_METERING, NOT_INCLUDED, PAYMENT_PRESETS, PRODUCT_TERMS, SYSTEM_TERMS, TRANSPORT_OPTIONS, WATER_HEATER_TERMS, resolveColumns } from "../../lib/quote";

const HL: Highlight[] = ["", "yellow", "green", "grey", "cyan"];
const HL_BG: Record<Highlight, string> = { "": "bg-white", yellow: "bg-yellow-300", green: "bg-green-400", grey: "bg-slate-300", cyan: "bg-cyan-300" };

// Bulleted term list with one level of sub-bullets, per-line highlight colour and bold.
function TermsEditor({ value, onChange, depth = 0 }: { value: TermLine[]; onChange: (v: TermLine[]) => void; depth?: number }) {
  const set = (n: number, patch: Partial<TermLine>) => onChange(value.map((l, i) => (i === n ? { ...l, ...patch } : l)));
  const move = (n: number, by: number) => {
    const to = n + by;
    if (to < 0 || to >= value.length) return;
    const list = [...value];
    [list[n], list[to]] = [list[to], list[n]];
    onChange(list);
  };
  return (
    <div className={depth ? "ml-6 mt-1 space-y-1 border-l border-black/10 pl-3" : "space-y-2"}>
      {value.map((l, n) => (
        <div key={n}>
          <div className="flex items-start gap-1">
            <span className="pt-1.5 text-muted">{depth ? "▪" : "•"}</span>
            <textarea rows={1} value={l.text} onChange={(e) => set(n, { text: e.target.value })} className={`${inputCls} min-h-0 py-1 text-xs ${l.bold ? "font-semibold" : ""}`} />
            <div className="flex shrink-0 gap-0.5 pt-1">
              {HL.map((h) => (
                <button key={h || "none"} type="button" title={h ? `Highlight ${h}` : "No highlight"} onClick={() => set(n, { highlight: h })} className={`h-5 w-5 rounded border ${HL_BG[h]} ${(l.highlight ?? "") === h ? "ring-2 ring-brand-red" : "border-black/20"}`} />
              ))}
              <button type="button" onClick={() => set(n, { color: l.color === "red" ? "" : "red" })} className={`h-5 w-5 rounded border text-[11px] font-bold text-red-600 ${l.color === "red" ? "ring-2 ring-red-500" : ""}`} title="Red text">A</button>
              <button type="button" onClick={() => set(n, { bold: !l.bold })} className={`h-5 w-5 rounded border text-[11px] font-bold ${l.bold ? "bg-black text-white" : ""}`} title="Bold">B</button>
              <button type="button" onClick={() => move(n, -1)} className="px-1 text-xs text-muted" aria-label="Move up">↑</button>
              <button type="button" onClick={() => move(n, 1)} className="px-1 text-xs text-muted" aria-label="Move down">↓</button>
              {!depth && <button type="button" onClick={() => set(n, { children: [...(l.children ?? []), { text: "" }] })} className="px-1 text-xs text-muted" title="Add sub-point">+▪</button>}
              <button type="button" onClick={() => onChange(value.filter((_, i) => i !== n))} className="px-1 text-sm text-muted hover:text-red-600" aria-label="Remove">×</button>
            </div>
          </div>
          {l.children?.length ? <TermsEditor value={l.children} onChange={(children) => set(n, { children })} depth={depth + 1} /> : null}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, { text: "" }])} className="text-xs font-semibold text-brand-red">+ Add {depth ? "sub-point" : "point"}</button>
    </div>
  );
}

const TEMPLATES: Record<string, TermLine[]> = { product: PRODUCT_TERMS, inverter: INVERTER_TERMS, water: WATER_HEATER_TERMS, system: SYSTEM_TERMS };

// Table columns: show/hide, rename and reorder; presets cover the layouts used on real quotes.
function ColumnsEditor({ value, onChange }: { value: QuoteColumn[]; onChange: (v: QuoteColumn[]) => void }) {
  const set = (n: number, patch: Partial<QuoteColumn>) => onChange(value.map((c, i) => (i === n ? { ...c, ...patch } : c)));
  const move = (n: number, by: number) => {
    const to = n + by;
    if (to < 0 || to >= value.length) return;
    const list = [...value];
    [list[n], list[to]] = [list[to], list[n]];
    onChange(list);
  };
  return (
    <div>
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Table columns</span>
        <select defaultValue="" onChange={(e) => { const p = COLUMN_PRESETS[Number(e.target.value)]; if (p) onChange(p.columns); e.target.value = ""; }} className={`${inputCls} w-auto`}>
          <option value="">Preset…</option>
          {COLUMN_PRESETS.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        {value.map((c, n) => (
          <div key={c.key} className={`flex items-center gap-1 rounded border px-2 py-1 text-xs ${c.show ? "border-black/20 bg-white" : "border-dashed border-black/10 opacity-60"}`}>
            <input type="checkbox" checked={c.show} onChange={(e) => set(n, { show: e.target.checked })} aria-label={`Show ${c.label}`} />
            <input value={c.label} onChange={(e) => set(n, { label: e.target.value })} className="w-24 border-0 bg-transparent p-0 text-xs focus:outline-none" />
            {c.key === "taxable" && <span className="text-muted">(before GST)</span>}
            <button type="button" onClick={() => move(n, -1)} className="px-0.5 text-muted" aria-label="Move left">←</button>
            <button type="button" onClick={() => move(n, 1)} className="px-0.5 text-muted" aria-label="Move right">→</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function QuoteLayoutPanel({
  layout,
  onChange,
  quoteCode,
  onQuoteCode,
  afterTaxDiscount,
  onAfterTaxDiscount,
  autoSubtitle,
  hasOptions,
  items,
}: {
  layout: QuoteLayout;
  onChange: (l: QuoteLayout) => void;
  quoteCode: string;
  onQuoteCode: (v: string) => void;
  afterTaxDiscount: string;
  onAfterTaxDiscount: (v: string) => void;
  autoSubtitle: string;
  hasOptions: boolean;
  items: DocItem[];
}) {
  const L = layout;
  const set = (patch: Partial<QuoteLayout>) => onChange({ ...L, ...patch });
  const pkg = L.pricingMode === "package";
  const check = (k: keyof QuoteLayout, label: string) => (
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(L[k])} onChange={(e) => set({ [k]: e.target.checked })} /> {label}</label>
  );
  const addTerm = (text: string, highlight: Highlight = "") => set({ commercialTerms: [...(L.commercialTerms ?? []), { text, highlight }] });

  return (
    <div className={`${card} mt-6 space-y-5 p-5`}>
      <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Quotation print layout</h2>
      <div className="grid gap-4 sm:grid-cols-4">
        <div><label className={labelCls}>Quote code (in number)</label><input value={quoteCode} onChange={(e) => onQuoteCode(e.target.value)} placeholder="5KW / 6KW-8KW" className={inputCls} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Subtitle</label><input value={L.subtitle ?? ""} onChange={(e) => set({ subtitle: e.target.value })} placeholder={autoSubtitle || "Auto from items"} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Pricing</label>
          <select value={L.pricingMode ?? "lines"} onChange={(e) => set({ pricingMode: e.target.value as QuoteLayout["pricingMode"] })} className={inputCls}>
            <option value="lines">Rate per item</option>
            <option value="package">Package (1 Set, one amount)</option>
            <option value="bundle">Bundle (own qty per row, one merged rate &amp; amount)</option>
          </select>
        </div>
        {pkg ? (
          <>
            <div><label className={labelCls}>Package Qty text</label><input value={L.packageQty ?? "1 Set"} onChange={(e) => set({ packageQty: e.target.value })} className={inputCls} /></div>
            <div className="flex items-end">{check("showGstSplit", "Show taxable value + GST 70:30 rows")}</div>
          </>
        ) : (
          <>
            <div><label className={labelCls}>Lump-sum discount after GST ₹</label><input type="number" step="any" value={afterTaxDiscount} onChange={(e) => onAfterTaxDiscount(e.target.value)} className={inputCls} /></div>
          </>
        )}
        <div className="flex items-end">{check("hideGrandTotal", hasOptions ? "Hide grand total (options quote)" : "Hide grand total")}</div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={Boolean(L.hideGrandTotal) && !(L.commercialTerms ?? []).some((t) => t.text.includes("{{total"))}
              onChange={(e) => set(e.target.checked ? { hideGrandTotal: true, commercialTerms: (L.commercialTerms ?? []).filter((t) => !t.text.includes("{{total")) } : { hideGrandTotal: false })}
            />
            Price list (no total anywhere)
          </label>
        </div>
        <div>
          <label className={labelCls}>Total cell highlight</label>
          <select value={L.highlightTotal ?? ""} onChange={(e) => set({ highlightTotal: e.target.value as Highlight })} className={inputCls}>
            {HL.map((h) => <option key={h} value={h}>{h || "none"}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>Valid for (days, on re-issue)</label><input type="number" value={L.validDays ?? 7} onChange={(e) => set({ validDays: Number(e.target.value) || 7 })} className={inputCls} /></div>
      </div>

      <ColumnsEditor value={resolveColumns(L, items)} onChange={(columns) => set({ columns })} />
      <div className="flex flex-wrap gap-6">
        {check("boldRate", "Bold rate & large amount")}
        <div className="flex items-center gap-2 text-sm">Company row label <input value={L.companyLabel ?? ""} onChange={(e) => set({ companyLabel: e.target.value })} placeholder="Company / Shop / Company Name" className={`${inputCls} w-48`} /></div>
      </div>

      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <input value={L.commercialTitle ?? ""} onChange={(e) => set({ commercialTitle: e.target.value })} placeholder="Commercial Terms" className={`${inputCls} w-56`} />
          <span className="text-xs text-muted">Page 1 terms · **double stars** = bold words · tokens: {"{{totalLabel}} {{total}} {{option:A}} {{warranties}} {{scope}}"}</span>
        </div>
        <TermsEditor value={L.commercialTerms ?? []} onChange={(commercialTerms) => set({ commercialTerms })} />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={btnSecondary} onClick={() => addTerm("{{totalLabel}}: {{total}}", "green")}>+ Total line</button>
          {hasOptions && <button type="button" className={btnSecondary} onClick={() => addTerm("Total Material Cost (Option A) – Including GST: {{option:A}}", "yellow")}>+ Option total</button>}
          {TRANSPORT_OPTIONS.map((t) => <button key={t} type="button" className={btnSecondary} onClick={() => addTerm(t)}>+ {t.split(": ")[1]}</button>)}
          <button type="button" className={btnSecondary} onClick={() => addTerm(NOT_INCLUDED)}>+ Not included</button>
          <button type="button" className={btnSecondary} onClick={() => addTerm(NET_METERING)}>+ Net metering extra</button>
          <button type="button" className={btnSecondary} onClick={() => addTerm(DELIVERY_LINE, "yellow")}>+ Delivery time</button>
          <button type="button" className={btnSecondary} onClick={() => addTerm(EX_FACTORY_LINE)}>+ Transport ex-factory</button>
          <button type="button" className={btnSecondary} onClick={() => set({ commercialTerms: [...(L.commercialTerms ?? []), { text: "Transportation Charges:", children: [{ text: "Vikram Solar Modules: Included in project cost" }, { text: "Waaree Solar Modules: To be charged extra on actual basis" }] }] })}>+ Transport per make</button>
          <button type="button" className={btnSecondary} onClick={() => set({ commercialTerms: [...(L.commercialTerms ?? []), { text: "Product Warranty:", children: [{ text: "{{warranties}}" }] }] })}>+ Warranty from items</button>
        </div>
      </div>

      <div>
        <div className="mb-1 font-semibold text-sm">Additional alternatives (cyan list, not added to total)</div>
        {(L.alternatives ?? []).map((a, n) => (
          <div key={n} className="mb-1 flex gap-2">
            <input value={a.text} onChange={(e) => set({ alternatives: L.alternatives!.map((x, i) => (i === n ? { ...x, text: e.target.value } : x)) })} placeholder="Servotech 5KVA/24V hybrid inverter with 5 years warranty" className={inputCls} />
            <input type="number" value={a.price} onChange={(e) => set({ alternatives: L.alternatives!.map((x, i) => (i === n ? { ...x, price: Number(e.target.value) } : x)) })} className={`${inputCls} w-32`} />
            <select value={a.gstRate} onChange={(e) => set({ alternatives: L.alternatives!.map((x, i) => (i === n ? { ...x, gstRate: Number(e.target.value) } : x)) })} className={`${inputCls} w-24`}>
              {[0.05, 0.12, 0.18, 0.28].map((r) => <option key={r} value={r}>{r * 100}%</option>)}
            </select>
            <button type="button" onClick={() => set({ alternatives: L.alternatives!.filter((_, i) => i !== n) })} className="px-2 text-muted hover:text-red-600">×</button>
          </div>
        ))}
        <button type="button" onClick={() => set({ alternatives: [...(L.alternatives ?? []), { text: "", price: 0, gstRate: 0.18 }] })} className="text-xs font-semibold text-brand-red">+ Add alternative</button>
      </div>

      <div>
        <div className="mb-1 font-semibold text-sm">Optional upgrades (shown as “base + extra = total”)</div>
        {(L.upgrades ?? []).map((u, n) => (
          <div key={n} className="mb-1 flex gap-2">
            <input value={u.label} onChange={(e) => set({ upgrades: L.upgrades!.map((x, i) => (i === n ? { ...x, label: e.target.value } : x)) })} placeholder="DCR Solar Panels" className={inputCls} />
            <select value={u.style ?? "upgrade"} onChange={(e) => set({ upgrades: L.upgrades!.map((x, i) => (i === n ? { ...x, style: e.target.value as "note" } : x)) })} className={`${inputCls} w-40`}>
              <option value="upgrade">Yellow “Optional Upgrade”</option>
              <option value="note">Red “Note: Total … With …”</option>
            </select>
            <input type="number" value={u.delta} onChange={(e) => set({ upgrades: L.upgrades!.map((x, i) => (i === n ? { ...x, delta: Number(e.target.value) } : x)) })} className={`${inputCls} w-36`} />
            <button type="button" onClick={() => set({ upgrades: L.upgrades!.filter((_, i) => i !== n) })} className="px-2 text-muted hover:text-red-600">×</button>
          </div>
        ))}
        <button type="button" onClick={() => set({ upgrades: [...(L.upgrades ?? []), { label: "DCR Solar Panels", delta: 40000 }] })} className="text-xs font-semibold text-brand-red">+ Add upgrade</button>
      </div>

      <div>
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <input value={L.termsTitle ?? ""} onChange={(e) => set({ termsTitle: e.target.value })} placeholder="Terms & Conditions" className={`${inputCls} w-56`} />
          <select defaultValue="" onChange={(e) => { const tpl = TEMPLATES[e.target.value]; if (tpl) set({ terms: tpl.map((x) => (x.text === "{{payment}}" ? { text: PAYMENT_PRESETS[0] } : x)) }); e.target.value = ""; }} className={`${inputCls} w-auto`}>
            <option value="">Load template…</option>
            <option value="product">Inverter + battery T&amp;C</option>
            <option value="inverter">Single inverter T&amp;C</option>
            <option value="water">Solar water heater T&amp;C</option>
            <option value="system">Solar system T&amp;C</option>
          </select>
          <select defaultValue="" onChange={(e) => { const p = e.target.value; if (!p) return; const list = (L.terms ?? []).filter((x) => !x.text.startsWith("Payment Terms")); list.splice(Math.max(0, list.length - 2), 0, { text: p, bold: p.includes("60%") }); set({ terms: list }); e.target.value = ""; }} className={`${inputCls} w-auto`}>
            <option value="">Payment terms…</option>
            {PAYMENT_PRESETS.map((p) => <option key={p} value={p}>{p.replace("Payment Terms: ", "").slice(0, 60)}</option>)}
          </select>
        </div>
        <TermsEditor value={L.terms ?? []} onChange={(terms) => set({ terms })} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelCls}>Closing line</label>
          <select value={L.closing?.style ?? "personal"} onChange={(e) => set({ closing: { ...L.closing, style: e.target.value as "plain" } })} className={inputCls}>
            <option value="personal">THANK YOU · customer name · FOR CONTACTING…</option>
            <option value="underline">THANK YOU FOR CONTACTING… (underlined)</option>
            <option value="plain">Plain</option>
          </select>
        </div>
        <div><label className={labelCls}>Name in closing</label><input value={L.closing?.name ?? ""} onChange={(e) => set({ closing: { ...L.closing, name: e.target.value } })} placeholder="Auto: Mr. + first name / contact person" className={inputCls} /></div>
        <div className="flex items-end">{check("bankOnOwnPage", "Payment information on its own page")}</div>
        <div>
          <label className={labelCls}>Print language (labels)</label>
          <select value={L.lang ?? "en"} onChange={(e) => set({ lang: e.target.value as "en" | "hi" })} className={inputCls}>
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi labels)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
