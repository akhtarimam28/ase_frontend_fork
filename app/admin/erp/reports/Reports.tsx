"use client";

import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { btnSecondary, card, inputCls, labelCls } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { inr2, pct } from "../lib/sales";

type Tax = { taxable: number; cgst: number; sgst: number; igst: number };
type Gstr1 = {
  month: string;
  totals: { invoices: number; taxable: number; tax: number; total: number };
  b2b: ({ gstin: string; name: string; docNo: string; date: string; placeOfSupply: string; value: number } & Tax)[];
  b2cs: ({ placeOfSupply: string; rate: number } & Tax)[];
  hsn: ({ hsn: string; rate: number } & Tax)[];
  creditNotes: { docNo: string; date: string; gstin: string; name: string; taxable: number; tax: number; total: number }[];
};
type Aging = {
  buckets: string[];
  totals: Record<string, number>;
  outstanding: number;
  rows: { _id: string; docNo: string; date: string; customer: string; total: number; balance: number; days: number; bucket: string }[];
  customers: ({ customer: string; phone: string; invoices: number; balance: number } & Record<string, number | string>)[];
};

const d = (iso: string) => new Date(iso).toLocaleDateString("en-IN");
function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function T({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  if (!rows.length) return <p className="py-3 text-sm text-muted">No rows.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b text-left text-xs uppercase text-muted">{head.map((h) => <th key={h} className="px-2 py-2">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-black/5">{r.map((c, j) => <td key={j} className={`px-2 py-1.5 ${typeof c === "number" ? "text-right tabular-nums" : ""}`}>{typeof c === "number" ? inr2(c) : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Reports() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [g, setG] = useState<Gstr1 | null>(null);
  const [a, setA] = useState<Aging | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Gstr1>(`/reports/gstr1?month=${month}`).then(setG).catch((e) => setError((e as Error).message));
  }, [month]);
  useEffect(() => {
    api<Aging>("/reports/aging").then(setA).catch((e) => setError((e as Error).message));
  }, []);

  const b2bRows = (g?.b2b ?? []).map((r) => [r.gstin, r.name, r.docNo, d(r.date), r.placeOfSupply, r.value, r.taxable, r.igst, r.cgst, r.sgst]);
  const b2csRows = (g?.b2cs ?? []).map((r) => [r.placeOfSupply, pct(r.rate), r.taxable, r.igst, r.cgst, r.sgst]);
  const hsnRows = (g?.hsn ?? []).map((r) => [r.hsn || "—", pct(r.rate), r.taxable, r.igst, r.cgst, r.sgst]);

  return (
    <div>
      <PageHeader title="GST & Receivables Reports" subtitle="GSTR-1 working sheet and invoice aging" />
      <ErrorText error={error} />

      <div className={`${card} mt-4 space-y-4 p-5`}>
        <div className="flex flex-wrap items-end gap-3">
          <div><label className={labelCls}>GSTR-1 month</label><input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className={inputCls} /></div>
          {g && (
            <>
              <button type="button" className={btnSecondary} onClick={() => downloadCsv(`GSTR1-B2B-${month}.csv`, [["GSTIN", "Name", "Invoice", "Date", "POS", "Value", "Taxable", "IGST", "CGST", "SGST"], ...b2bRows])}>B2B CSV</button>
              <button type="button" className={btnSecondary} onClick={() => downloadCsv(`GSTR1-B2CS-${month}.csv`, [["POS", "Rate", "Taxable", "IGST", "CGST", "SGST"], ...b2csRows])}>B2CS CSV</button>
              <button type="button" className={btnSecondary} onClick={() => downloadCsv(`GSTR1-HSN-${month}.csv`, [["HSN", "Rate", "Taxable", "IGST", "CGST", "SGST"], ...hsnRows])}>HSN CSV</button>
              <button type="button" className={btnSecondary} onClick={() => { const blob = new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }); const el = document.createElement("a"); el.href = URL.createObjectURL(blob); el.download = `GSTR1-${month}.json`; el.click(); }}>JSON</button>
            </>
          )}
        </div>
        {g && (
          <>
            <div className="text-sm">Invoices: <b>{g.totals.invoices}</b> · Taxable: <b>₹ {inr2(g.totals.taxable)}</b> · GST: <b>₹ {inr2(g.totals.tax)}</b> · Value: <b>₹ {inr2(g.totals.total)}</b></div>
            <h3 className="font-semibold">B2B (customers with GSTIN)</h3>
            <T head={["GSTIN", "Name", "Invoice", "Date", "POS", "Value", "Taxable", "IGST", "CGST", "SGST"]} rows={b2bRows} />
            <h3 className="font-semibold">B2CS (unregistered, by place of supply &amp; rate)</h3>
            <T head={["POS", "Rate", "Taxable", "IGST", "CGST", "SGST"]} rows={b2csRows} />
            <h3 className="font-semibold">HSN summary</h3>
            <T head={["HSN", "Rate", "Taxable", "IGST", "CGST", "SGST"]} rows={hsnRows} />
            <h3 className="font-semibold">Credit notes</h3>
            <T head={["Note", "Date", "GSTIN", "Name", "Taxable", "GST", "Total"]} rows={g.creditNotes.map((c) => [c.docNo, d(c.date), c.gstin || "—", c.name, c.taxable, c.tax, c.total])} />
            <p className="text-xs text-muted">Working sheet for your accountant or the GST portal. Check it before filing; it is not filed from here.</p>
          </>
        )}
      </div>

      <div className={`${card} mt-6 space-y-4 p-5`}>
        <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Invoice aging (unpaid balances)</h2>
        {a && (
          <>
            <div className="grid gap-3 sm:grid-cols-5">
              <div className="rounded-lg bg-surface p-3"><div className="text-xs text-muted">Outstanding</div><div className="text-lg font-bold">₹ {inr2(a.outstanding)}</div></div>
              {a.buckets.map((b) => <div key={b} className={`rounded-lg p-3 ${b === "90+" ? "bg-red-50" : "bg-surface"}`}><div className="text-xs text-muted">{b} days</div><div className="text-lg font-bold">₹ {inr2(a.totals[b])}</div></div>)}
            </div>
            <h3 className="font-semibold">By customer</h3>
            <T head={["Customer", "Phone", "Invoices", ...a.buckets.map((b) => `${b} d`), "Balance"]} rows={a.customers.map((c) => [c.customer, c.phone || "—", String(c.invoices), ...a.buckets.map((b) => Number(c[b]) || 0), c.balance])} />
            <h3 className="font-semibold">Invoices</h3>
            <T head={["Invoice", "Date", "Customer", "Days", "Total", "Balance"]} rows={a.rows.map((r) => [r.docNo, d(r.date), r.customer, String(r.days), r.total, r.balance])} />
          </>
        )}
      </div>
    </div>
  );
}
