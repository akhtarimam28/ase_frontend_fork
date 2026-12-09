"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api, compact } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr, labelCls } from "../../../crm/lib/constants";
import { ErrorText, Modal, PageHeader } from "../../../crm/components/ui";
import { useCurrentUser } from "../../../crm/components/CrmShell";
import { INVOICE_STATUSES, MOVE_TYPES, PROJECT_STAGES, SYSTEM_TYPES } from "../../lib/constants";
import type { Invoice, Product, Project, ProjectStage, StockMove, Warehouse } from "../../lib/types";
import { Badge, Empty, Th, td, theadRow } from "../../components/ui";

type Detail = { project: Project; moves: StockMove[]; invoices: Invoice[] };

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const me = useCurrentUser();
  const isAdmin = me.role === "admin";
  const [data, setData] = useState<Detail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [issuing, setIssuing] = useState<"issue" | "return" | null>(null);

  const load = useCallback(() => {
    api<Detail>(`/projects/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function setStage(stage: ProjectStage) {
    try {
      await api(`/projects/${id}/stage`, { method: "PATCH", body: { stage } });
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function createInvoice() {
    try {
      const r = await api<{ invoice: Invoice }>(`/invoices/from-project/${id}`, { method: "POST" });
      router.push(`/admin/erp/invoices/${r.invoice._id}`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error && !data) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-muted">Loading…</p>;
  const { project: p, moves, invoices } = data;

  // Net quantity at site per product (issues are negative moves).
  const atSite = new Map<string, { name: string; unit: string; qty: number }>();
  for (const m of moves) {
    if (typeof m.product === "string") continue;
    const row = atSite.get(m.product._id) ?? { name: m.product.name, unit: m.product.unit, qty: 0 };
    row.qty -= m.qty;
    atSite.set(m.product._id, row);
  }

  return (
    <>
      <Link href="/admin/erp/projects" className="text-sm text-brand-red print:hidden">← Projects</Link>
      <PageHeader
        title={`${p.projectNo} · ${p.customer?.name ?? ""}`}
        subtitle={`${p.capacityKW ?? "—"} kW ${p.systemType ?? ""} · Lead ${p.lead?.leadNo ?? ""}`}
        actions={
          isAdmin && (
            <>
              <button onClick={() => setEditing(true)} className={btnSecondary}>Edit</button>
              <Link href={`/admin/erp/projects/${id}/net-metering`} className={btnSecondary}>Net-metering pack</Link>
              <button onClick={() => setIssuing("return")} className={btnSecondary}>Return Material</button>
              <button onClick={() => setIssuing("issue")} className={btnSecondary}>Issue Material</button>
              <button onClick={createInvoice} className={btnPrimary}>+ Invoice</button>
            </>
          )
        }
      />
      <ErrorText error={error} />

      <div className="mb-6 flex flex-wrap gap-2">
        {PROJECT_STAGES.map((s) => (
          <button
            key={s.value}
            disabled={!isAdmin}
            onClick={() => s.value !== p.stage && setStage(s.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              s.value === p.stage ? `${s.color} ring-2 ring-brand-red/30` : "border border-black/5 text-muted hover:border-brand-red disabled:hover:border-black/5"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className={`${card} p-5 text-sm`}>
          <h2 className="font-display text-xl font-medium mb-3 text-muted">Details</h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="text-muted">Phone</dt><dd>{p.customer?.phone ?? "—"}</dd>
            <dt className="text-muted">Address</dt><dd>{[p.customer?.address, p.customer?.city, p.customer?.state, p.customer?.pincode].filter(Boolean).join(", ") || "—"}</dd>
            <dt className="text-muted">Contract</dt><dd>{inr(p.contractValue)}</dd>
            <dt className="text-muted">Quotation</dt>
            <dd>{p.quotation ? <Link className="text-brand-red" href={`/admin/crm/quotations/${p.quotation._id}`}>{p.quotation.quoteNo}</Link> : "—"}</dd>
            <dt className="text-muted">Owner</dt><dd>{p.assignedTo?.name ?? "—"}</dd>
            <dt className="text-muted">Install date</dt><dd>{fmtDate(p.installDate)}</dd>
            <dt className="text-muted">DISCOM app</dt><dd>{p.discomAppNo || "—"}</dd>
            <dt className="text-muted">Commissioned</dt><dd>{fmtDate(p.commissionedAt)}</dd>
          </dl>
          {p.notes && <p className="mt-3 whitespace-pre-wrap text-muted">{p.notes}</p>}
          <Link href={`/admin/crm/leads/${p.lead?._id}`} className="mt-4 inline-block text-brand-red">Open lead in CRM →</Link>
        </div>

        <div className={`${card} p-5 lg:col-span-2`}>
          <h2 className="font-display text-xl font-medium mb-3 text-muted">Material at Site</h2>
          {atSite.size === 0 ? (
            <p className="text-sm text-muted/70">Nothing issued yet</p>
          ) : (
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {[...atSite.values()].filter((r) => r.qty !== 0).map((r) => (
                <li key={r.name} className="flex justify-between rounded-lg bg-surface px-3 py-2"><span>{r.name}</span><span className="font-semibold tabular-nums">{r.qty} {r.unit}</span></li>
              ))}
            </ul>
          )}
          <h3 className="font-display text-xl font-medium mb-2 mt-6 text-muted">Stage History</h3>
          <ol className="space-y-1 text-sm">
            {p.stageHistory.slice().reverse().map((h, i) => (
              <li key={i} className="flex flex-wrap gap-2"><Badge value={h.stage} options={PROJECT_STAGES} /><span className="text-muted">{fmtDate(h.at, true)} · {h.by?.name ?? ""}</span></li>
            ))}
          </ol>
        </div>
      </div>

      {isAdmin && (
        <div className={`${card} mt-6 overflow-x-auto`}>
          <h2 className="font-display text-xl font-medium px-5 pt-5 text-muted">Invoices</h2>
          <table className="mt-3 w-full min-w-[600px] text-left text-sm">
            <thead><tr className={theadRow}><Th>Invoice</Th><Th>Date</Th><Th right>Total</Th><Th right>Paid</Th><Th>Status</Th></tr></thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv._id} onClick={() => router.push(`/admin/erp/invoices/${inv._id}`)} className="cursor-pointer border-b border-black/5 hover:bg-surface">
                  <td className={`${td} font-semibold text-foreground`}>{inv.invoiceNo}</td>
                  <td className={td}>{fmtDate(inv.issuedAt ?? inv.createdAt)}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(inv.total)}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(inv.amountPaid)}</td>
                  <td className={td}><Badge value={inv.status} options={INVOICE_STATUSES} /></td>
                </tr>
              ))}
              {invoices.length === 0 && <Empty cols={5}>No invoices yet</Empty>}
            </tbody>
          </table>
        </div>
      )}

      <div className={`${card} mt-6 overflow-x-auto`}>
        <h2 className="font-display text-xl font-medium px-5 pt-5 text-muted">Material Movements</h2>
        <table className="mt-3 w-full min-w-[600px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Date</Th><Th>Item</Th><Th>Type</Th><Th right>Qty</Th><Th>Warehouse</Th><Th>By</Th></tr></thead>
          <tbody>
            {moves.map((m) => (
              <tr key={m._id} className="border-b border-black/5">
                <td className={td}>{fmtDate(m.createdAt, true)}</td>
                <td className={td}>{typeof m.product === "string" ? "—" : m.product.name}</td>
                <td className={td}><Badge value={m.type} options={MOVE_TYPES} /></td>
                <td className={`${td} text-right tabular-nums`}>{-m.qty}</td>
                <td className={td}>{m.warehouse?.name}</td>
                <td className={td}>{m.by?.name}</td>
              </tr>
            ))}
            {moves.length === 0 && <Empty cols={6}>No movements</Empty>}
          </tbody>
        </table>
      </div>

      {editing && <EditProject project={p} onClose={() => setEditing(false)} onSaved={() => { setEditing(false); load(); }} />}
      {issuing && <IssueMaterial projectId={id} mode={issuing} onClose={() => setIssuing(null)} onSaved={() => { setIssuing(null); load(); }} />}
    </>
  );
}

function EditProject({ project, onClose, onSaved }: { project: Project; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    capacityKW: project.capacityKW?.toString() ?? "",
    systemType: project.systemType ?? "",
    contractValue: project.contractValue?.toString() ?? "",
    installDate: project.installDate?.slice(0, 10) ?? "",
    discomAppNo: project.discomAppNo ?? "",
    notes: project.notes ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api(`/projects/${project._id}`, { method: "PATCH", body: compact(form) });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title="Edit Project" onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div><label className={labelCls}>Capacity (kW)</label><input type="number" step="0.01" value={form.capacityKW} onChange={set("capacityKW")} className={inputCls} /></div>
        <div>
          <label className={labelCls}>System Type</label>
          <select value={form.systemType} onChange={set("systemType")} className={inputCls}>
            <option value="">—</option>
            {SYSTEM_TYPES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>Contract Value (₹)</label><input type="number" value={form.contractValue} onChange={set("contractValue")} className={inputCls} /></div>
        <div><label className={labelCls}>Install Date</label><input type="date" value={form.installDate} onChange={set("installDate")} className={inputCls} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>DISCOM Application No.</label><input value={form.discomAppNo} onChange={set("discomAppNo")} className={inputCls} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Notes</label><textarea rows={3} value={form.notes} onChange={set("notes")} className={inputCls} /></div>
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}

function IssueMaterial({ projectId, mode, onClose, onSaved }: { projectId: string; mode: "issue" | "return"; onClose: () => void; onSaved: () => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [warehouse, setWarehouse] = useState("");
  const [lines, setLines] = useState([{ product: "", qty: "" }]);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ warehouses: Warehouse[] }>("/warehouses").then((r) => {
      setWarehouses(r.warehouses);
      setWarehouse((w) => w || r.warehouses[0]?._id || "");
    });
  }, []);
  useEffect(() => {
    if (warehouse) api<{ products: Product[] }>(`/products?warehouse=${warehouse}`).then((r) => setProducts(r.products));
  }, [warehouse]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      const items = lines.filter((l) => l.product && Number(l.qty) > 0).map((l) => ({ product: l.product, qty: Number(l.qty) }));
      await api(`/projects/${projectId}/issue${mode === "return" ? "?return=1" : ""}`, { body: { warehouse, items, note: note || undefined } });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title={mode === "issue" ? "Issue Material to Site" : "Return Material from Site"} onClose={onClose}>
      <form onSubmit={save} className="space-y-4">
        <div>
          <label className={labelCls}>Warehouse</label>
          <select value={warehouse} onChange={(e) => setWarehouse(e.target.value)} className={inputCls}>
            {warehouses.map((w) => <option key={w._id} value={w._id}>{w.name}</option>)}
          </select>
        </div>
        {lines.map((l, i) => (
          <div key={i} className="flex gap-2">
            <select value={l.product} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, product: e.target.value } : x)))} className={inputCls}>
              <option value="">Select item…</option>
              {products.map((p) => <option key={p._id} value={p._id}>{p.name} ({p.onHand} {p.unit} in stock)</option>)}
            </select>
            <input type="number" min="0" step="any" placeholder="Qty" value={l.qty} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, qty: e.target.value } : x)))} className={`${inputCls} w-28`} />
            <button type="button" onClick={() => setLines(lines.filter((_, j) => j !== i))} className="px-2 text-muted/70 hover:text-red-600" aria-label="Remove line">×</button>
          </div>
        ))}
        <button type="button" onClick={() => setLines([...lines, { product: "", qty: "" }])} className="text-sm font-semibold text-brand-red">+ Add line</button>
        <div><label className={labelCls}>Note</label><input value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} /></div>
        <ErrorText error={error} />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" className={btnPrimary}>{mode === "issue" ? "Issue" : "Return"}</button>
        </div>
      </form>
    </Modal>
  );
}
