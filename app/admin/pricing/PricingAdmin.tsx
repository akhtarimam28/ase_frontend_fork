"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_COLUMN_LABELS,
  DEFAULT_PRODUCTS,
  DISCOUNT_TIERS_NO_GST,
  EMPTY_SOURCE,
  GST_RATE,
  SUPPLIER_TYPES,
  DISCOUNT_TIERS_WITH_GST,
  STORAGE_KEY,
  computeClientPrice,
  computeClientPriceWithGst,
  computeDiscounted,
  computeDiscountedWithGst,
  computeWithGst,
  computeOurPrice,
  effectivePrices,
  migrateRows,
  type InverterRow,
  type PriceSource,
  type ProductPricing,
  type ProductType,
  type TermsAndConditions,
} from "./data";
import WaterHeaterQuote from "./WaterHeaterQuote";
import WhatsAppPriceMessage from "./WhatsAppPriceMessage";
import AdminHero from "../components/AdminHero";
import { Sparkline } from "../components/charts";
import { EmptyState, remember, toast } from "../components/ui";
import { RiSearchLine, RiKeyboardLine } from "@remixicon/react";

const LINE_KEY = "astral-admin-pricing-line";

const HISTORY_KEY = "astral-admin-pricing-history-v1";
const SETTINGS_VERSION = 2;

type HistoryEntry = { at: string; product: ProductType; label: string; changes: string[] };

