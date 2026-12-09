"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { card, fmtDate, inr } from "../lib/constants";
import type { Quotation } from "../lib/types";
import { ErrorText, PageHeader, QuoteStatusBadge } from "../components/ui";

export default function QuotationsList() {
  const router = useRouter();
  const [quotes, setQuotes] = useState<Quotation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ quotations: Quotation[] }>("/quotations").then((r) => setQuotes(r.quotations)).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <PageHeader title="Quotations" subtitle="Create new quotations from a lead's page" />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 bg-surface text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <th className="px-4 py-3">Quote No</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {quotes?.map((q) => (
              <tr key={q._id} onClick={() => router.push(`/admin/crm/quotations/${q._id}`)} className="cursor-pointer border-b border-black/5 hover:bg-surface">
                <td className="px-4 py-2.5 font-semibold text-foreground">{q.quoteNo}</td>
                <td className="px-4 py-2.5">{q.lead?.name ?? "—"} <span className="text-xs text-muted/70">{q.lead?.leadNo}</span></td>
                <td className="px-4 py-2.5">{fmtDate(q.createdAt)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums">{inr(q.total)}</td>
                <td className="px-4 py-2.5"><QuoteStatusBadge status={q.status} /></td>
              </tr>
            ))}
            {quotes?.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-muted/70">No quotations yet</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
