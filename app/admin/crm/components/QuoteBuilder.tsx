"use client";

import { useState } from "react";
import { DEFAULT_PRODUCTS, GST_RATE, STORAGE_KEY, type ProductPricing } from "@/app/admin/pricing/data";
import { api } from "../lib/api";
import { btnPrimary, btnSecondary, inputCls, inr, labelCls } from "../lib/constants";
import type { Quotation, QuoteItem } from "../lib/types";
import { ErrorText } from "./ui";

// Same price list the Pricing Admin page edits (it saves overrides to localStorage).
// The builder only renders inside a modal opened on click, so window is always defined.
function loadProducts(): ProductPricing[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall back to defaults
  }
  return DEFAULT_PRODUCTS;
}

const emptyItem = (): QuoteItem => ({ description: "", modelNo: "", qty: 1, unitPrice: 0 });

export default function QuoteBuilder({ leadId, onSaved, onCancel }: { leadId: string; onSaved: (q: Quotation) => void; onCancel: () => void }) {
  const [products] = useState<ProductPricing[]>(loadProducts);
  const [items, setItems] = useState<QuoteItem[]>([emptyItem()]);
  const [discountPct, setDiscountPct] = useState(0);
  const [gstPct, setGstPct] = useState(GST_RATE * 100);
  const [validTill, setValidTill] = useState(() => new Date(Date.now() + 15 * 864e5).toISOString().slice(0, 10));
  const [terms, setTerms] = useState(() => Object.values(products[0]?.terms ?? {}).join("\n"));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const update = (i: number, patch: Partial<QuoteItem>) => setItems((list) => list.map((it, j) => (j === i ? { ...it, ...patch } : it)));

  function addProduct(value: string) {
    const [type, id] = value.split(":");
    const product = products.find((p) => p.type === type);
    const row = product?.rows.find((r) => r.id === id);
    if (!product || !row) return;
    const item = { description: `${product.label} Inverter ${row.inverterRating}`, modelNo: row.modelNo, qty: 1, unitPrice: row.dealerPrice };
    setItems((list) => (list.length === 1 && !list[0].description ? [item] : [...list, item]));
  }

  const subtotal = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
  const afterDiscount = subtotal * (1 - discountPct / 100);
  const gst = afterDiscount * (gstPct / 100);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ quotation: Quotation }>("/quotations", {
        body: {
          lead: leadId,
          items: items.filter((i) => i.description.trim()),
          discountPct,
          gstRate: gstPct / 100,
          validTill,
          terms,
        },
      });
      onSaved(r.quotation);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <ErrorText error={error} />
      <div>
        <label className={labelCls}>Add from price list</label>
        <select value="" onChange={(e) => addProduct(e.target.value)} className={inputCls}>
          <option value="">Select inverter…</option>
          {products.map((p) => (
            <optgroup key={p.type} label={p.label}>
              {p.rows.map((r) => (
                <option key={r.id} value={`${p.type}:${r.id}`}>
                  {r.inverterRating} — {r.modelNo} — {inr(r.dealerPrice)}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <div className="hidden grid-cols-[1fr_8rem_4rem_7rem_2rem] gap-2 text-xs font-semibold uppercase text-muted sm:grid">
          <span>Description</span><span>Model</span><span>Qty</span><span>Unit ₹</span><span />
        </div>
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_8rem_4rem_7rem_2rem]">
            <input placeholder="Panels, inverter, structure, installation…" value={it.description} onChange={(e) => update(i, { description: e.target.value })} className={`${inputCls} col-span-2 sm:col-span-1`} />
            <input placeholder="Model" value={it.modelNo} onChange={(e) => update(i, { modelNo: e.target.value })} className={inputCls} />
            <input type="number" min={1} value={it.qty} onChange={(e) => update(i, { qty: Number(e.target.value) || 0 })} className={inputCls} />
            <input type="number" min={0} value={it.unitPrice} onChange={(e) => update(i, { unitPrice: Number(e.target.value) || 0 })} className={inputCls} />
            <button type="button" onClick={() => setItems((l) => (l.length > 1 ? l.filter((_, j) => j !== i) : [emptyItem()]))} className="text-lg text-muted/70 hover:text-red-600" aria-label="Remove line">
              ×
            </button>
          </div>
        ))}
        <button type="button" onClick={() => setItems((l) => [...l, emptyItem()])} className="text-sm font-semibold text-brand-red">
          + Add line
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelCls}>Discount %</label>
          <input type="number" min={0} max={100} step="0.5" value={discountPct} onChange={(e) => setDiscountPct(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>GST %</label>
          <input type="number" min={0} max={28} step="0.5" value={gstPct} onChange={(e) => setGstPct(Number(e.target.value) || 0)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Valid Till</label>
          <input type="date" value={validTill} onChange={(e) => setValidTill(e.target.value)} className={inputCls} />
        </div>
      </div>
      <div>
        <label className={labelCls}>Terms & Conditions</label>
        <textarea rows={4} value={terms} onChange={(e) => setTerms(e.target.value)} className={inputCls} />
      </div>
      <div className="rounded-lg bg-surface p-4 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
        {discountPct > 0 && <div className="flex justify-between text-muted"><span>Discount ({discountPct}%)</span><span>−{inr(subtotal - afterDiscount)}</span></div>}
        <div className="flex justify-between text-muted"><span>GST ({gstPct}%)</span><span>{inr(gst)}</span></div>
        <div className="mt-2 flex justify-between border-t border-black/5 pt-2 text-base font-bold"><span>Total</span><span>{inr(afterDiscount + gst)}</span></div>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={btnSecondary}>Cancel</button>
        <button type="button" onClick={save} disabled={busy || !items.some((i) => i.description.trim())} className={btnPrimary}>
          {busy ? "Saving…" : "Create Quotation"}
        </button>
      </div>
    </div>
  );
}
