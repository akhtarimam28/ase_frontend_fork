"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { btnPrimary, card, inputCls } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { Empty, Th, rowLink, td, theadRow } from "../components/ui";
import type { Customer } from "../lib/sales";
import CustomerForm from "../sales/components/CustomerForm";

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[] | null>(null);
  const [q, setQ] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Customer | "new" | null>(null);

  const load = useCallback(() => {
    api<{ customers: Customer[] }>(`/customers?active=all${q ? `&q=${encodeURIComponent(q)}` : ""}`).then((r) => setCustomers(r.customers)).catch((e) => setError(e.message));
  }, [q]);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  return (
    <>
      <PageHeader title="Customers" subtitle="Billing details reused on every quotation, invoice and challan" actions={<button onClick={() => setEditing("new")} className={btnPrimary}>+ Customer</button>} />
      <ErrorText error={error} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, GSTIN…" className={`${inputCls} mb-4 max-w-xs`} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Name</Th><Th>Phone</Th><Th>City</Th><Th>State</Th><Th>GSTIN</Th><Th /></tr></thead>
          <tbody>
            {customers?.map((c) => (
              <tr key={c._id} onClick={() => setEditing(c)} className={`${rowLink} ${c.active ? "" : "opacity-50"}`}>
                <td className={`${td} font-semibold text-foreground`}>{c.name}</td>
                <td className={td}>{c.phone ?? "—"}</td>
                <td className={td}>{c.city ?? "—"}</td>
                <td className={td}>{c.state ?? "—"}</td>
                <td className={`${td} font-mono text-xs`}>{c.gstin ?? "—"}</td>
                <td className={td} onClick={(e) => e.stopPropagation()}>
                  <Link href={`/admin/erp/sales/quotations/new?kind=solar&customer=${c._id}`} className="text-xs font-semibold text-brand-red">Quote</Link>
                  {" · "}
                  <Link href={`/admin/erp/sales/invoices/new?customer=${c._id}`} className="text-xs font-semibold text-brand-red">Bill</Link>
                </td>
              </tr>
            ))}
            {customers?.length === 0 && <Empty cols={6}>No customers yet</Empty>}
          </tbody>
        </table>
      </div>
      {editing && <CustomerForm customer={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </>
  );
}
