"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api, compact } from "../../crm/lib/api";
import { btnPrimary, btnSecondary, card, inputCls, labelCls } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { SYSTEM_TYPES } from "../lib/constants";
import type { CertComponent, Certificate } from "../lib/sales";

const day = (d?: string | null) => (d ? new Date(d).toISOString().slice(0, 10) : "");
type Form = {
  type: "completion" | "warranty";
  date: string;
  customer: { name: string; phone: string; address: string; state: string };
  invoice?: string;
  project?: string;
  systemKw: string;
  systemType: string;
  installDate: string;
  commissionDate: string;
  discomAppNo: string;
  consumerNo: string;
  workmanshipWarrantyYears: string;
  notes: string;
};

// New (optionally prefilled from ?doc=<invoiceId>) or edit (?id=<certId>).
export default function CertificateForm() {
  const search = useSearchParams();
  const router = useRouter();
  const editId = search.get("id");
  const [form, setForm] = useState<Form>({
    type: search.get("type") === "warranty" ? "warranty" : "completion",
    date: day(new Date().toISOString()),
    customer: { name: "", phone: "", address: "", state: "" },
    systemKw: "",
    systemType: "ongrid",
    installDate: "",
    commissionDate: "",
    discomAppNo: "",
    consumerNo: "",
    workmanshipWarrantyYears: "5",
    notes: "",
  });
  const [components, setComponents] = useState<CertComponent[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const docId = search.get("doc");
    if (editId) {
      api<{ certificate: Certificate }>(`/certificates/${editId}`).then(({ certificate: c }) => {
        setForm({
          type: c.type,
          date: day(c.date),
          customer: { name: "", phone: "", address: "", state: "", ...c.customer },
          invoice: typeof c.invoice === "object" ? c.invoice?._id : c.invoice ?? undefined,
          project: typeof c.project === "object" ? c.project?._id : c.project ?? undefined,
          systemKw: String(c.systemKw ?? ""),
          systemType: c.systemType ?? "ongrid",
          installDate: day(c.installDate),
          commissionDate: day(c.commissionDate),
          discomAppNo: c.discomAppNo ?? "",
          consumerNo: c.consumerNo ?? "",
          workmanshipWarrantyYears: String(c.workmanshipWarrantyYears ?? 5),
          notes: c.notes ?? "",
        });
        setComponents(c.components);
      }).catch((e) => setError(e.message));
    } else if (docId) {
      api<{ prefill: Partial<Certificate> & { customer: Form["customer"] } }>(`/certificates/prefill/${docId}`).then(({ prefill: p }) => {
        setForm((f) => ({
          ...f,
          customer: { name: "", phone: "", address: "", state: "", ...compact(p.customer ?? {}) },
          invoice: typeof p.invoice === "string" ? p.invoice : undefined,
          project: typeof p.project === "string" ? p.project : undefined,
          systemKw: String(p.systemKw ?? ""),
          systemType: p.systemType ?? f.systemType,
        }));
        setComponents(p.components ?? []);
      }).catch((e) => setError(e.message));
    }
  }, [search, editId]);

  async function save() {
    const num = (v: string) => (v === "" ? undefined : Number(v));
    const body = {
      ...compact({ type: form.type, date: form.date, systemType: form.systemType, discomAppNo: form.discomAppNo, consumerNo: form.consumerNo, notes: form.notes, invoice: form.invoice, project: form.project }),
      customer: compact(form.customer),
      systemKw: num(form.systemKw),
      workmanshipWarrantyYears: num(form.workmanshipWarrantyYears),
      installDate: form.installDate || null,
      commissionDate: form.commissionDate || null,
      components: components.map((c) => compact({ ...c, qty: c.qty === undefined || String(c.qty) === "" ? undefined : Number(c.qty), warrantyYears: c.warrantyYears ? Number(c.warrantyYears) : undefined, performanceWarrantyYears: c.performanceWarrantyYears ? Number(c.performanceWarrantyYears) : undefined })),
    };
    try {
      const r = await api<{ certificate: Certificate }>(editId ? `/certificates/${editId}` : "/certificates", { method: editId ? "PATCH" : "POST", body });
      router.push(`/admin/erp/certificates/${r.certificate._id}`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const f = (k: keyof Form, label: string, type = "text") => (
    <div><label className={labelCls}>{label}</label><input type={type} value={form[k] as string} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} /></div>
  );
  const cf = (k: keyof Form["customer"], label: string) => (
    <div><label className={labelCls}>{label}</label><input value={form.customer[k]} onChange={(e) => setForm({ ...form, customer: { ...form.customer, [k]: e.target.value } })} className={inputCls} /></div>
  );
  const setComp = (n: number, patch: Partial<CertComponent>) => setComponents(components.map((c, i) => (i === n ? { ...c, ...patch } : c)));
  const cell = "w-full rounded border border-black/5 px-2 py-1 text-sm";

  return (
    <>
      <div className="mb-3"><Link href="/admin/erp/certificates" className="text-sm text-brand-red">← Certificates</Link></div>
      <PageHeader title={editId ? "Edit Certificate" : "New Certificate"} actions={<button onClick={save} disabled={!form.customer.name} className={btnPrimary}>Save</button>} />
      <ErrorText error={error} />
      <div className={`${card} grid gap-4 p-5 sm:grid-cols-3`}>
        <div>
          <label className={labelCls}>Certificate Type</label>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Form["type"] })} className={inputCls} disabled={Boolean(editId)}>
            <option value="completion">Work Completion / Commissioning</option>
            <option value="warranty">Warranty Certificate</option>
          </select>
        </div>
        {f("date", "Date", "date")}
        <div />
        {cf("name", "Customer Name *")}
        {cf("phone", "Phone")}
        {cf("state", "State")}
        <div className="sm:col-span-3">{cf("address", "Installation Address")}</div>
        {f("systemKw", "System Size (kWp)", "number")}
        <div>
          <label className={labelCls}>System Type</label>
          <select value={form.systemType} onChange={(e) => setForm({ ...form, systemType: e.target.value })} className={inputCls}>
            {SYSTEM_TYPES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        {f("workmanshipWarrantyYears", "Workmanship Warranty (yrs)", "number")}
        {f("installDate", "Installation Date", "date")}
        {f("commissionDate", "Commissioning Date", "date")}
        <div />
        {f("consumerNo", "Electricity Consumer No")}
        {f("discomAppNo", "DISCOM / Portal Application No")}
      </div>

      <div className={`${card} mt-6 overflow-x-auto p-5`}>
        <h2 className="font-display text-xl font-medium mb-3 text-muted">Components & Serial Numbers</h2>
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead><tr className="text-xs uppercase text-muted"><th className="p-1">Item</th><th className="p-1">Make</th><th className="p-1">Model</th><th className="w-16 p-1">Qty</th><th className="p-1">Serial Nos (comma separated)</th><th className="w-20 p-1">Warranty yrs</th><th className="w-20 p-1">Perf. yrs</th><th /></tr></thead>
          <tbody>
            {components.map((c, n) => (
              <tr key={n}>
                {(["name", "make", "model", "qty", "serials", "warrantyYears", "performanceWarrantyYears"] as const).map((k) => (
                  <td key={k} className="p-1">
                    {k === "serials"
                      ? <textarea rows={1} value={c.serials ?? ""} onChange={(e) => setComp(n, { serials: e.target.value })} className={cell} />
                      : <input value={c[k] ?? ""} onChange={(e) => setComp(n, { [k]: e.target.value })} className={cell} />}
                  </td>
                ))}
                <td className="p-1"><button onClick={() => setComponents(components.filter((_, i) => i !== n))} className="text-lg text-muted/70 hover:text-red-600" aria-label="Remove">×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={() => setComponents([...components, { name: "" }])} className={`${btnSecondary} mt-3`}>+ Component</button>
      </div>
      <div className={`${card} mt-6 p-5`}><label className={labelCls}>Notes / Additional Terms</label><textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} /></div>
    </>
  );
}
