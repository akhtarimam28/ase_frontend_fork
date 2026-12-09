"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, fmtDate, inputCls, inr } from "../../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../../crm/components/ui";
import { Badge, Empty, Th, rowLink, td, theadRow } from "../../components/ui";
import { DOC_META, DOC_STATUSES, docHref, typeFromSlug, type SalesDoc } from "../../lib/sales";

export default function DocsList() {
  const { type: slug } = useParams<{ type: string }>();
  const type = typeFromSlug(slug);
  const router = useRouter();
  const [docs, setDocs] = useState<SalesDoc[] | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!type) return;
    const params = new URLSearchParams({ type, ...(q && { q }), ...(status && { status }) });
    api<{ docs: SalesDoc[] }>(`/sales-docs?${params}`).then((r) => setDocs(r.docs)).catch((e) => setError(e.message));
  }, [type, q, status]);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  if (!type) notFound();
  const meta = DOC_META[type];
  const base = `/admin/erp/sales/${meta.slug}`;
  const showBalance = type === "invoice";
  const total = docs?.filter((d) => d.status !== "void").reduce((s, d) => s + (d.total ?? 0), 0) ?? 0;

  const actions =
    type === "quotation" ? (
      <>
        <Link href={`${base}/new?kind=product`} className={btnSecondary}>+ Product Quotation</Link>
        <Link href={`${base}/new?kind=solar`} className={btnPrimary}>+ Solar System Quotation</Link>
      </>
    ) : type === "credit_note" ? null : (
      <Link href={`${base}/new`} className={btnPrimary}>+ {meta.label}</Link>
    );

  return (
    <>
      <PageHeader
        title={meta.plural}
        subtitle={type === "credit_note" ? "Raise a credit note from an issued invoice (Convert → Credit Note)" : `${docs?.length ?? 0} documents · ${inr(total)}`}
        actions={actions}
      />
      <ErrorText error={error} />
      <div className="mb-4 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search no., customer, phone…" className={`${inputCls} max-w-xs`} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} max-w-[180px]`}>
          <option value="">All statuses</option>
          {DOC_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className={theadRow}>
              <Th>No.</Th><Th>Date</Th><Th>Customer</Th>{type === "quotation" && <Th>Type</Th>}<Th right>Total</Th>{showBalance && <Th right>Balance</Th>}<Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {docs?.map((d) => (
              <tr key={d._id} onClick={() => router.push(docHref(d))} className={rowLink}>
                <td className={`${td} font-semibold text-foreground`}>{d.docNo}</td>
                <td className={td}>{fmtDate(d.date)}</td>
                <td className={td}>{d.customer?.name ?? "—"}<div className="text-xs text-muted/70">{d.customer?.phone}</div></td>
                {type === "quotation" && <td className={td}>{d.kind === "solar" ? `Solar ${d.solarSpec?.kw ?? ""} kW` : "Products"}</td>}
                <td className={`${td} text-right tabular-nums`}>{inr(d.total)}</td>
                {showBalance && <td className={`${td} text-right tabular-nums`}>{d.status === "void" ? "—" : inr(d.total - d.amountPaid - (d.amountCredited ?? 0))}</td>}
                <td className={td}><Badge value={d.status} options={DOC_STATUSES} /></td>
              </tr>
            ))}
            {docs?.length === 0 && <Empty cols={7}>Nothing here yet</Empty>}
          </tbody>
        </table>
      </div>
    </>
  );
}
