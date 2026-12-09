"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, inputCls } from "../../../crm/lib/constants";
import { ErrorText } from "../../../crm/components/ui";
import { inr2, type CompanySettings } from "../../lib/sales";
import { BankBlock, Letterhead, Signature, printSheet } from "../../sales/components/Letterhead";
import type { Amc } from "../types";

const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—");

export default function AmcView() {
  const { id } = useParams<{ id: string }>();
  const [c, setC] = useState<Amc | null>(null);
  const [s, setS] = useState<CompanySettings | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [edit, setEdit] = useState(false);
  const [scope, setScope] = useState("");
  const [excl, setExcl] = useState("");

  useEffect(() => {
    Promise.all([api<{ contract: Amc }>(`/amc/${id}`), api<{ settings: CompanySettings }>("/settings")])
      .then(([a, b]) => { setC(a.contract); setS(b.settings); setScope(a.contract.scope.join("\n")); setExcl(a.contract.exclusions.join("\n")); })
      .catch((e) => setError((e as Error).message));
  }, [id]);

  const save = async (body: Record<string, unknown>) => {
    try { setC((await api<{ contract: Amc }>(`/amc/${id}`, { method: "PATCH", body })).contract); setError(null); } catch (e) { setError((e as Error).message); }
  };
  const visit = async (vid: string, done: boolean) => {
    try { setC((await api<{ contract: Amc }>(`/amc/${id}/visits/${vid}`, { body: { done } })).contract); } catch (e) { setError((e as Error).message); }
  };

  if (!c || !s) return <><ErrorText error={error} />{!error && <p className="text-sm text-muted">Loading…</p>}</>;
  const gst = c.amount * c.gstRate;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link href="/admin/erp/amc" className="text-sm text-blue-600">← AMC Contracts</Link>
        <div className="flex flex-wrap gap-2">
          {c.status === "draft" && <button className={btnPrimary} onClick={() => save({ status: "active" })}>Activate</button>}
          {c.status === "active" && <button className={`${btnSecondary} text-red-600`} onClick={() => save({ status: "cancelled" })}>Cancel contract</button>}
          <button className={btnSecondary} onClick={() => setEdit((v) => !v)}>{edit ? "Done editing" : "Edit scope"}</button>
          <button className={btnSecondary} onClick={() => window.print()}>Print / PDF</button>
        </div>
      </div>
      <ErrorText error={error} />
      {edit && (
        <div className="mb-4 grid gap-3 sm:grid-cols-2 print:hidden">
          <div><div className="text-sm font-semibold">Scope (one per line)</div><textarea rows={8} value={scope} onChange={(e) => setScope(e.target.value)} className={inputCls} /></div>
          <div><div className="text-sm font-semibold">Exclusions (one per line)</div><textarea rows={8} value={excl} onChange={(e) => setExcl(e.target.value)} className={inputCls} /></div>
          <button className={btnPrimary} onClick={() => save({ scope: scope.split("\n").map((x) => x.trim()).filter(Boolean), exclusions: excl.split("\n").map((x) => x.trim()).filter(Boolean) })}>Save</button>
        </div>
      )}

      <div className={printSheet}>
        <Letterhead s={s} title="Annual Maintenance Contract" meta={<><div>No: <b>{c.contractNo}</b></div><div>Date: {fmt(c.date)}</div><div className="capitalize">Status: {c.status}</div></>} />
        <div className="mt-5 grid gap-6 text-sm sm:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase text-slate-500">Customer</div>
            <div className="font-semibold">{c.customer.name}</div>
            {c.customer.address && <div>{c.customer.address}</div>}
            <div>{[c.customer.phone, c.customer.email].filter(Boolean).join(" · ")}</div>
            {c.customer.gstin && <div>GSTIN: {c.customer.gstin}</div>}
          </div>
          <div>
            <div className="text-xs font-semibold uppercase text-slate-500">Contract</div>
            <div>System: {c.systemKw ? `${c.systemKw} kW` : "—"} {c.systemType ?? ""}</div>
            <div>Period: <b>{fmt(c.startDate)}</b> to <b>{fmt(c.endDate)}</b></div>
            <div>Preventive visits: {c.visitsPerYear} per year</div>
          </div>
        </div>

        <h3 className="mt-6 font-bold uppercase text-[#0a1e3f]">Scope of services</h3>
        <ul className="ml-5 list-disc text-sm">{c.scope.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <h3 className="mt-4 font-bold uppercase text-[#0a1e3f]">Exclusions</h3>
        <ul className="ml-5 list-disc text-sm">{c.exclusions.map((x, i) => <li key={i}>{x}</li>)}</ul>

        <h3 className="mt-4 font-bold uppercase text-[#0a1e3f]">Visit schedule</h3>
        <table className="mt-1 w-full border-collapse text-sm">
          <thead><tr className="bg-slate-100"><th className="border px-2 py-1 text-left">#</th><th className="border px-2 py-1 text-left">Due</th><th className="border px-2 py-1 text-left">Status</th><th className="border px-2 py-1 text-left">Notes</th></tr></thead>
          <tbody>
            {c.visits.map((v, i) => (
              <tr key={v._id}>
                <td className="border px-2 py-1">{i + 1}</td>
                <td className="border px-2 py-1">{fmt(v.due)}</td>
                <td className="border px-2 py-1">
                  {v.done ? `Done ${fmt(v.doneAt)}` : "Pending"}
                  <button className="ml-2 text-xs text-blue-600 print:hidden" onClick={() => visit(v._id, !v.done)}>{v.done ? "undo" : "mark done"}</button>
                </td>
                <td className="border px-2 py-1">{v.notes ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 ml-auto w-72 text-sm">
          <div className="flex justify-between"><span>AMC charges</span><span>₹ {inr2(c.amount)}</span></div>
          <div className="flex justify-between"><span>GST @ {Math.round(c.gstRate * 100)}%</span><span>₹ {inr2(gst)}</span></div>
          <div className="flex justify-between border-t pt-1 font-bold"><span>Total</span><span>₹ {inr2(c.amount + gst)}</span></div>
        </div>

        <p className="mt-5 text-xs text-slate-600">Payment: 100% advance at the start of the contract. The contract can be renewed before {fmt(c.endDate)}. Breakdown calls are attended within 48 hours of registration.</p>
        <div className="mt-8 flex items-end justify-between gap-6">
          <BankBlock s={s} />
          <div className="text-xs"><div className="h-14" /><div className="border-t border-slate-400 pt-1">Customer signature</div></div>
          <Signature s={s} />
        </div>
      </div>
    </>
  );
}
