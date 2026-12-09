"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, fmtDate } from "../../../crm/lib/constants";
import { ErrorText } from "../../../crm/components/ui";
import { PAYMENT_MODES } from "../../lib/constants";
import { inr2, type CompanySettings, type SalesPayment } from "../../lib/sales";
import { Letterhead, Signature, printSheet } from "../../sales/components/Letterhead";

type Data = {
  payment: SalesPayment & {
    doc?: { _id: string; docNo: string; date: string; customer?: { name?: string; billingAddress?: string; phone?: string }; total: number; amountPaid: number; amountCredited: number } | null;
    invoice?: { _id: string; invoiceNo: string; customer?: { name?: string; address?: string }; total: number; amountPaid: number } | null;
  };
  amountInWords: string;
  settings: CompanySettings;
};

export default function ReceiptView() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Data>(`/payments/${id}`).then(setData).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <ErrorText error={error} />;
  if (!data) return <p className="text-sm text-slate-500">Loading…</p>;
  const { payment: p, amountInWords, settings: s } = data;
  const name = p.doc?.customer?.name ?? p.invoice?.customer?.name;
  const ref = p.doc?.docNo ?? p.invoice?.invoiceNo;
  const balance = p.doc ? p.doc.total - p.doc.amountPaid - p.doc.amountCredited : p.invoice ? p.invoice.total - p.invoice.amountPaid : undefined;

  return (
    <>
      <div className="mb-4 flex justify-between print:hidden">
        {p.doc ? <Link href={`/admin/erp/sales/invoices/${p.doc._id}`} className="text-sm text-blue-600">← {p.doc.docNo}</Link> : <Link href="/admin/erp/payments" className="text-sm text-blue-600">← Payments</Link>}
        <button onClick={() => window.print()} className={btnPrimary}>Print / PDF</button>
      </div>
      <div className={printSheet}>
        <Letterhead s={s} title="Payment Receipt" meta={<><div className="font-semibold">{p.receiptNo ?? p._id.slice(-6)}</div><div>Date: {fmtDate(p.receivedAt)}</div></>} />
        <div className="space-y-4 py-8 text-sm leading-7">
          <p>
            Received with thanks from <b>{name ?? "—"}</b> the sum of <b>₹ {inr2(p.amount)}</b> ({amountInWords}) by{" "}
            <b>{PAYMENT_MODES.find((m) => m.value === p.mode)?.label}</b>
            {p.reference ? <> (Ref: <b>{p.reference}</b>)</> : null} against invoice <b>{ref}</b>.
          </p>
          {p.notes && <p className="text-slate-600">Note: {p.notes}</p>}
          {balance != null && <p className="text-slate-600">Balance outstanding on {ref} after this receipt: ₹ {inr2(balance)}</p>}
        </div>
        <div className="flex items-end justify-between border-t border-slate-200 pt-4">
          <div className="rounded-lg border-2 border-[#0a1e3f] px-5 py-3 text-xl font-bold text-[#0a1e3f]">₹ {inr2(p.amount)}</div>
          <Signature s={s} label="Received by" />
        </div>
      </div>
    </>
  );
}