function formatInr(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

const INPUT = "w-full rounded-lg border border-black/10 px-2 py-1.5 text-sm focus:border-brand-red focus:outline-none";
const FIELD = "mt-2 w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none";

const ROW_FIELDS: { key: keyof InverterRow; label: (l: typeof DEFAULT_COLUMN_LABELS, p: ProductPricing) => string; money?: boolean }[] = [
  { key: "inverterRating", label: (l) => l.inverterRating },
  { key: "modelNo", label: (l) => l.modelNo },
  { key: "dcInput", label: (l) => l.dcInput },
  { key: "extraColumn", label: (_l, p) => p.extraColumnLabel },
  { key: "distributorPrice", label: (l) => l.distributorPrice, money: true },
  { key: "dealerPrice", label: (l) => l.dealerPrice, money: true },
  { key: "distGstPrice", label: (l) => `${l.distributorPrice} + GST`, money: true },
  { key: "ourPrice", label: () => "Our Price", money: true },
  { key: "ourGstPrice", label: () => "Our Price + GST", money: true },
  { key: "clientPrice", label: () => "Client Price", money: true },
];

const TERM_LABELS: Record<keyof TermsAndConditions, string> = {
  pricesValidFrom: "Prices Valid From",
  taxesAndFreight: "Taxes & Freight",
  warranty: "Warranty",
  technicalData: "Technical Data",
  certifications: "Certifications",
  rms: "RMS",
};
const SOURCE_LABELS: Record<keyof PriceSource, string> = {
  supplierName: "Supplier Name",
  supplierType: "Supplier Type",
  priceListDate: "Price List / Date",
  location: "Supplier Location",
  contact: "Supplier Contact",
};

/** Human-readable list of what changed in one product line between two saves. */
function diffProduct(before: ProductPricing, after: ProductPricing): string[] {
  const out: string[] = [];
  const labels = { ...DEFAULT_COLUMN_LABELS, ...after.columnLabels };
  const name = (r: InverterRow) => r.modelNo || r.inverterRating || "New row";
  const show = (v: unknown, money?: boolean) => (money ? (v === undefined ? "auto" : formatInr(Number(v) || 0)) : String(v || "—"));
  for (const r of after.rows) {
    const old = before.rows.find((x) => x.id === r.id);
    if (!old) {
      out.push(`Added: ${r.inverterRating || "—"} (${r.modelNo || "—"})`);
      continue;
    }
    for (const f of ROW_FIELDS) {
      if (old[f.key] !== r[f.key]) out.push(`${name(r)} · ${f.label(labels, after)}: ${show(old[f.key], f.money)} → ${show(r[f.key], f.money)}`);
    }
  }
  for (const r of before.rows) if (!after.rows.some((x) => x.id === r.id)) out.push(`Removed: ${r.inverterRating || "—"} (${r.modelNo || "—"})`);
  const bs = before.source ?? EMPTY_SOURCE;
  const as = after.source ?? EMPTY_SOURCE;
  for (const k of Object.keys(SOURCE_LABELS) as (keyof PriceSource)[]) if (bs[k] !== as[k]) out.push(`${SOURCE_LABELS[k]}: ${bs[k] || "—"} → ${as[k] || "—"}`);
  for (const k of Object.keys(TERM_LABELS) as (keyof TermsAndConditions)[])
    if (before.terms[k] !== after.terms[k]) out.push(`${k === "rms" ? labels.rms : TERM_LABELS[k]}: ${before.terms[k] || "—"} → ${after.terms[k] || "—"}`);
  const pct = (v?: number) => (v === undefined ? "off" : `${+(v * 100).toFixed(2)}%`);
  const settings: [string, unknown, unknown][] = [
    ["Price list name", before.label, after.label],
    ["Column: " + DEFAULT_COLUMN_LABELS.inverterRating, ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).inverterRating, labels.inverterRating],
    ["Column: " + DEFAULT_COLUMN_LABELS.modelNo, ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).modelNo, labels.modelNo],
    ["Column: " + DEFAULT_COLUMN_LABELS.dcInput, ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).dcInput, labels.dcInput],
    ["Column: " + DEFAULT_COLUMN_LABELS.distributorPrice, ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).distributorPrice, labels.distributorPrice],
    ["Column: " + DEFAULT_COLUMN_LABELS.dealerPrice, ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).dealerPrice, labels.dealerPrice],
    ["Column: RMS", ({ ...DEFAULT_COLUMN_LABELS, ...before.columnLabels }).rms, labels.rms],
    ["Extra column name", before.extraColumnLabel, after.extraColumnLabel],
    ["GST rate", pct(before.gstRate ?? GST_RATE), pct(after.gstRate ?? GST_RATE)],
    ["Our discount", pct(before.ourDiscount), pct(after.ourDiscount)],
    ["Show dealer + GST", !!before.showDealerGst, !!after.showDealerGst],
    ["Show client prices", !!before.showClientPricing, !!after.showClientPricing],
    ["Show discount tiers", !before.hideDiscounts, !after.hideDiscounts],
    ["Client price = Distributor + GST", !!before.clientFromDistGst, !!after.clientFromDistGst],
  ];
  for (const [k, a, b] of settings) if (a !== b) out.push(`${k}: ${typeof a === "boolean" ? (a ? "on" : "off") : a || "—"} → ${typeof b === "boolean" ? (b ? "on" : "off") : b || "—"}`);
  return out;
}

