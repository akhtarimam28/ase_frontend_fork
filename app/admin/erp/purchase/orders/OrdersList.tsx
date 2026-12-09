"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr, labelCls } from "../../../crm/lib/constants";
import { ErrorText, Modal, PageHeader } from "../../../crm/components/ui";
import { PO_STATUSES } from "../../lib/constants";
import type { Product, PurchaseOrder, Vendor, Warehouse } from "../../lib/types";
import { Badge, Empty, Th, rowLink, td, theadRow } from "../../components/ui";

export default function OrdersList() {
  const router = useRouter();
  const [orders, setOrders] = useState<PurchaseOrder[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    api<{ orders: PurchaseOrder[] }>("/purchase-orders").then((r) => setOrders(r.orders)).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <PageHeader title="Purchase Orders" subtitle="Receiving goods against a PO adds them to stock" actions={<button onClick={() => setCreating(true)} className={btnPrimary}>+ Purchase Order</button>} />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className={theadRow}><Th>PO No</Th><Th>Vendor</Th><Th>Date</Th><Th>Expected</Th><Th right>Total</Th><Th>Status</Th></tr></thead>
          <tbody>
            {orders?.map((o) => (
              <tr key={o._id} onClick={() => router.push(`/admin/erp/purchase/orders/${o._id}`)} className={rowLink}>
                <td className={`${td} font-semibold text-foreground`}>{o.poNo}</td>
                <td className={td}>{o.vendor?.name ?? "—"}</td>
                <td className={td}>{fmtDate(o.createdAt)}</td>
                <td className={td}>{fmtDate(o.expectedAt)}</td>
                <td className={`${td} text-right tabular-nums`}>{inr(o.total)}</td>
                <td className={td}><Badge value={o.status} options={PO_STATUSES} /></td>
              </tr>
            ))}
            {orders?.length === 0 && <Empty cols={6}>No purchase orders yet</Empty>}
          </tbody>
        </table>
      </div>
      {creating && <NewOrder onClose={() => setCreating(false)} onSaved={(id) => router.push(`/admin/erp/purchase/orders/${id}`)} />}
    </>
  );
}

function NewOrder({ onClose, onSaved }: { onClose: () => void; onSaved: (id: string) => void }) {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ vendor: "", warehouse: "", gstPct: "5", expectedAt: "", notes: "" });
  const [lines, setLines] = useState([{ product: "", qty: "", unitPrice: "" }]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      api<{ vendors: Vendor[] }>("/vendors"),
      api<{ warehouses: Warehouse[] }>("/warehouses"),
      api<{ products: Product[] }>("/products"),
    ]).then(([v, w, p]) => {
      setVendors(v.vendors);
      setWarehouses(w.warehouses);
      setProducts(p.products);
      setForm((f) => ({ ...f, warehouse: f.warehouse || w.warehouses[0]?._id || "" }));
    }).catch((e) => setError(e.message));
  }, []);

  const setLine = (i: number, patch: Partial<(typeof lines)[number]>) => setLines(lines.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  const subtotal = lines.reduce((s, l) => s + Number(l.qty || 0) * Number(l.unitPrice || 0), 0);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      const items = lines.filter((l) => l.product && Number(l.qty) > 0).map((l) => ({ product: l.product, qty: Number(l.qty), unitPrice: Number(l.unitPrice || 0) }));
      const r = await api<{ order: PurchaseOrder }>("/purchase-orders", {
        body: { vendor: form.vendor, warehouse: form.warehouse, items, gstRate: Number(form.gstPct) / 100, expectedAt: form.expectedAt || undefined, notes: form.notes || undefined },
      });
      onSaved(r.order._id);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title="New Purchase Order" onClose={onClose}>
      <form onSubmit={save} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Vendor *</label>
            <select value={form.vendor} onChange={(e) => setForm({ ...form, vendor: e.target.value })} className={inputCls}>
              <option value="">Select…</option>
              {vendors.map((v) => <option key={v._id} value={v._id}>{v.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Deliver to</label>
            <select value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} className={inputCls}>
              {warehouses.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
            </select>
          </div>
          <div><label className={labelCls}>Expected</label><input type="date" value={form.expectedAt} onChange={(e) => setForm({ ...form, expectedAt: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>GST %</label><input type="number" step="any" value={form.gstPct} onChange={(e) => setForm({ ...form, gstPct: e.target.value })} className={inputCls} /></div>
        </div>
        <div className="space-y-2">
          {lines.map((l, i) => (
            <div key={i} className="flex gap-2">
              <select
                value={l.product}
                onChange={(e) => setLine(i, { product: e.target.value, unitPrice: l.unitPrice || String(products.find((p) => p._id === e.target.value)?.purchasePrice || "") })}
                className={inputCls}
              >
                <option value="">Select item…</option>
                {products.map((p) => <option key={p._id} value={p._id}>{p.sku} · {p.name}</option>)}
              </select>
              <input type="number" min="0" step="any" placeholder="Qty" value={l.qty} onChange={(e) => setLine(i, { qty: e.target.value })} className={`${inputCls} w-24`} />
              <input type="number" min="0" step="any" placeholder="Rate" value={l.unitPrice} onChange={(e) => setLine(i, { unitPrice: e.target.value })} className={`${inputCls} w-32`} />
              <button type="button" onClick={() => setLines(lines.filter((_, j) => j !== i))} className="px-2 text-muted/70 hover:text-red-600" aria-label="Remove line">×</button>
            </div>
          ))}
          <button type="button" onClick={() => setLines([...lines, { product: "", qty: "", unitPrice: "" }])} className="text-sm font-semibold text-brand-red">+ Add line</button>
        </div>
        <div className="text-right text-sm text-muted">
          Subtotal {inr(subtotal)} · Total incl. GST <span className="font-bold text-foreground">{inr(subtotal * (1 + Number(form.gstPct || 0) / 100))}</span>
        </div>
        <div><label className={labelCls}>Notes</label><textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} /></div>
        <ErrorText error={error} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!form.vendor} className={btnPrimary}>Create Draft</button>
        </div>
      </form>
    </Modal>
  );
}
