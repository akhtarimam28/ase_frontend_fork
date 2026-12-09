"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr, labelCls, toLocalInput } from "../../../crm/lib/constants";
import { ErrorText, Modal } from "../../../crm/components/ui";
import { PAYMENT_MODES } from "../../lib/constants";
import type { PaymentMode } from "../../lib/types";
import { Badge, Th, td, theadRow } from "../../components/ui";
import { canVoid, DOC_META, DOC_STATUSES, STATUS_ACTIONS, docHref, inr2, pct, type CompanySettings, type DocType, type SalesDoc, type SalesPayment } from "../../lib/sales";
import { BankBlock, Letterhead, Signature, printSheet } from "./Letterhead";
import QuotePrintClassic from "./QuotePrintClassic";
import QuotePrintPremium from "./QuotePrintPremium";
import QuotePrintTeal from "./QuotePrintTeal";
import { downloadJson, einvoiceProblems, ewayProblems, toEInvoice, toEwayBill } from "../../lib/einvoice";
import { gstinProblem } from "../../lib/quote";

type Data = { doc: SalesDoc; children: Pick<SalesDoc, "_id" | "type" | "docNo" | "status" | "total">[]; payments: SalesPayment[]; settings: CompanySettings; conversions: DocType[] };

export default function DocView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  const load = useCallback(() => {
    api<Data>(`/sales-docs/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function run(fn: () => Promise<unknown>) {
    try {
      await fn();
      setError(null);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (error && !data) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-slate-500">Loading…</p>;
  const { doc: d, children, payments, settings: s, conversions } = data;
  const meta = DOC_META[d.type];
  const base = `/admin/erp/sales/${meta.slug}`;
  const priced = d.type !== "delivery_challan" || d.showPrices;
  const balance = Math.round((d.total - d.amountPaid - (d.amountCredited ?? 0)) * 100) / 100;
  const source = typeof d.source === "object" ? d.source : null;
  const title = d.status === "draft" && d.type !== "quotation" ? meta.draftTitle : meta.printTitle;

  async function convert(to: DocType) {
    if (!confirm(`Create a ${to === d.type ? "revised copy" : DOC_META[to].label} from ${d.docNo}?`)) return;
    try {
      const r = await api<{ doc: SalesDoc }>(`/sales-docs/${id}/convert`, { body: { to } });
      router.push(`${docHref(r.doc)}${r.doc.status === "draft" ? "/edit" : ""}`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function duplicate(newCustomer: boolean) {
    try {
      const r = await api<{ doc: SalesDoc }>(`/sales-docs/${id}/duplicate`, { body: { newCustomer } });
      router.push(`${docHref(r.doc)}/edit`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  function whatsapp() {
    const phone = (d.customer?.phone ?? "").replace(/\D/g, "").replace(/^(?=\d{10}$)/, "91");
    const lines = [
      `Dear ${d.customer?.name ?? "Customer"},`,
      `Please find your ${meta.label} *${d.docNo}* dated ${fmtDate(d.date)} from ${s.companyName}.`,
      priced ? `Amount: *${inr(d.total)}*` : "",
      d.kind === "solar" && d.solarSpec?.kw ? `System: ${d.solarSpec.kw} kW ${d.solarSpec.systemType ?? ""} solar` : "",
      d.type === "invoice" && balance > 0 && d.status !== "draft" ? `Balance due: ${inr(balance)}` : "",
      s.bank?.upi ? `UPI: ${s.bank.upi}` : "",
      `Thank you!`,
    ].filter(Boolean);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={base} className="text-sm text-blue-600">← {meta.plural}</Link>
        <div className="flex flex-wrap gap-2">
          {d.status === "draft" && (
            <>
              <button onClick={() => confirm(`Delete draft ${d.docNo}?`) && run(async () => { await api(`/sales-docs/${id}`, { method: "DELETE" }); router.replace(base); })} className={`${btnSecondary} text-red-600`}>Delete</button>
              <Link href={`${base}/${id}/edit`} className={btnSecondary}>Edit</Link>
            </>
          )}
          {(STATUS_ACTIONS[d.type][d.status] ?? []).map((a) => (
            <button key={a.to} onClick={() => run(() => api(`/sales-docs/${id}/status`, { body: { status: a.to } }))} className={`${btnSecondary} ${a.danger ? "text-red-600" : ""}`}>{a.label}</button>
          ))}
          {canVoid(d) && <button onClick={() => confirm(`Void ${d.docNo}?`) && run(() => api(`/sales-docs/${id}/status`, { body: { status: "void" } }))} className={`${btnSecondary} text-red-600`}>Void</button>}
          {d.type === "invoice" && ["issued", "partially_paid"].includes(d.status) && <button onClick={() => setPaying(true)} className={btnSecondary}>Record Payment</button>}
          {conversions.length > 0 && d.status !== "void" && (
            <select value="" onChange={(e) => e.target.value && convert(e.target.value as DocType)} className={`${inputCls} w-auto`}>
              <option value="">Convert to…</option>
              {conversions.map((t) => <option key={t} value={t}>{t === d.type ? "Revised copy" : DOC_META[t].label}</option>)}
            </select>
          )}
          {d.type === "quotation" && (
            <>
              <button onClick={() => duplicate(false)} className={btnSecondary} title="Same customer, new number, today's date">Revise / Re-issue</button>
              <button onClick={() => duplicate(true)} className={btnSecondary} title="Same items and terms for a different customer">Copy for new customer</button>
            </>
          )}
          {d.kind === "solar" && <Link href={`${base}/${id}/proposal`} className={btnSecondary}>Proposal</Link>}
          {d.type === "invoice" && d.status !== "draft" && <Link href={`/admin/erp/certificates/new?doc=${id}`} className={btnSecondary}>Certificate</Link>}
          <button onClick={whatsapp} className={btnSecondary}>WhatsApp</button>
          {(d.type === "invoice" || d.type === "credit_note") && d.status !== "draft" && d.status !== "void" && (
            <button
              onClick={() => { const p = einvoiceProblems(d, s); if (p.length) setError(`e-Invoice JSON not created: ${p.join(" ")}`); else downloadJson(`einvoice-${d.docNo.replace(/\W+/g, "-")}.json`, toEInvoice(d, s, s.solar?.serviceGstRate ?? 0.18)); }}
              className={btnSecondary}
              title="NIC e-invoice JSON for upload on the IRP portal"
            >e-Invoice JSON</button>
          )}
          {(d.type === "invoice" || d.type === "delivery_challan") && d.status !== "draft" && d.status !== "void" && (
            <button
              onClick={() => { const p = ewayProblems(d, s); if (p.length) setError(`e-Way Bill JSON not created: ${p.join(" ")}`); else downloadJson(`ewaybill-${d.docNo.replace(/\W+/g, "-")}.json`, toEwayBill(d, s, s.solar?.serviceGstRate ?? 0.18)); }}
              className={btnSecondary}
              title="e-Way Bill bulk-upload JSON (ewaybillgst.gov.in)"
            >e-Way Bill JSON</button>
          )}
          <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
        </div>
      </div>
      <ErrorText error={error} />

      {(source || children.length > 0) && (
        <div className="mb-4 flex flex-wrap gap-2 text-xs print:hidden">
          {source && <Link href={docHref(source)} className="rounded-full bg-slate-200 px-3 py-1">From {DOC_META[source.type].label} {source.docNo}</Link>}
          {children.map((c) => (
            <Link key={c._id} href={docHref(c)} className="rounded-full bg-blue-100 px-3 py-1 text-blue-800">→ {DOC_META[c.type].label} {c.docNo} ({c.status})</Link>
          ))}
        </div>
      )}

      {d.type === "quotation" && gstinProblem(d.customer?.gstin, d.customer?.state, d.customer?.billingAddress) && (
        <div className="mx-auto mb-3 max-w-[210mm] rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800 print:hidden">
          ⚠ {gstinProblem(d.customer?.gstin, d.customer?.state, d.customer?.billingAddress)} Fix it on the customer before sending.
        </div>
      )}
      {d.type === "quotation" ? (
        <div className="overflow-x-auto print:overflow-visible">{d.quoteLayout?.template === "premium" ? <QuotePrintPremium d={d} s={s} /> : d.quoteLayout?.template === "teal" ? <QuotePrintTeal d={d} s={s} /> : <QuotePrintClassic d={d} s={s} />}</div>
      ) : (
      <div className={printSheet}>
        <Letterhead
          s={s}
          title={title}
          meta={
            <>
              <div className="font-semibold">{d.docNo}</div>
              <div>Date: {fmtDate(d.date)}</div>
              {d.validTill && <div>Valid till: {fmtDate(d.validTill)}</div>}
              {d.dueDate && d.type === "invoice" && <div>Due: {fmtDate(d.dueDate)}</div>}
              {source && <div>Ref: {source.docNo}</div>}
              <div className="mt-1 print:hidden"><Badge value={d.status} options={DOC_STATUSES} /></div>
            </>
          }
        />

        <div className="grid gap-4 py-4 text-sm sm:grid-cols-2 print:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase text-slate-500">{d.type === "delivery_challan" ? "Consignee" : "Bill to"}</div>
            <div className="font-semibold">{d.customer?.name}</div>
            {d.customer?.billingAddress && <div className="whitespace-pre-line">{d.customer.billingAddress}</div>}
            {d.customer?.phone && <div>Ph: {d.customer.phone}</div>}
            {d.customer?.gstin && <div>GSTIN: {d.customer.gstin}</div>}
            {d.customer?.state && <div>State: {d.customer.state}{d.customer.stateCode ? ` (${d.customer.stateCode})` : ""}</div>}
          </div>
          <div className="sm:text-right print:text-right">
            {d.customer?.shippingAddress && (
              <>
                <div className="text-xs font-semibold uppercase text-slate-500">Ship to / Site</div>
                <div className="whitespace-pre-line">{d.customer.shippingAddress}</div>
              </>
            )}
            {priced && <div className="mt-1">Place of supply: {d.placeOfSupply ?? "—"}</div>}
            {d.type === "delivery_challan" && d.transport && (
              <div className="mt-1 text-xs">
                {d.transport.vehicleNo && <div>Vehicle: {d.transport.vehicleNo}</div>}
                {d.transport.transporter && <div>Transporter: {d.transport.transporter}</div>}
                {d.transport.ewayBillNo && <div>E-way Bill: {d.transport.ewayBillNo}</div>}
                {d.transport.driverName && <div>Driver: {d.transport.driverName} {d.transport.driverPhone}</div>}
              </div>
            )}
            {d.type === "credit_note" && d.reason && <div className="mt-1">Reason: {d.reason}</div>}
          </div>
        </div>

        {d.kind === "solar" && d.solarSpec?.kw && (
          <div className="mb-4 grid grid-cols-2 gap-2 rounded-lg bg-amber-50 p-3 text-xs sm:grid-cols-4 print:grid-cols-4">
            <Spec k="System" v={`${d.solarSpec.kw} kWp ${d.solarSpec.systemType ?? ""}`} />
            <Spec k="Panels" v={`${d.solarSpec.panelCount} × ${d.solarSpec.panelWp} Wp`} />
            <Spec k="Generation" v={`~${d.solarSpec.annualUnits?.toLocaleString("en-IN")} units/yr`} />
            <Spec k="Savings" v={`~${inr(d.solarSpec.annualSavings)}/yr`} />
          </div>
        )}

        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-y border-slate-300 bg-slate-100 font-bold uppercase text-slate-600">
              <th className="px-2 py-2">#</th>
              <th className="px-2 py-2">Description</th>
              <th className="px-2 py-2">HSN/SAC</th>
              <th className="px-2 py-2 text-right">Qty</th>
              {priced && (
                <>
                  <th className="px-2 py-2 text-right">Rate</th>
                  {d.items.some((i) => i.discountPct) && <th className="px-2 py-2 text-right">Disc</th>}
                  <th className="px-2 py-2 text-right">Taxable</th>
                  <th className="px-2 py-2 text-right">GST</th>
                  <th className="px-2 py-2 text-right">Amount</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {d.items.map((i, n) => (
              <tr key={n} className="border-b border-slate-100 align-top">
                <td className="px-2 py-1.5">{n + 1}</td>
                <td className="px-2 py-1.5">{i.description}{i.composite && <div className="text-[10px] text-slate-500">Works contract: 70% supply @ {pct(i.gstRate)}, 30% service @ {pct(d.serviceGstRate ?? 0.18)}</div>}</td>
                <td className="px-2 py-1.5">{i.hsn}</td>
                <td className="px-2 py-1.5 text-right tabular-nums">{i.qty} {i.unit}</td>
                {priced && (
                  <>
                    <td className="px-2 py-1.5 text-right tabular-nums">{inr2(i.rate)}</td>
                    {d.items.some((x) => x.discountPct) && <td className="px-2 py-1.5 text-right">{i.discountPct ? `${i.discountPct}%` : ""}</td>}
                    <td className="px-2 py-1.5 text-right tabular-nums">{inr2(i.taxable)}</td>
                    <td className="px-2 py-1.5 text-right">{i.composite ? "mixed" : pct(i.gstRate)}</td>
                    <td className="px-2 py-1.5 text-right tabular-nums">{inr2(i.amount)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {priced && (
          <div className="mt-4 grid gap-4 sm:grid-cols-5 print:grid-cols-5">
            <div className="sm:col-span-3 print:col-span-3">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-slate-300 text-left text-slate-500">
                    <th className="py-1">HSN/SAC</th><th className="py-1 text-right">Taxable</th>
                    {d.interState ? <th className="py-1 text-right">IGST</th> : <><th className="py-1 text-right">CGST</th><th className="py-1 text-right">SGST</th></>}
                  </tr>
                </thead>
                <tbody>
                  {d.taxSummary.map((t, n) => (
                    <tr key={n} className="border-b border-slate-100">
                      <td className="py-1">{t.hsn || "—"}</td>
                      <td className="py-1 text-right tabular-nums">{inr2(t.taxable)}</td>
                      {d.interState ? (
                        <td className="py-1 text-right tabular-nums">{pct(t.rate)} · {inr2(t.igst)}</td>
                      ) : (
                        <>
                          <td className="py-1 text-right tabular-nums">{pct(t.rate / 2)} · {inr2(t.cgst)}</td>
                          <td className="py-1 text-right tabular-nums">{pct(t.rate / 2)} · {inr2(t.sgst)}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs font-semibold">{d.amountInWords}</p>
            </div>
            <div className="space-y-1 text-sm sm:col-span-2 print:col-span-2">
              <Line k="Taxable value" v={d.taxableTotal} />
              {d.discountPct > 0 && <div className="text-xs text-slate-500">incl. overall discount {d.discountPct}%</div>}
              {d.interState ? <Line k="IGST" v={d.igst} /> : (<><Line k="CGST" v={d.cgst} /><Line k="SGST" v={d.sgst} /></>)}
              {d.roundOff !== 0 && <Line k="Round off" v={d.roundOff} />}
              <div className="flex justify-between border-t border-slate-300 pt-1 text-base font-bold"><span>Total</span><span className="tabular-nums">{inr2(d.total)}</span></div>
              {d.kind === "solar" && d.solarSpec?.subsidy ? (
                <>
                  <Line k="Govt. subsidy (to customer)*" v={-d.solarSpec.subsidy} />
                  <div className="flex justify-between font-semibold text-emerald-700"><span>Effective cost</span><span className="tabular-nums">{inr2(d.total - d.solarSpec.subsidy)}</span></div>
                </>
              ) : null}
              {d.type === "invoice" && (d.amountPaid > 0 || d.amountCredited > 0) && (
                <>
                  {d.amountPaid > 0 && <Line k="Paid" v={-d.amountPaid} />}
                  {d.amountCredited > 0 && <Line k="Credit notes" v={-d.amountCredited} />}
                  <div className="flex justify-between font-bold"><span>Balance due</span><span className="tabular-nums">{inr2(balance)}</span></div>
                </>
              )}
            </div>
          </div>
        )}

        {d.notes && <p className="mt-4 whitespace-pre-wrap text-xs text-slate-700">{d.notes}</p>}
        <div className="mt-6 grid gap-6 border-t border-slate-200 pt-4 sm:grid-cols-3 print:grid-cols-3">
          <div className="sm:col-span-2 print:col-span-2">
            {d.terms && (
              <>
                <div className="mb-1 text-xs font-semibold uppercase text-slate-500">Terms & Conditions</div>
                <p className="whitespace-pre-wrap text-[11px] text-slate-700">{d.terms}</p>
              </>
            )}
            {d.kind === "solar" && d.solarSpec?.subsidy ? <p className="mt-2 text-[10px] text-slate-500">*PM Surya Ghar subsidy is credited by the Government to the customer&apos;s bank account after commissioning; it is not deducted from this bill.</p> : null}
            {priced && d.type !== "credit_note" && <div className="mt-3"><BankBlock s={s} /></div>}
          </div>
          <div className="space-y-6">
            <Signature s={s} />
            {d.type === "delivery_challan" && (
              <div className="text-right text-xs"><div className="h-10" /><div className="border-t border-slate-400 pt-1">Receiver&apos;s signature</div></div>
            )}
          </div>
        </div>
        {d.type === "invoice" && <p className="mt-4 text-center text-[10px] text-slate-400">This is a computer generated invoice.</p>}
      </div>
      )}

      {payments.length > 0 && (
        <div className={`${card} mx-auto mt-6 max-w-[210mm] overflow-x-auto print:hidden`}>
          <h2 className="px-5 pt-5 text-sm font-bold uppercase tracking-wide text-slate-600">Payments</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className={theadRow}><Th>Receipt</Th><Th>Date</Th><Th>Mode</Th><Th>Reference</Th><Th right>Amount</Th><Th /></tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="border-b border-slate-100">
                  <td className={td}><Link href={`/admin/erp/receipts/${p._id}`} className="font-semibold text-blue-600">{p.receiptNo ?? "View"}</Link></td>
                  <td className={td}>{fmtDate(p.receivedAt)}</td>
                  <td className={td}>{PAYMENT_MODES.find((m) => m.value === p.mode)?.label}</td>
                  <td className={td}>{p.reference ?? "—"}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(p.amount)}</td>
                  <td className={td}><button onClick={() => confirm(`Delete payment of ${inr(p.amount)}?`) && run(() => api(`/payments/${p._id}`, { method: "DELETE" }))} className="text-xs text-red-600">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {paying && <PaymentForm docId={id} balance={balance} onClose={() => setPaying(false)} onSaved={() => { setPaying(false); load(); }} />}
    </>
  );
}

function Spec({ k, v }: { k: string; v: React.ReactNode }) {
  return <div><div className="text-[10px] font-semibold uppercase text-amber-800">{k}</div><div className="font-semibold">{v}</div></div>;
}

function Line({ k, v }: { k: string; v: number }) {
  return <div className="flex justify-between"><span className="text-slate-600">{k}</span><span className="tabular-nums">{v < 0 ? `−${inr2(-v)}` : inr2(v)}</span></div>;
}

function PaymentForm({ docId, balance, onClose, onSaved }: { docId: string; balance: number; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ amount: String(balance), mode: "bank" as PaymentMode, reference: "", receivedAt: toLocalInput(new Date().toISOString()), notes: "" });
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api(`/sales-docs/${docId}/payments`, { body: { ...form, amount: Number(form.amount), receivedAt: new Date(form.receivedAt).toISOString(), reference: form.reference || undefined, notes: form.notes || undefined } });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <Modal title="Record Payment" onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div><label className={labelCls}>Amount (balance {inr(balance)})</label><input type="number" step="any" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Mode</label>
          <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value as PaymentMode })} className={inputCls}>
            {PAYMENT_MODES.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>
        <div><label className={labelCls}>Reference / UTR / Cheque No</label><input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>Received At</label><input type="datetime-local" value={form.receivedAt} onChange={(e) => setForm({ ...form, receivedAt: e.target.value })} className={inputCls} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Notes</label><input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} /></div>
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" className={btnPrimary}>Save & Generate Receipt</button>
        </div>
      </form>
    </Modal>
  );
}
