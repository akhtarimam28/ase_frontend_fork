"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../../crm/lib/api";
import { btnSecondary, card, fmtDate, inr } from "../../../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../../../crm/components/ui";
import { MOVE_TYPES, categoryLabel } from "../../../lib/constants";
import type { Product, StockMove } from "../../../lib/types";
import { Badge, Empty, Th, td, theadRow } from "../../../components/ui";
import { ProductForm } from "../../Inventory";

export default function ProductLedger() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<{ product: Product; moves: StockMove[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);

  const load = useCallback(() => {
    api<{ product: Product; moves: StockMove[] }>(`/products/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  if (error) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-muted">Loading…</p>;
  const { product: p, moves } = data;

  return (
    <>
      <Link href="/admin/erp/inventory" className="text-sm text-brand-red">← Inventory</Link>
      <PageHeader
        title={p.name}
        subtitle={`${p.sku} · ${categoryLabel(p.category)} · ${p.onHand} ${p.unit} on hand · Buy ${inr(p.purchasePrice)} / Sell ${inr(p.salePrice)}`}
        actions={<button onClick={() => setEditing(true)} className={btnSecondary}>Edit</button>}
      />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Date</Th><Th>Type</Th><Th right>Qty</Th><Th>Warehouse</Th><Th>Reference</Th><Th>Note</Th><Th>By</Th></tr></thead>
          <tbody>
            {moves.map((m) => (
              <tr key={m._id} className="border-b border-black/5">
                <td className={td}>{fmtDate(m.createdAt, true)}</td>
                <td className={td}><Badge value={m.type} options={MOVE_TYPES} /></td>
                <td className={`${td} text-right font-semibold tabular-nums ${m.qty < 0 ? "text-red-600" : "text-emerald-700"}`}>{m.qty > 0 ? `+${m.qty}` : m.qty}</td>
                <td className={td}>{m.warehouse?.name}</td>
                <td className={td}>
                  {m.purchaseOrder && <Link className="text-brand-red" href={`/admin/erp/purchase/orders/${m.purchaseOrder._id}`}>{m.purchaseOrder.poNo}</Link>}
                  {m.project && <Link className="text-brand-red" href={`/admin/erp/projects/${m.project._id}`}>{m.project.projectNo}</Link>}
                </td>
                <td className={`${td} text-muted`}>{m.note}</td>
                <td className={td}>{m.by?.name}</td>
              </tr>
            ))}
            {moves.length === 0 && <Empty cols={7}>No stock movements yet</Empty>}
          </tbody>
        </table>
      </div>
      {editing && <ProductForm product={p} onClose={() => setEditing(false)} onSaved={() => { setEditing(false); load(); }} />}
    </>
  );
}
