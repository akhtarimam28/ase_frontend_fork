"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr } from "../../../../crm/lib/constants";
import { ErrorText, Modal } from "../../../../crm/components/ui";
import { PO_STATUSES } from "../../../lib/constants";
import type { POStatus, PurchaseOrder } from "../../../lib/types";
import { Badge, Th, td, theadRow } from "../../../components/ui";

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const [po, setPO] = useState<PurchaseOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [receiving, setReceiving] = useState(false);

  const load = useCallback(() => {
    api<{ order: PurchaseOrder }>(`/purchase-orders/${id}`).then((r) => setPO(r.order)).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function setStatus(status: POStatus) {
    try {
      await api(`/purchase-orders/${id}`, { method: "PATCH", body: { status } });
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error && !po) return <ErrorText error={error} />;
  if (!po) return <p className="text-sm text-muted">Loading…</p>;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/admin/erp/purchase/orders" className="text-sm text-brand-red">← Purchase Orders</Link>
        <div className="flex flex-wrap gap-2">
          {po.status === "draft" && <button onClick={() => setStatus("ordered")} className={btnSecondary}>Mark Ordered</button>}
          {["draft", "ordered"].includes(po.status) && <button onClick={() => confirm(`Cancel ${po.poNo}?`) && setStatus("cancelled")} className={`${btnSecondary} text-red-600`}>Cancel PO</button>}
          {["ordered", "partial"].includes(po.status) && <button onClick={() => setReceiving(true)} className={btnSecondary}>Receive Goods</button>}
          <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
        </div>
      </div>
      <ErrorText error={error} />

      <div className={`${card} mx-auto max-w-4xl p-8 print:border-0 print:shadow-none`}>
        <div className="flex flex-wrap justify-between gap-4 border-b border-black/5 pb-6">
          <div>
            <div className="font-display text-2xl font-medium text-foreground">Astral Solar and Engineering</div>
            <div className="text-sm text-muted">Purchase Order</div>
          </div>
          <div className="text-right text-sm">
            <div className="font-bold text-foreground">{po.poNo}</div>
            <div>Date: {fmtDate(po.createdAt)}</div>
            {po.expectedAt && <div>Expected: {fmtDate(po.expectedAt)}</div>}
            <div className="mt-1 print:hidden"><Badge value={po.status} options={PO_STATUSES} /></div>
          </div>
        </div>
        <div className="grid gap-4 py-6 text-sm sm:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase text-muted">Vendor</div>
            <div className="font-semibold">{po.vendor.name}</div>
            {po.vendor.address && <div className="whitespace-pre-wrap">{po.vendor.address}</div>}
            {po.vendor.gstin && <div>GSTIN: {po.vendor.gstin}</div>}
            {po.vendor.phone && <div>{po.vendor.phone}</div>}
          </div>
          <div>
            <div className="text-xs font-semibold uppercase text-muted">Deliver to</div>
            <div className="font-semibold">{po.warehouse?.name}</div>
          </div>
        </div>
        <table className="w-full text-left text-sm">
          <thead><tr className={theadRow}><Th>Item</Th><Th right>Qty</Th><Th right>Received</Th><Th right>Rate</Th><Th right>Amount</Th></tr></thead>
          <tbody>
            {po.items.map((i) => (
              <tr key={i._id} className="border-b border-black/5">
                <td className={td}>{i.product?.name} <span className="text-xs text-muted/70">{i.product?.sku}</span></td>
                <td className={`${td} text-right tabular-nums`}>{i.qty} {i.product?.unit}</td>
                <td className={`${td} text-right tabular-nums ${i.receivedQty >= i.qty ? "text-emerald-700" : ""}`}>{i.receivedQty}</td>
                <td className={`${td} text-right tabular-nums`}>{inr(i.unitPrice)}</td>
                <td className={`${td} text-right tabular-nums`}>{inr(i.qty * i.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-4 w-64 space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{inr(po.subtotal)}</span></div>
          <div className="flex justify-between"><span>GST ({Math.round(po.gstRate * 1000) / 10}%)</span><span className="tabular-nums">{inr(po.gstAmount)}</span></div>
          <div className="flex justify-between border-t border-black/5 pt-1 font-bold"><span>Total</span><span className="tabular-nums">{inr(po.total)}</span></div>
        </div>
        {po.notes && <p className="mt-6 whitespace-pre-wrap text-sm text-muted">{po.notes}</p>}
      </div>
      {receiving && <Receive po={po} onClose={() => setReceiving(false)} onSaved={(o) => { setReceiving(false); setPO(o); }} />}
    </>
  );
}

function Receive({ po, onClose, onSaved }: { po: PurchaseOrder; onClose: () => void; onSaved: (po: PurchaseOrder) => void }) {
  const pending = po.items.filter((i) => i.receivedQty < i.qty);
  const [qty, setQty] = useState<Record<string, string>>(Object.fromEntries(pending.map((i) => [i._id, String(i.qty - i.receivedQty)])));
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      const items = Object.entries(qty).filter(([, q]) => Number(q) > 0).map(([itemId, q]) => ({ itemId, qty: Number(q) }));
      const r = await api<{ order: PurchaseOrder }>(`/purchase-orders/${po._id}/receive`, { body: { items } });
      onSaved(r.order);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title={`Receive Goods · ${po.poNo}`} onClose={onClose}>
      <form onSubmit={save} className="space-y-3">
        {pending.map((i) => (
          <div key={i._id} className="flex items-center gap-3 text-sm">
            <span className="flex-1">{i.product?.name} <span className="text-xs text-muted/70">({i.qty - i.receivedQty} pending)</span></span>
            <input type="number" min="0" step="any" max={i.qty - i.receivedQty} value={qty[i._id] ?? ""} onChange={(e) => setQty({ ...qty, [i._id]: e.target.value })} className={`${inputCls} w-28`} />
          </div>
        ))}
        <ErrorText error={error} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" className={btnPrimary}>Add to Stock</button>
        </div>
      </form>
    </Modal>
  );
}
