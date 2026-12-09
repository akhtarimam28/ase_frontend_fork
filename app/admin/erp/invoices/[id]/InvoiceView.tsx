"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr, labelCls, toLocalInput } from "../../../crm/lib/constants";
import { ErrorText, Modal } from "../../../crm/components/ui";
import { INVOICE_STATUSES, PAYMENT_MODES } from "../../lib/constants";
import type { Invoice, InvoiceItem, Payment, PaymentMode } from "../../lib/types";
import { Badge, Th, td, theadRow } from "../../components/ui";

export default function InvoiceView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<{ invoice: Invoice; payments: Payment[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [paying, setPaying] = useState(false);

  const load = useCallback(() => {
    api<{ invoice: Invoice; payments: Payment[] }>(`/invoices/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function patch(body: Record<string, unknown>) {
    try {
      await api(`/invoices/${id}`, { method: "PATCH", body });
      setError(null);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function remove() {
    if (!data || !confirm(`Delete draft ${data.invoice.invoiceNo}?`)) return;
    try {
      await api(`/invoices/${id}`, { method: "DELETE" });
      router.replace(data.invoice.project ? `/admin/erp/projects/${data.invoice.project._id}` : "/admin/erp/invoices");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function deletePayment(p: Payment) {
    if (!confirm(`Delete payment of ${inr(p.amount)}?`)) return;
    try {
      await api(`/payments/${p._id}`, { method: "DELETE" });
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error && !data) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-slate-500">Loading…</p>;
  const { invoice: inv, payments } = data;
  const discount = inv.subtotal * (inv.discountPct / 100);
  const balance = Math.round((inv.total - inv.amountPaid) * 100) / 100;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        {inv.project ? <Link href={`/admin/erp/projects/${inv.project._id}`} className="text-sm text-blue-600">← {inv.project.projectNo}</Link> : <Link href="/admin/erp/invoices" className="text-sm text-blue-600">← Invoices</Link>}
        <div className="flex flex-wrap gap-2">
          {inv.status === "draft" && (
            <>
              <button onClick={remove} className={`${btnSecondary} text-red-600`}>Delete</button>
              <button onClick={() => setEditing(true)} className={btnSecondary}>Edit</button>
              <button onClick={() => patch({ status: "issued" })} className={btnSecondary}>Issue</button>
            </>
          )}
          {["issued", "partially_paid"].includes(inv.status) && <button onClick={() => setPaying(true)} className={btnSecondary}>Record Payment</button>}
          {inv.status === "issued" && <button onClick={() => confirm(`Void ${inv.invoiceNo}?`) && patch({ status: "void" })} className={`${btnSecondary} text-red-600`}>Void</button>}
          <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
        </div>
      </div>
      <ErrorText error={error} />

      <div className={`${card} mx-auto max-w-3xl p-8 print:border-0 print:shadow-none`}>
        <div className="flex flex-wrap justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="font-display text-2xl font-bold uppercase text-[#0a1e3f]">Astral Solar and Engineering</div>
            <div className="text-sm text-slate-500">solarastral.com</div>
          </div>
          <div className="text-right text-sm">
            <div className="text-lg font-bold uppercase text-[#0a1e3f]">{inv.status === "draft" ? "Draft Invoice" : "Tax Invoice"}</div>
            <div className="font-semibold">{inv.invoiceNo}</div>
            <div>Date: {fmtDate(inv.issuedAt ?? inv.createdAt)}</div>
            {inv.dueDate && <div>Due: {fmtDate(inv.dueDate)}</div>}
            <div className="mt-1 print:hidden"><Badge value={inv.status} options={INVOICE_STATUSES} /></div>
          </div>
        </div>
        <div className="py-6 text-sm">
          <div className="text-xs font-semibold uppercase text-slate-500">Bill to</div>
          <div className="font-semibold">{inv.customer?.name}</div>
          {inv.customer?.address && <div>{inv.customer.address}</div>}
          {inv.customer?.phone && <div>{inv.customer.phone}</div>}
          {inv.customer?.gstin && <div>GSTIN: {inv.customer.gstin}</div>}
        </div>
        <table className="w-full text-left text-sm">
          <thead><tr className={theadRow}><Th>#</Th><Th>Description</Th><Th>HSN</Th><Th right>Qty</Th><Th right>Rate</Th><Th right>Amount</Th></tr></thead>
          <tbody>
            {inv.items.map((i, n) => (
              <tr key={n} className="border-b border-slate-100">
                <td className={td}>{n + 1}</td>
                <td className={td}>{i.description}</td>
                <td className={td}>{i.hsn ?? ""}</td>
                <td className={`${td} text-right tabular-nums`}>{i.qty}</td>
                <td className={`${td} text-right tabular-nums`}>{inr(i.unitPrice)}</td>
                <td className={`${td} text-right tabular-nums`}>{inr(i.qty * i.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-4 w-72 space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{inr(inv.subtotal)}</span></div>
          {inv.discountPct > 0 && <div className="flex justify-between"><span>Discount ({inv.discountPct}%)</span><span className="tabular-nums">−{inr(discount)}</span></div>}
          <div className="flex justify-between"><span>GST ({Math.round(inv.gstRate * 1000) / 10}%)</span><span className="tabular-nums">{inr(inv.gstAmount)}</span></div>
          <div className="flex justify-between border-t border-slate-200 pt-1 font-bold"><span>Total</span><span className="tabular-nums">{inr(inv.total)}</span></div>
          {inv.amountPaid > 0 && (
            <>
              <div className="flex justify-between text-emerald-700"><span>Paid</span><span className="tabular-nums">−{inr(inv.amountPaid)}</span></div>
              <div className="flex justify-between font-bold"><span>Balance Due</span><span className="tabular-nums">{inr(balance)}</span></div>
            </>
          )}
        </div>
        {inv.notes && <p className="mt-6 whitespace-pre-wrap text-sm text-slate-600">{inv.notes}</p>}
      </div>

      {payments.length > 0 && (
        <div className={`${card} mx-auto mt-6 max-w-3xl overflow-x-auto print:hidden`}>
          <h2 className="px-5 pt-5 text-sm font-bold uppercase tracking-wide text-slate-600">Payments</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className={theadRow}><Th>Date</Th><Th>Mode</Th><Th>Reference</Th><Th right>Amount</Th><Th>By</Th><Th /></tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-b border-slate-100">
                  <td className={td}>{fmtDate(p.receivedAt)}</td>
                  <td className={td}>{PAYMENT_MODES.find((m) => m.value === p.mode)?.label}</td>
                  <td className={td}>{p.reference ?? "—"}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(p.amount)}</td>
                  <td className={td}>{p.by?.name}</td>
                  <td className={td}><button onClick={() => deletePayment(p)} className="text-xs text-red-600">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && <EditInvoice invoice={inv} onClose={() => setEditing(false)} onSave={async (body) => { await patch(body); setEditing(false); }} />}
      {paying && <RecordPayment invoiceId={inv._id} balance={balance} onClose={() => setPaying(false)} onSaved={() => { setPaying(false); load(); }} />}
    </>
  );
}

function EditInvoice({ invoice, onClose, onSave }: { invoice: Invoice; onClose: () => void; onSave: (body: Record<string, unknown>) => Promise<void> }) {
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "", address: "", gstin: "", ...invoice.customer });
  const [items, setItems] = useState<InvoiceItem[]>(invoice.items);
  const [discountPct, setDiscountPct] = useState(String(invoice.discountPct));
  const [gstPct, setGstPct] = useState(String(Math.round(invoice.gstRate * 1000) / 10));
  const [dueDate, setDueDate] = useState(invoice.dueDate?.slice(0, 10) ?? "");
  const [notes, setNotes] = useState(invoice.notes ?? "");
  const setItem = (i: number, patch: Partial<InvoiceItem>) => setItems(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <Modal title={`Edit ${invoice.invoiceNo}`} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ customer, items: items.filter((i) => i.description), discountPct: Number(discountPct), gstRate: Number(gstPct) / 100, dueDate: dueDate || null, notes });
        }}
        className="space-y-4"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {(["name", "phone", "email", "gstin"] as const).map((k) => (
            <div key={k}><label className={labelCls}>{k === "gstin" ? "Customer GSTIN" : k}</label><input value={customer[k] ?? ""} onChange={(e) => setCustomer({ ...customer, [k]: e.target.value })} className={inputCls} /></div>
          ))}
          <div className="sm:col-span-2"><label className={labelCls}>Address</label><input value={customer.address ?? ""} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} className={inputCls} /></div>
        </div>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="flex gap-2">
              <input placeholder="Description" value={it.description} onChange={(e) => setItem(i, { description: e.target.value })} className={inputCls} />
              <input placeholder="HSN" value={it.hsn ?? ""} onChange={(e) => setItem(i, { hsn: e.target.value })} className={`${inputCls} w-24`} />
              <input type="number" step="any" placeholder="Qty" value={it.qty} onChange={(e) => setItem(i, { qty: Number(e.target.value) })} className={`${inputCls} w-20`} />
              <input type="number" step="any" placeholder="Rate" value={it.unitPrice} onChange={(e) => setItem(i, { unitPrice: Number(e.target.value) })} className={`${inputCls} w-28`} />
              <button type="button" onClick={() => setItems(items.filter((_, j) => j !== i))} className="px-2 text-slate-400 hover:text-red-600" aria-label="Remove line">×</button>
            </div>
          ))}
          <button type="button" onClick={() => setItems([...items, { description: "", qty: 1, unitPrice: 0 }])} className="text-sm font-semibold text-blue-600">+ Add line</button>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div><label className={labelCls}>Discount %</label><input type="number" step="any" value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>GST %</label><input type="number" step="any" value={gstPct} onChange={(e) => setGstPct(e.target.value)} className={inputCls} /></div>
          <div><label className={labelCls}>Due Date</label><input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputCls} /></div>
        </div>
        <div><label className={labelCls}>Notes / Bank details</label><textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputCls} /></div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}

function RecordPayment({ invoiceId, balance, onClose, onSaved }: { invoiceId: string; balance: number; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ amount: String(balance), mode: "bank" as PaymentMode, reference: "", receivedAt: toLocalInput(new Date().toISOString()), notes: "" });
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api(`/invoices/${invoiceId}/payments`, {
        body: { amount: Number(form.amount), mode: form.mode, reference: form.reference || undefined, receivedAt: new Date(form.receivedAt).toISOString(), notes: form.notes || undefined },
      });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title="Record Payment" onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div><label className={labelCls}>Amount (₹) — due {inr(balance)}</label><input type="number" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Mode</label>
          <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value as PaymentMode })} className={inputCls}>
            {PAYMENT_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>Reference / UTR</label><input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>Received</label><input type="datetime-local" value={form.receivedAt} onChange={(e) => setForm({ ...form, receivedAt: e.target.value })} className={inputCls} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Notes</label><input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} /></div>
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!Number(form.amount)} className={btnPrimary}>Save Payment</button>
        </div>
      </form>
    </Modal>
  );
}
