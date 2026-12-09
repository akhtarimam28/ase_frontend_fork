"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api, compact } from "../../crm/lib/api";
import { btnPrimary, btnSecondary, card, inputCls, inr, labelCls } from "../../crm/lib/constants";
import { ErrorText, Modal, PageHeader } from "../../crm/components/ui";
import { PRODUCT_CATEGORIES, categoryLabel } from "../lib/constants";
import type { Product, Warehouse } from "../lib/types";
import { Empty, Th, rowLink, td, theadRow } from "../components/ui";

export default function Inventory() {
  const router = useRouter();
  const params = useSearchParams();
  const lowOnly = params.get("low") === "1";
  const [products, setProducts] = useState<Product[] | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [adjusting, setAdjusting] = useState(false);

  const load = useCallback(() => {
    api<{ products: Product[] }>("/products?active=all").then((r) => setProducts(r.products)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  const q = search.toLowerCase();
  const rows = products?.filter(
    (p) =>
      (!category || p.category === category) &&
      (!lowOnly || (p.reorderLevel > 0 && p.onHand <= p.reorderLevel)) &&
      (!q || `${p.sku} ${p.name} ${p.brand ?? ""} ${p.modelNo ?? ""}`.toLowerCase().includes(q))
  );
  const value = rows?.reduce((sum, p) => sum + p.onHand * p.purchasePrice, 0) ?? 0;

  return (
    <>
      <PageHeader
        title="Inventory"
        subtitle={`Stock value ${inr(value)} at purchase price`}
        actions={
          <>
            <button onClick={() => setAdjusting(true)} className={btnSecondary}>Stock Adjustment</button>
            <button onClick={() => setEditing("new")} className={btnPrimary}>+ Product</button>
          </>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <input placeholder="Search SKU, name, model…" value={search} onChange={(e) => setSearch(e.target.value)} className={`${inputCls} max-w-xs`} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={`${inputCls} w-auto`}>
          <option value="">All categories</option>
          {PRODUCT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={lowOnly} onChange={(e) => router.replace(`/admin/erp/inventory${e.target.checked ? "?low=1" : ""}`)} />
          Low stock only
        </label>
      </div>
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead>
            <tr className={theadRow}>
              <Th>SKU</Th><Th>Product</Th><Th>Category</Th><Th right>On Hand</Th><Th right>Reorder</Th><Th right>Buy</Th><Th right>Sell</Th><Th />
            </tr>
          </thead>
          <tbody>
            {rows?.map((p) => {
              const low = p.reorderLevel > 0 && p.onHand <= p.reorderLevel;
              return (
                <tr key={p._id} onClick={() => router.push(`/admin/erp/inventory/products/${p._id}`)} className={`${rowLink} ${p.active ? "" : "opacity-50"}`}>
                  <td className={`${td} font-mono text-xs`}>{p.sku}</td>
                  <td className={td}>
                    <div className="font-semibold text-foreground">{p.name}</div>
                    <div className="text-xs text-muted/70">{[p.brand, p.modelNo].filter(Boolean).join(" · ")}</div>
                  </td>
                  <td className={td}>{categoryLabel(p.category)}</td>
                  <td className={`${td} text-right font-semibold tabular-nums ${low ? "text-red-600" : ""}`}>{p.onHand} {p.unit}</td>
                  <td className={`${td} text-right tabular-nums text-muted`}>{p.reorderLevel || "—"}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(p.purchasePrice)}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(p.salePrice)}</td>
                  <td className={td}>
                    <button onClick={(e) => { e.stopPropagation(); setEditing(p); }} className="text-xs font-semibold text-brand-red">Edit</button>
                  </td>
                </tr>
              );
            })}
            {rows?.length === 0 && <Empty cols={8}>No products</Empty>}
          </tbody>
        </table>
      </div>
      {editing && <ProductForm product={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
      {adjusting && <AdjustStock products={products ?? []} onClose={() => setAdjusting(false)} onSaved={() => { setAdjusting(false); load(); }} />}
    </>
  );
}

export function ProductForm({ product, onClose, onSaved }: { product: Product | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    sku: product?.sku ?? "",
    name: product?.name ?? "",
    category: product?.category ?? "panel",
    brand: product?.brand ?? "",
    modelNo: product?.modelNo ?? "",
    unit: product?.unit ?? "nos",
    hsn: product?.hsn ?? "",
    gstPct: String(Math.round((product?.gstRate ?? 0.05) * 1000) / 10),
    purchasePrice: String(product?.purchasePrice ?? ""),
    salePrice: String(product?.salePrice ?? ""),
    reorderLevel: String(product?.reorderLevel ?? ""),
    wattage: String(product?.wattage ?? ""),
    capacityKw: String(product?.capacityKw ?? ""),
    capacityAh: String(product?.capacityAh ?? ""),
    voltage: String(product?.voltage ?? ""),
    warrantyYears: String(product?.warrantyYears ?? ""),
    performanceWarrantyYears: String(product?.performanceWarrantyYears ?? ""),
    datasheets: (product?.datasheets ?? []).join("\n"),
  });
  const [active, setActive] = useState(product?.active ?? true);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { gstPct, datasheets, ...rest } = form;
    const body = { ...compact(rest), gstRate: Number(gstPct) / 100, active, datasheets: datasheets.split("\n").map((x) => x.trim()).filter(Boolean) };
    try {
      await api(product ? `/products/${product._id}` : "/products", { method: product ? "PATCH" : "POST", body });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const field = (k: keyof typeof form, label: string, type = "text") => (
    <div><label className={labelCls}>{label}</label><input type={type} step="any" value={form[k]} onChange={set(k)} className={inputCls} /></div>
  );

  return (
    <Modal title={product ? `Edit ${product.sku}` : "New Product"} onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        {field("sku", "SKU *")}
        {field("name", "Name *")}
        <div>
          <label className={labelCls}>Category</label>
          <select value={form.category} onChange={set("category")} className={inputCls}>
            {PRODUCT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
        {field("unit", "Unit (nos, m, set…)")}
        {field("brand", "Brand")}
        {field("modelNo", "Model No")}
        {field("hsn", "HSN")}
        {field("gstPct", "GST %", "number")}
        {field("purchasePrice", "Purchase Price (₹)", "number")}
        {field("salePrice", "Sale Price (₹)", "number")}
        {field("reorderLevel", "Reorder Level", "number")}
        {form.category === "panel" && field("wattage", "Panel Wattage (Wp) *for solar quotes", "number")}
        {form.category === "inverter" && field("capacityKw", "Inverter Capacity (kW)", "number")}
        {form.category === "battery" && field("capacityAh", "Battery Capacity (Ah)", "number")}
        {form.category === "battery" && field("voltage", "Battery Voltage (V)", "number")}
        {field("warrantyYears", "Product Warranty (years)", "number")}
        {form.category === "panel" && field("performanceWarrantyYears", "Performance Warranty (years)", "number")}
        <div className="sm:col-span-full">
          <label className="mb-1 block text-xs font-semibold text-muted">Datasheet / brochure page images (one URL per line, e.g. /datasheets/deye-sun-5k-1.jpg) — added at the end of quotations</label>
          <textarea rows={2} value={form.datasheets} onChange={(e) => setForm({ ...form, datasheets: e.target.value })} className="w-full rounded-lg border border-black/15 px-3 py-2 font-mono text-xs" />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active</label>
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!form.sku || !form.name} className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}

function AdjustStock({ products, onClose, onSaved }: { products: Product[]; onClose: () => void; onSaved: () => void }) {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [form, setForm] = useState({ product: "", warehouse: "", qty: "", note: "" });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ warehouses: Warehouse[] }>("/warehouses").then((r) => {
      setWarehouses(r.warehouses);
      setForm((f) => ({ ...f, warehouse: f.warehouse || r.warehouses[0]?._id || "" }));
    });
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api("/stock/adjust", { body: { ...form, qty: Number(form.qty) } });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title="Stock Adjustment" onClose={onClose}>
      <form onSubmit={save} className="space-y-4">
        <p className="text-sm text-muted">Use for opening stock, damage, or count corrections. Positive adds, negative removes.</p>
        <div>
          <label className={labelCls}>Product</label>
          <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className={inputCls}>
            <option value="">Select…</option>
            {products.filter((p) => p.active).map((p) => <option key={p._id} value={p._id}>{p.sku} · {p.name}</option>)}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Warehouse</label>
            <select value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} className={inputCls}>
              {warehouses.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
            </select>
          </div>
          <div><label className={labelCls}>Qty (+/−)</label><input type="number" step="any" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} className={inputCls} /></div>
        </div>
        <div><label className={labelCls}>Reason *</label><input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className={inputCls} /></div>
        <ErrorText error={error} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!form.product || !form.qty || !form.note} className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}
