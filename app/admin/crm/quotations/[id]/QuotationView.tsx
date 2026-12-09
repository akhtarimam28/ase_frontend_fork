"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { QUOTE_STATUSES, btnPrimary, btnSecondary, card, fmtDate, inputCls, inr } from "../../lib/constants";
import type { Quotation, QuoteStatus } from "../../lib/types";
import { ErrorText } from "../../components/ui";

export default function QuotationView() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [q, setQ] = useState<Quotation | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ quotation: Quotation }>(`/quotations/${id}`).then((r) => setQ(r.quotation)).catch((e) => setError(e.message));
  }, [id]);

  async function setStatus(status: QuoteStatus) {
    try {
      const r = await api<{ quotation: Quotation }>(`/quotations/${id}`, { method: "PATCH", body: { status } });
      setQ((prev) => (prev ? { ...prev, status: r.quotation.status } : prev));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function remove() {
    if (!q || !confirm(`Delete ${q.quoteNo}?`)) return;
    await api(`/quotations/${id}`, { method: "DELETE" });
    router.replace(`/admin/crm/leads/${q.lead._id}`);
  }

  if (error && !q) return <ErrorText error={error} />;
  if (!q) return <p className="text-sm text-slate-500">Loading…</p>;
  const discount = q.subtotal * (q.discountPct / 100);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/admin/crm/leads/${q.lead._id}`} className="text-sm text-blue-600">← {q.lead.name}</Link>
        <div className="flex flex-wrap gap-2">
          <select value={q.status} onChange={(e) => setStatus(e.target.value as QuoteStatus)} className={`${inputCls} w-auto`}>
            {QUOTE_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
          <button onClick={remove} className={`${btnSecondary} text-red-600`}>Delete</button>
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
            <div className="font-display text-xl font-bold uppercase text-[#1d4ed8]">Quotation</div>
            <div className="font-semibold">{q.quoteNo}</div>
            <div className="text-slate-500">Date: {fmtDate(q.createdAt)}</div>
            {q.validTill && <div className="text-slate-500">Valid till: {fmtDate(q.validTill)}</div>}
          </div>
        </div>

        <div className="py-6 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">To</div>
          <div className="font-semibold">{q.lead.name}</div>
          <div>{q.lead.phone}</div>
          {q.lead.email && <div>{q.lead.email}</div>}
          <div className="text-slate-600">{[q.lead.address, q.lead.city, q.lead.state, q.lead.pincode].filter(Boolean).join(", ")}</div>
        </div>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-y border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-600">
              <th className="px-2 py-2">#</th>
              <th className="px-2 py-2">Description</th>
              <th className="px-2 py-2 text-right">Qty</th>
              <th className="px-2 py-2 text-right">Rate</th>
              <th className="px-2 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {q.items.map((it, i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="px-2 py-2">{i + 1}</td>
                <td className="px-2 py-2">
                  {it.description}
                  {it.modelNo && <div className="text-xs text-slate-500">{it.modelNo}</div>}
                </td>
                <td className="px-2 py-2 text-right">{it.qty}</td>
                <td className="px-2 py-2 text-right">{inr(it.unitPrice)}</td>
                <td className="px-2 py-2 text-right">{inr(it.qty * it.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto mt-4 w-full max-w-xs space-y-1 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{inr(q.subtotal)}</span></div>
          {q.discountPct > 0 && <div className="flex justify-between"><span>Discount ({q.discountPct}%)</span><span>−{inr(discount)}</span></div>}
          <div className="flex justify-between"><span>GST ({Math.round(q.gstRate * 1000) / 10}%)</span><span>{inr(q.gstAmount)}</span></div>
          <div className="flex justify-between border-t border-slate-300 pt-2 text-base font-bold"><span>Total</span><span>{inr(q.total)}</span></div>
        </div>

        {q.terms && (
          <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-600">
            <div className="mb-1 font-semibold uppercase tracking-wide">Terms & Conditions</div>
            <p className="whitespace-pre-wrap">{q.terms}</p>
          </div>
        )}
      </div>
    </>
  );
}