function loadHistory(): HistoryEntry[] {
  try {
    return JSON.parse(window.localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function PricingAdmin() {
  const [products, setProducts] = useState<ProductPricing[]>(DEFAULT_PRODUCTS);
  const [activeTab, setActiveTab] = useState<ProductType>("hybrid");
  const [editing, setEditing] = useState(false);
  const [snapshot, setSnapshot] = useState<ProductPricing[] | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyAll, setHistoryAll] = useState(false);
  const [query, setQuery] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const stored: ProductPricing[] = JSON.parse(raw);
        // keep saved edits, and pick up product lines / labels added after the save
        setProducts(
          DEFAULT_PRODUCTS.map((def) => {
            const found = stored.find((p) => p.type === def.type);
            const saved = found && migrateRows(found, def);
            if (!saved) return def;
            const source = saved.source?.supplierName ? saved.source : def.source;
            // Saves made after list settings became editable keep their own settings; older saves take the current defaults.
            if (saved.settingsVersion === SETTINGS_VERSION)
              return {
                ...saved,
                clientFromDistGst: saved.clientFromDistGst ?? def.clientFromDistGst,
                ourDiscount: saved.ourDiscount ?? def.ourDiscount,
                hideDiscounts: saved.hideDiscounts || def.hideDiscounts,
                source,
              };
            return { ...saved, label: def.label, extraColumnLabel: def.extraColumnLabel, columnLabels: def.columnLabels, hideDiscounts: def.hideDiscounts, showClientPricing: def.showClientPricing, gstRate: def.gstRate, showDealerGst: def.showDealerGst, ourDiscount: def.ourDiscount, source };
          }),
        );
      }
    } catch {
      // ignore corrupt storage, fall back to defaults
    }
    setHistory(loadHistory());
    // Deep links from the Ctrl+K palette (?line=&q=&edit=1), else the last line this viewer opened.
    const params = new URLSearchParams(window.location.search);
    const line = (params.get("line") ?? remember.get<string>(LINE_KEY, "")) as ProductType;
    if (DEFAULT_PRODUCTS.some((p) => p.type === line)) setActiveTab(line);
    if (params.get("q")) setQuery(params.get("q")!);
    setLoaded(true);
    if (params.get("edit") === "1") setTimeout(() => document.getElementById("pricing-edit")?.click(), 50);
  }, []);

  useEffect(() => {
    if (loaded) remember.set(LINE_KEY, activeTab);
  }, [activeTab, loaded]);

  // Keyboard: E = edit, Ctrl/⌘+S = save, "/" = search. Leaving with unsaved edits asks first.
  useEffect(() => {
    const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && editing) {
        e.preventDefault();
        document.getElementById("pricing-save")?.click();
      } else if (!typing(e.target) && !e.ctrlKey && !e.metaKey) {
        if (e.key === "e" && !editing) document.getElementById("pricing-edit")?.click();
        if (e.key === "/") (e.preventDefault(), document.getElementById("pricing-search")?.focus());
      }
    };
    const onLeave = (e: BeforeUnloadEvent) => {
      if (editing) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeunload", onLeave);
    };
  }, [editing]);

  function patch(type: ProductType, fn: (p: ProductPricing) => ProductPricing) {
    setProducts((prev) => prev.map((p) => (p.type === type ? fn(p) : p)));
  }

  function updateRow(type: ProductType, id: string, field: keyof InverterRow, value: string | number | undefined) {
    patch(type, (p) => ({ ...p, rows: p.rows.map((row) => (row.id === id ? { ...row, [field]: value } : row)) }));
  }

  function addRow(type: ProductType) {
    patch(type, (p) => ({
      ...p,
      rows: [...p.rows, { id: `new-${Date.now()}`, inverterRating: "", modelNo: "", dcInput: "", extraColumn: "", distributorPrice: 0, dealerPrice: 0 }],
    }));
  }

  function removeRow(type: ProductType, id: string) {
    patch(type, (p) => ({ ...p, rows: p.rows.filter((row) => row.id !== id) }));
  }

  function updateSource(type: ProductType, field: keyof PriceSource, value: string) {
    patch(type, (p) => ({ ...p, source: { ...(p.source ?? EMPTY_SOURCE), [field]: value } }));
  }

  function updateTerms(type: ProductType, field: keyof TermsAndConditions, value: string) {
    patch(type, (p) => ({ ...p, terms: { ...p.terms, [field]: value } }));
  }

  function updateLabel(type: ProductType, key: keyof typeof DEFAULT_COLUMN_LABELS, value: string) {
    patch(type, (p) => ({ ...p, columnLabels: { ...p.columnLabels, [key]: value } }));
  }

  function startEdit() {
    setSnapshot(structuredClone(products));
    setEditing(true);
    toast("Editing unlocked — Ctrl+S to save", "info");
  }

  function cancelEdit() {
    if (snapshot) setProducts(snapshot);
    setSnapshot(null);
    setEditing(false);
    toast("Changes discarded", "info");
  }

  function persistHistory(entries: HistoryEntry[]) {
    if (!entries.length) return;
    const next = [...entries, ...history].slice(0, 500);
    setHistory(next);
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {}
  }

  function handleSave() {
    const at = new Date().toISOString();
    const entries: HistoryEntry[] = [];
    if (snapshot) {
      for (const p of products) {
        const before = snapshot.find((s) => s.type === p.type);
        if (!before) continue;
        const changes = diffProduct(before, p);
        if (changes.length) entries.push({ at, product: p.type, label: p.label, changes });
      }
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products.map((p) => ({ ...p, settingsVersion: SETTINGS_VERSION }))));
    } catch {}
    persistHistory(entries);
    setSnapshot(null);
    setEditing(false);
    toast(entries.length ? `Saved — ${entries.reduce((n, e) => n + e.changes.length, 0)} change(s) recorded` : "Saved — no changes");
  }

  function handleReset() {
    // Inside edit mode: load defaults into the form; Save records and persists them, Cancel undoes.
    setProducts(structuredClone(DEFAULT_PRODUCTS));
    toast("Defaults loaded — Save to keep, Cancel to undo", "info");
  }

  if (!loaded) return null;

  const active = products.find((p) => p.type === activeTab)!;
  const source = active.source ?? EMPTY_SOURCE;
  const labels = { ...DEFAULT_COLUMN_LABELS, ...active.columnLabels };
  const gstPct = Math.round((active.gstRate ?? GST_RATE) * 100);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visibleRows = active.rows.filter((r) => {
    const hay = `${r.inverterRating} ${r.modelNo} ${r.dcInput} ${r.extraColumn}`.toLowerCase().replace(/\s+/g, " ");
    return words.every((w) => hay.includes(w) || hay.replace(/\s/g, "").includes(w));
  });
  const shownHistory = historyAll ? history : history.filter((h) => h.product === active.type);

  const text = (v: string) => <span className="text-foreground">{v || "—"}</span>;

  return (
    <div className="min-h-screen bg-surface">
      <AdminHero
        eyebrow="Admin panel · Pricing"
        title="Product pricing"
        subtitle={<>Prices are locked. Click <b className="text-white">Edit</b> to change them — every saved change is recorded in the edit history.</>}
        image="/services/hybrid-solar-systems.webp"
        actions={
          <>
            {editing ? (
              <>
                <button type="button" onClick={handleReset} className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
                  Reset to Default
                </button>
                <button type="button" onClick={cancelEdit} className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
                  Cancel
                </button>
                <button id="pricing-save" type="button" onClick={handleSave} className="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-green-700">
                  Save
                </button>
              </>
            ) : (
              <button id="pricing-edit" type="button" onClick={startEdit} className="rounded-lg bg-brand-red px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">
                🔒 Edit
              </button>
            )}
          </>
        }
      />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        {/* Vertical product-line list */}
        <nav aria-label="Price lists" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Price lists</span>
          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {products.map((product) => (
              <button
                key={product.type}
                type="button"
                onClick={() => setActiveTab(product.type)}
                className={`w-64 shrink-0 rounded-2xl border px-4 py-3 text-left transition lg:w-full ${
                  activeTab === product.type ? "border-brand-red bg-brand-red text-white" : "border-black/5 bg-white text-foreground/80 hover:border-brand-red"
                }`}
              >
                <span className="block text-sm font-semibold leading-snug">{product.label}</span>
                <span className="mt-1 flex items-center justify-between gap-2 text-xs opacity-75">
                  <span className="truncate">{product.source?.supplierName || "Source not set"}</span>
                  <span className="shrink-0">{product.rows.length} SKUs</span>
                </span>
                <span className="mt-2 hidden lg:block">
                  <Sparkline
                    data={product.rows.map((r) => effectivePrices(r, product).our ?? r.distributorPrice).filter((v) => v > 0).sort((a, b) => a - b)}
                    color={activeTab === product.type ? "#ffffff" : "#e94a27"}
                    width={200}
                    height={22}
                    area={false}
                  />
                </span>
              </button>
            ))}
          </div>
        </nav>

        <div className="min-w-0">
          <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-xl font-medium text-foreground">Price Source</h2>
              {!source.supplierName && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">Source not set — please fill</span>
              )}
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-foreground/80">Supplier Name</label>
                {editing ? (
                  <input value={source.supplierName} onChange={(e) => updateSource(active.type, "supplierName", e.target.value)} className={FIELD} />
                ) : (
                  <p className="mt-2 text-sm">{text(source.supplierName)}</p>
                )}
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground/80">Supplier Type</label>
                {editing ? (
                  <select value={source.supplierType} onChange={(e) => updateSource(active.type, "supplierType", e.target.value)} className={FIELD}>
                    <option value="">Select…</option>
                    {SUPPLIER_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                ) : (
                  <p className="mt-2 text-sm">{text(source.supplierType)}</p>
                )}
              </div>
            </div>
          </div>

          {editing && (
            <div className="mt-6 rounded-2xl border border-brand-red/20 bg-surface-warm/40 p-5 shadow-sm">
              <h2 className="font-display text-xl font-medium text-foreground">Price list settings</h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <label className="text-sm font-semibold text-foreground/80 sm:col-span-2 lg:col-span-3">
                  Price list name
                  <input value={active.label} onChange={(e) => patch(active.type, (p) => ({ ...p, label: e.target.value }))} className={FIELD} />
                </label>
                {(["inverterRating", "modelNo", "dcInput", "distributorPrice", "dealerPrice", "rms"] as const).map((k) => (
                  <label key={k} className="text-sm font-semibold text-foreground/80">
                    Column name: {DEFAULT_COLUMN_LABELS[k]}
                    <input value={labels[k]} onChange={(e) => updateLabel(active.type, k, e.target.value)} className={FIELD} />
                  </label>
                ))}
                <label className="text-sm font-semibold text-foreground/80">
                  Column name: extra column
                  <input value={active.extraColumnLabel} onChange={(e) => patch(active.type, (p) => ({ ...p, extraColumnLabel: e.target.value }))} className={FIELD} />
                </label>
                <label className="text-sm font-semibold text-foreground/80">
                  GST rate (%)
                  <input type="number" min={0} step={0.5} value={+(((active.gstRate ?? GST_RATE) * 100).toFixed(2))} onChange={(e) => patch(active.type, (p) => ({ ...p, gstRate: (Number(e.target.value) || 0) / 100 }))} className={FIELD} />
                </label>
                <label className="text-sm font-semibold text-foreground/80">
                  Our discount off distributor (%) — blank = off
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={active.ourDiscount === undefined ? "" : +(active.ourDiscount * 100).toFixed(2)}
                    onChange={(e) => patch(active.type, (p) => ({ ...p, ourDiscount: e.target.value === "" ? undefined : (Number(e.target.value) || 0) / 100 }))}
                    className={FIELD}
                  />
                </label>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!active.showDealerGst} onChange={(e) => patch(active.type, (p) => ({ ...p, showDealerGst: e.target.checked }))} />
                  Show dealer price + GST
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!active.showClientPricing} onChange={(e) => patch(active.type, (p) => ({ ...p, showClientPricing: e.target.checked }))} />
                  Show client prices (+15%)
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!active.hideDiscounts} onChange={(e) => patch(active.type, (p) => ({ ...p, hideDiscounts: !e.target.checked }))} />
                  Show discount tiers
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!active.clientFromDistGst} onChange={(e) => patch(active.type, (p) => ({ ...p, clientFromDistGst: e.target.checked }))} />
                  Client price = Distributor + GST
                </label>
              </div>
            </div>
          )}

          <div className="sticky top-[4.6rem] z-20 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-black/5 bg-white/90 p-3 backdrop-blur-md">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-surface px-3">
              <RiSearchLine className="h-4 w-4 shrink-0 text-muted" />
              <input
                id="pricing-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search models — e.g. 5 kW, SUN-8K, 3-Phase, LV"
                className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              {query && <button type="button" onClick={() => setQuery("")} className="text-xs text-muted hover:text-brand-red">Clear</button>}
            </label>
            <span className="text-sm text-muted">
              {visibleRows.length} of {active.rows.length} models
            </span>
            {editing ? (
              <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-800">● Editing — unsaved · Ctrl+S to save</span>
            ) : (
              <span className="hidden items-center gap-1.5 text-xs text-muted sm:flex"><RiKeyboardLine className="h-4 w-4" /> E edit · / search · Ctrl K jump</span>
            )}
          </div>

          {visibleRows.length === 0 && (
            <div className="mt-4">
              <EmptyState title="No model matches your search" hint={`Nothing in ${active.label} matches “${query}”.`} action={<button type="button" onClick={() => setQuery("")} className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Clear search</button>} />
            </div>
          )}

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleRows.map((row) => {
              const eff = effectivePrices(row, active);
              type PRow = { label: string; value: number; tone?: "green" | "client" | "blue"; field?: "distGstPrice" | "ourPrice" | "ourGstPrice" | "clientPrice"; manual?: boolean };
              const awaited = !editing && row.distributorPrice === 0 && eff.client === undefined && eff.our === undefined;
              const priceRows: PRow[] = awaited ? [] : [
                ...(active.clientExGst ? [] : [{ label: `${labels.distributorPrice} + ${gstPct}% GST`, value: eff.distGst, field: "distGstPrice" as const, manual: eff.manual.distGst }]),
                ...(eff.client !== undefined
                  ? active.clientExGst
                    ? [
                        { label: "Client Price (ex-GST)", value: eff.client, tone: "blue" as const, field: "clientPrice" as const, manual: eff.manual.client },
                        { label: `Client Price + ${gstPct}% GST`, value: Math.round(eff.client * (1 + (active.gstRate ?? 0.05))), tone: "blue" as const },
                      ]
                    : [{ label: `Client Price (${labels.distributorPrice} + ${gstPct}% GST)`, value: eff.client, tone: "blue" as const, field: "clientPrice" as const, manual: eff.manual.client }]
                  : []),
                ...(eff.our !== undefined
                  ? [
                      { label: active.ourDiscount !== undefined ? `Our Price (Dist −${+(active.ourDiscount * 100).toFixed(2)}%, ex-GST)` : "Our Price (ex-GST)", value: eff.our, tone: "green" as const, field: "ourPrice" as const, manual: eff.manual.our },
                      { label: `Our Price + ${gstPct}% GST`, value: eff.ourGst!, tone: "green" as const, field: "ourGstPrice" as const, manual: eff.manual.ourGst },
                    ]
                  : []),
                ...(active.showClientPricing
                  ? [
                      { label: "Client Price (+15%)", value: computeClientPrice(row.distributorPrice), tone: "client" as const },
                      { label: "Client + 5% GST", value: computeClientPriceWithGst(row.distributorPrice), tone: "client" as const },
                    ]
                  : []),
              ];
              const after: { label: string; value: number }[] = [
                ...(active.showDealerGst ? [{ label: `${labels.dealerPrice} + ${gstPct}% GST`, value: computeWithGst(row.dealerPrice, active.gstRate) }] : []),
                ...(!active.hideDiscounts
                  ? [
                      ...DISCOUNT_TIERS_NO_GST.map((d) => ({ label: `−${d * 100}%`, value: computeDiscounted(row.distributorPrice, d) })),
                      ...DISCOUNT_TIERS_WITH_GST.map((d) => ({ label: `−${d * 100}% + 5% GST`, value: computeDiscountedWithGst(row.distributorPrice, d) })),
                    ]
                  : []),
              ];
              const dl = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-black/5 px-4 py-2 text-sm";
              return (
                <article key={row.id} className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                  <header className="bg-surface px-4 py-3">
                    {editing ? (
                      <div className="grid gap-2">
                        <input value={row.inverterRating} onChange={(e) => updateRow(active.type, row.id, "inverterRating", e.target.value)} placeholder={labels.inverterRating} className={`${INPUT} font-semibold`} />
                        <input value={row.modelNo} onChange={(e) => updateRow(active.type, row.id, "modelNo", e.target.value)} placeholder={labels.modelNo} className={INPUT} />
                      </div>
                    ) : (
                      <>
                        <h3 className="font-semibold text-foreground">
                          {active.type === "deye-battery"
                            ? `Deye ${/\b(LV|HV)\b/.test(row.extraColumn) ? "Lithium Battery" : row.extraColumn.replace(/^HV /, "")} — ${row.inverterRating || "—"}`
                            : active.type === "volta-battery"
                              ? `Volta Lithium Battery — ${row.inverterRating} ${row.modelNo}`
                              : row.inverterRating || "—"}
                        </h3>
                        <p className="text-xs text-muted">{labels.modelNo}: {row.modelNo || "—"}</p>
                      </>
                    )}
                  </header>
                  {([["dcInput", labels.dcInput], ["extraColumn", active.extraColumnLabel]] as const).map(([k, label]) => {
                    const v = row[k];
                    // The extra column (Export Control / Compatible Batteries) always stacks as a pill so every card looks the same.
                    const stacked = editing || k === "extraColumn" || v.length > 24;
                    const note = k === "extraColumn" && /required/i.test(v);
                    const pill = k === "extraColumn" && !note;
                    return stacked ? (
                      <div key={k} className="border-t border-black/5 px-4 py-2.5 text-sm">
                        <span className="block text-xs text-muted">{label}</span>
                        {editing ? (
                          <input value={v} onChange={(e) => updateRow(active.type, row.id, k, e.target.value)} className={`${INPUT} mt-1`} />
                        ) : note ? (
                          <span className="mt-1.5 inline-block rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium leading-relaxed text-amber-800 ring-1 ring-amber-200">{v}</span>
                        ) : pill ? (
                          <span className="mt-1.5 inline-block rounded-lg bg-surface px-2.5 py-1 text-xs font-medium leading-relaxed text-foreground/80 ring-1 ring-slate-200">{v || "—"}</span>
                        ) : (
                          <span className="mt-1 block leading-relaxed text-foreground">{v}</span>
                        )}
                      </div>
                    ) : (
                      <div key={k} className={dl}>
                        <span className="text-muted">{label}</span>
                        <span className="text-right text-foreground">{v || "—"}</span>
                      </div>
                    );
                  })}
                  {awaited && (
                    <div className={dl}>
                      <span className="text-muted">Price</span>
                      <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">Price awaited</span>
                    </div>
                  )}
                  {(editing || !active.clientExGst) && <div className={dl}>
                    <span className="font-semibold text-foreground/80">{labels.distributorPrice}</span>
                    {editing ? (
                      <input type="number" min={0} value={row.distributorPrice} onChange={(e) => updateRow(active.type, row.id, "distributorPrice", Number(e.target.value) || 0)} className={`${INPUT} w-32 text-right font-semibold`} />
                    ) : (
                      <span className="font-semibold text-foreground">{formatInr(row.distributorPrice)}</span>
                    )}
                  </div>}
                  {priceRows.map((r) => (
                    <div key={r.label} className={`${dl} ${r.tone === "green" ? "bg-green-50" : r.tone === "blue" ? "bg-surface-warm" : ""}`}>
                      <span className={r.tone === "green" ? "font-semibold text-green-800" : r.tone === "blue" ? "font-semibold text-brand-red-dark" : "text-muted"}>
                        {r.label}
                      </span>
                      {editing && r.field ? (
                        <span className="flex items-center gap-2">
                          {r.manual && (
                            <button type="button" onClick={() => updateRow(active.type, row.id, r.field!, undefined)} className="text-xs font-semibold text-brand-red hover:underline" title="Use the calculated value">
                              ↺ auto
                            </button>
                          )}
                          <input
                            type="number"
                            min={0}
                            value={r.value}
                            onChange={(e) => updateRow(active.type, row.id, r.field!, e.target.value === "" ? undefined : Number(e.target.value) || 0)}
                            className={`${INPUT} w-32 text-right font-semibold ${r.manual ? "border-amber-400" : ""}`}
                          />
                        </span>
                      ) : (
                        <span className={`font-semibold ${r.tone === "blue" ? "text-brand-red-dark" : r.tone ? "text-green-800" : "text-foreground"}`}>{formatInr(r.value)}</span>
                      )}
                    </div>
                  ))}
                  {(editing || row.dealerPrice > 0) && <div className={dl}>
                    <span className="font-semibold text-foreground/80">{labels.dealerPrice}</span>
                    {editing ? (
                      <input type="number" min={0} value={row.dealerPrice} onChange={(e) => updateRow(active.type, row.id, "dealerPrice", Number(e.target.value) || 0)} className={`${INPUT} w-32 text-right font-semibold`} />
                    ) : (
                      <span className="font-semibold text-foreground">{formatInr(row.dealerPrice)}</span>
                    )}
                  </div>}
                  {after.map((r) => (
                    <div key={r.label} className={dl}>
                      <span className="text-muted">{r.label}</span>
                      <span className="text-foreground/80">{formatInr(r.value)}</span>
                    </div>
                  ))}
                  {editing && (
                    <div className="border-t border-black/5 px-4 py-2 text-right">
                      <button type="button" onClick={() => removeRow(active.type, row.id)} className="text-xs font-semibold text-brand-red hover:underline">
                        Remove
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {editing && (
            <button type="button" onClick={() => addRow(active.type)} className="mt-4 rounded-full border border-black/10 px-5 py-2 text-sm font-semibold text-muted hover:border-brand-red">
              + Add Model
            </button>
          )}

          <WhatsAppPriceMessage key={active.type} product={active} products={products} />

          {active.showClientPricing && <WaterHeaterQuote product={active} />}

          <div className="mt-8 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-medium text-foreground">Terms &amp; Conditions of our Proposal — {active.label}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(["priceListDate", "location", "contact"] as const).map((k) => (
                <div key={k} className={k === "location" ? "sm:col-span-2" : ""}>
                  <label className="text-sm font-semibold text-foreground/80">{SOURCE_LABELS[k]}</label>
                  {editing ? (
                    <input value={source[k]} onChange={(e) => updateSource(active.type, k, e.target.value)} className={FIELD} />
                  ) : (
                    <p className="mt-2 text-sm">{text(source[k])}</p>
                  )}
                </div>
              ))}
              {(Object.keys(TERM_LABELS) as (keyof TermsAndConditions)[]).map((k) => (
                <div key={k} className="sm:col-span-2">
                  <label className="text-sm font-semibold text-foreground/80">{k === "rms" ? labels.rms : TERM_LABELS[k]}</label>
                  {editing ? (
                    <input value={active.terms[k]} onChange={(e) => updateTerms(active.type, k, e.target.value)} className={FIELD} />
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed">{text(active.terms[k])}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <details id="history" className="mt-8 scroll-mt-24 rounded-2xl border border-black/5 bg-white p-6 shadow-sm" open={shownHistory.length > 0}>
            <summary className="cursor-pointer font-display text-xl font-medium text-foreground">
              Edit History <span className="text-sm font-normal normal-case text-muted">({shownHistory.length} save{shownHistory.length === 1 ? "" : "s"})</span>
            </summary>
            <label className="mt-4 flex items-center gap-2 text-sm text-muted">
              <input type="checkbox" checked={historyAll} onChange={(e) => setHistoryAll(e.target.checked)} />
              Show all price lists
            </label>
            {shownHistory.length === 0 ? (
              <p className="mt-4 text-sm text-muted">No edits recorded yet.</p>
            ) : (
              <ol className="mt-4 space-y-4">
                {shownHistory.map((h, i) => (
                  <li key={h.at + h.product + i} className="border-l-2 border-brand-red/20 pl-4">
                    <div className="text-xs font-semibold text-muted">
                      {new Date(h.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                      {historyAll && <span className="ml-2 text-brand-red">· {h.label}</span>}
                    </div>
                    <ul className="mt-1 space-y-0.5 text-sm text-foreground/80">
                      {h.changes.map((c, j) => (
                        <li key={j}>{c}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}
          </details>
        </div>
      </div>
    </div>
  );
}
