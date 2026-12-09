"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { card, fmtDate, inputCls, inr } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { INVOICE_STATUSES } from "../lib/constants";
import type { Invoice } from "../lib/types";
import { Badge, Empty, Th, rowLink, td, theadRow } from "../components/ui";

export default function InvoicesList() {
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[] | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ invoices: Invoice[] }>(`/invoices${status ? `?status=${status}` : ""}`).then((r) => setInvoices(r.invoices)).catch((e) => setError(e.message));
  }, [status]);

  const due = invoices?.filter((i) => ["issued", "partially_paid"].includes(i.status)).reduce((s, i) => s + i.total - i.amountPaid, 0) ?? 0;

  return (
    <>
      <PageHeader
        title="Invoices"
        subtitle={`Outstanding ${inr(due)} · create invoices from a project`}
        actions={
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} w-auto`}>
            <option value="">All statuses</option>
            {INVOICE_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        }
      />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Invoice</Th><Th>Customer</Th><Th>Project</Th><Th>Date</Th><Th>Due</Th><Th right>Total</Th><Th right>Balance</Th><Th>Status</Th></tr></thead>
          <tbody>
            {invoices?.map((i) => {
              const overdue = i.dueDate && new Date(i.dueDate) < new Date() && ["issued", "partially_paid"].includes(i.status);
              return (
                <tr key={i._id} onClick={() => router.push(`/admin/erp/invoices/${i._id}`)} className={rowLink}>
                  <td className={`${td} font-semibold text-foreground`}>{i.invoiceNo}</td>
                  <td className={td}>{i.customer?.name ?? "—"}</td>
                  <td className={td}>{i.project?.projectNo ?? "—"}</td>
                  <td className={td}>{fmtDate(i.issuedAt ?? i.createdAt)}</td>
                  <td className={`${td} ${overdue ? "font-semibold text-red-600" : ""}`}>{fmtDate(i.dueDate)}</td>
                  <td className={`${td} text-right tabular-nums`}>{inr(i.total)}</td>
                  <td className={`${td} text-right tabular-nums`}>{i.status === "void" ? "—" : inr(i.total - i.amountPaid)}</td>
                  <td className={td}><Badge value={i.status} options={INVOICE_STATUSES} /></td>
                </tr>
              );
            })}
            {invoices?.length === 0 && <Empty cols={8}>No invoices</Empty>}
          </tbody>
        </table>
      </div>
    </>
  );
}
