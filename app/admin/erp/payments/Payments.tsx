"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { card, fmtDate, inr } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { PAYMENT_MODES } from "../lib/constants";
import type { Payment } from "../lib/types";
import { Empty, Th, rowLink, td, theadRow } from "../components/ui";

export default function Payments() {
  const router = useRouter();
  const [payments, setPayments] = useState<Payment[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ payments: Payment[] }>("/payments").then((r) => setPayments(r.payments)).catch((e) => setError(e.message));
  }, []);

  const total = payments?.reduce((s, p) => s + p.amount, 0) ?? 0;

  return (
    <>
      <PageHeader title="Payments" subtitle={`Last ${payments?.length ?? 0} receipts · ${inr(total)}`} />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Date</Th><Th>Receipt</Th><Th>Invoice</Th><Th>Customer</Th><Th>Mode</Th><Th>Reference</Th><Th right>Amount</Th></tr></thead>
          <tbody>
            {payments?.map((p) => {
              const inv = typeof p.invoice === "string" ? null : p.invoice;
              const href = p.doc ? `/admin/erp/receipts/${p._id}` : inv ? `/admin/erp/invoices/${inv._id}` : null;
              return (
                <tr key={p._id} onClick={() => href && router.push(href)} className={rowLink}>
                  <td className={td}>{fmtDate(p.receivedAt)}</td>
                  <td className={td}>{p.receiptNo ?? "—"}</td>
                  <td className={`${td} font-semibold text-foreground`}>{p.doc?.docNo ?? inv?.invoiceNo ?? "—"}</td>
                  <td className={td}>{p.doc?.customer?.name ?? inv?.customer?.name ?? "—"}</td>
                  <td className={td}>{PAYMENT_MODES.find((m) => m.value === p.mode)?.label}</td>
                  <td className={td}>{p.reference ?? "—"}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(p.amount)}</td>
                </tr>
              );
            })}
            {payments?.length === 0 && <Empty cols={7}>No payments yet</Empty>}
          </tbody>
        </table>
      </div>
    </>
  );
}
