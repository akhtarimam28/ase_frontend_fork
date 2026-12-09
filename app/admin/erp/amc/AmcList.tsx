"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { btnPrimary, card, inputCls, inr, labelCls } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { AMC_EXCLUSIONS, AMC_SCOPE, type Amc } from "./types";

const today = () => new Date().toISOString().slice(0, 10);
const plusYear = (iso: string) => { const d = new Date(iso); d.setFullYear(d.getFullYear() + 1); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); };
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN");
const STATUS: Record<Amc["status"], string> = { draft: "bg-slate-100", active: "bg-emerald-100 text-emerald-700", expired: "bg-amber-100 text-amber-800", cancelled: "bg-red-100 text-red-700" };

export default function AmcList() {
  const [list, setList] = useState<Amc[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", state: "Jharkhand", gstin: "", systemKw: "", systemType: "ongrid", startDate: today(), endDate: plusYear(today()), visitsPerYear: "4", amount: "", notes: "" });

  const load = () => api<{ contracts: Amc[] }>("/amc").then((r) => setList(r.contracts)).catch((e) => setError((e as Error).message));
  useEffect(() => { load(); }, []);

  async function create() {
    setError(null);
    try {
      await api("/amc", {
        method: "POST",
        body: {
          customer: { name: f.name, phone: f.phone || undefined, email: f.email || undefined, address: f.address || undefined, state: f.state || undefined, gstin: f.gstin || undefined },
          systemKw: f.systemKw ? Number(f.systemKw) : undefined,
          systemType: f.systemType,
          startDate: f.startDate,
          endDate: f.endDate,
          visitsPerYear: Number(f.visitsPerYear) || 4,
          amount: Number(f.amount) || 0,
          scope: AMC_SCOPE,
          exclusions: AMC_EXCLUSIONS,
          notes: f.notes || undefined,
        },
      });
      setOpen(false);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const due = list.flatMap((c) => (c.status === "active" ? c.visits.filter((v) => !v.done && new Date(v.due) < new Date(Date.now() + 14 * 864e5)).map((v) => ({ c, v })) : []));
  const field = (k: keyof typeof f, label: string, type = "text") => (
    <div><label className={labelCls}>{label}</label><input type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value, ...(k === "startDate" ? { endDate: plusYear(e.target.value) } : {}) })} className={inputCls} /></div>
  );

  return (
    <div>
      <PageHeader title="AMC Contracts" subtitle="Annual maintenance contracts and their visit schedule" actions={<button className={btnPrimary} onClick={() => setOpen((v) => !v)}>{open ? "Close" : "+ New AMC"}</button>} />
      <ErrorText error={error} />

      {open && (
        <div className={`${card} mb-6 grid gap-4 p-5 sm:grid-cols-4`}>
          {field("name", "Customer name *")}
          {field("phone", "Phone")}
          {field("email", "Email")}
          {field("gstin", "GSTIN")}
          <div className="sm:col-span-3">{field("address", "Site address")}</div>
          {field("state", "State")}
          {field("systemKw", "System kW", "number")}
          <div>
            <label className={labelCls}>System type</label>
            <select value={f.systemType} onChange={(e) => setF({ ...f, systemType: e.target.value })} className={inputCls}>
              <option value="ongrid">On-grid</option><option value="offgrid">Off-grid</option><option value="hybrid">Hybrid</option><option value="vfd-pump">Solar pump</option>
            </select>
          </div>
          {field("startDate", "Start date", "date")}
          {field("endDate", "End date", "date")}
          {field("visitsPerYear", "Visits per year", "number")}
          {field("amount", "AMC amount ₹ (before GST)", "number")}
          <div className="sm:col-span-2">{field("notes", "Notes")}</div>
          <div className="flex items-end sm:col-span-4"><button className={btnPrimary} disabled={!f.name} onClick={create}>Create contract</button><span className="ml-3 text-xs text-muted">Standard scope and exclusions are added; edit them on the contract.</span></div>
        </div>
      )}

      {due.length > 0 && (
        <div className={`${card} mb-6 p-4`}>
          <div className="mb-2 text-sm font-bold">Visits due in the next 14 days</div>
          {due.map(({ c, v }) => <div key={v._id} className="text-sm"><Link href={`/admin/erp/amc/${c._id}`} className="text-blue-600">{c.contractNo}</Link> · {c.customer.name} · due {fmt(v.due)}</div>)}
        </div>
      )}

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left text-xs uppercase text-muted"><th className="p-3">Contract</th><th>Customer</th><th>System</th><th>Period</th><th>Visits</th><th className="text-right">Amount</th><th className="p-3">Status</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr key={c._id} className="border-b border-black/5">
                <td className="p-3"><Link href={`/admin/erp/amc/${c._id}`} className="font-semibold text-blue-600">{c.contractNo}</Link></td>
                <td>{c.customer.name}<div className="text-xs text-muted">{c.customer.phone}</div></td>
                <td>{c.systemKw ? `${c.systemKw} kW` : "—"}</td>
                <td>{fmt(c.startDate)} – {fmt(c.endDate)}</td>
                <td>{c.visits.filter((v) => v.done).length}/{c.visits.length}</td>
                <td className="text-right">{inr(c.amount * (1 + c.gstRate))}</td>
                <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs ${STATUS[c.status]}`}>{c.status}</span></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={7} className="p-6 text-center text-muted">No AMC contracts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
