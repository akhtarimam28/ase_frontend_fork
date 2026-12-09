"use client";

import { useEffect, useState } from "react";
import { api } from "../../crm/lib/api";
import { btnPrimary, card, inputCls, labelCls } from "../../crm/lib/constants";
import { ErrorText, PageHeader } from "../../crm/components/ui";
import { DOC_META, STATES, stateByCode, type CompanySettings, type DocType } from "../lib/sales";

const SOLAR_FIELDS: [string, string][] = [
  ["unitsPerKwDay", "Generation (units / kW / day)"],
  ["defaultTariff", "Default tariff (₹/unit)"],
  ["structurePerKw", "Structure (₹ per kW)"],
  ["dcCablePerKw", "DC cable (₹ per kW)"],
  ["acCablePerKw", "AC cable (₹ per kW)"],
  ["bosLumpsum", "ACDB/DCDB/BOS (₹ lump sum)"],
  ["earthingLumpsum", "Earthing + LA (₹ lump sum)"],
  ["installationPerKw", "Installation (₹ per kW)"],
  ["netMetering", "Net-metering liaison (₹)"],
];
const PREFIX_KEYS = ["quotation", "proforma", "invoice", "credit_note", "delivery_challan", "receipt", "certificate"];

export default function SettingsForm() {
  const [s, setS] = useState<CompanySettings | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api<{ settings: CompanySettings }>("/settings").then((r) => setS(r.settings)).catch((e) => setError(e.message));
  }, []);

  if (!s) return error ? <ErrorText error={error} /> : <p className="text-sm text-muted">Loading…</p>;

  const set = (patch: Partial<CompanySettings>) => {
    setS({ ...s, ...patch });
    setSaved(false);
  };
  async function save() {
    try {
      const { companyName, tagline, logoUrl, letterheadUrl, address, stateCode, gstin, pan, phone, email, website, bank, signatory, signatureUrl, prefixes, terms, about, solar } = s!;
      const r = await api<{ settings: CompanySettings }>("/settings", {
        method: "PATCH",
        body: { companyName, tagline, logoUrl, letterheadUrl, address, stateCode, state: stateByCode(stateCode)?.name, gstin, pan, phone, email, website, bank, signatory, signatureUrl, prefixes, terms, about, solar },
      });
      setS(r.settings);
      setSaved(true);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const text = (k: keyof CompanySettings, label: string) => (
    <div><label className={labelCls}>{label}</label><input value={(s[k] as string) ?? ""} onChange={(e) => set({ [k]: e.target.value })} className={inputCls} /></div>
  );

  return (
    <>
      <PageHeader title="Company Settings" subtitle="Letterhead, GST, bank, numbering and solar pricing used on all documents" actions={<button onClick={save} className={btnPrimary}>{saved ? "Saved ✓" : "Save"}</button>} />
      <ErrorText error={error} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className={`${card} grid gap-4 p-5 sm:grid-cols-2`}>
          <h2 className="font-display text-xl font-medium text-muted sm:col-span-2">Company</h2>
          {text("companyName", "Company Name")}
          {text("tagline", "Tagline")}
          <div className="sm:col-span-2"><label className={labelCls}>Address</label><textarea rows={2} value={s.address ?? ""} onChange={(e) => set({ address: e.target.value })} className={inputCls} /></div>
          <div>
            <label className={labelCls}>State (for CGST/SGST vs IGST)</label>
            <select value={s.stateCode ?? ""} onChange={(e) => set({ stateCode: e.target.value })} className={inputCls}>
              <option value="">—</option>
              {STATES.map((x) => <option key={x.code} value={x.code}>{x.code} · {x.name}</option>)}
            </select>
          </div>
          {text("gstin", "GSTIN")}
          {text("pan", "PAN")}
          {text("phone", "Phone")}
          {text("email", "Email")}
          {text("website", "Website")}
          {text("logoUrl", "Logo URL (e.g. /logo.png)")}
          {text("letterheadUrl", "Quotation letterhead banner URL (e.g. /letterhead.jpg)")}
          {text("signatureUrl", "Signature image URL")}
          {text("signatory", "Authorised signatory name")}
          <div className="sm:col-span-2"><label className={labelCls}>About us (used in proposals)</label><textarea rows={3} value={s.about ?? ""} onChange={(e) => set({ about: e.target.value })} className={inputCls} /></div>
        </section>

        <div className="space-y-6">
          <section className={`${card} grid gap-4 p-5 sm:grid-cols-2`}>
            <h2 className="font-display text-xl font-medium text-muted sm:col-span-2">Bank Details</h2>
            {(["accountName", "name", "accountNo", "ifsc", "branch", "upi"] as const).map((k) => (
              <div key={k}>
                <label className={labelCls}>{{ accountName: "Account Name", name: "Bank Name", accountNo: "Account No", ifsc: "IFSC", branch: "Branch", upi: "UPI ID" }[k]}</label>
                <input value={s.bank?.[k] ?? ""} onChange={(e) => set({ bank: { ...s.bank, [k]: e.target.value } })} className={inputCls} />
              </div>
            ))}
          </section>
          <section className={`${card} grid gap-4 p-5 sm:grid-cols-3`}>
            <h2 className="font-display text-xl font-medium text-muted sm:col-span-3">Number Prefixes <span className="font-normal normal-case text-muted/70">→ PREFIX/25-26/0001</span></h2>
            {PREFIX_KEYS.map((k) => (
              <div key={k}>
                <label className={labelCls}>{DOC_META[k as DocType]?.label ?? k}</label>
                <input value={s.prefixes?.[k] ?? ""} onChange={(e) => set({ prefixes: { ...s.prefixes, [k]: e.target.value } })} className={inputCls} />
              </div>
            ))}
          </section>
        </div>

        <section className={`${card} grid gap-4 p-5 sm:grid-cols-3`}>
          <h2 className="font-display text-xl font-medium text-muted sm:col-span-3">Solar BOM Rates</h2>
          {SOLAR_FIELDS.map(([k, label]) => (
            <div key={k}>
              <label className={labelCls}>{label}</label>
              <input type="number" step="any" value={s.solar?.[k] ?? ""} onChange={(e) => set({ solar: { ...s.solar, [k]: Number(e.target.value) } })} className={inputCls} />
            </div>
          ))}
          {(["bosGstRate", "serviceGstRate"] as const).map((k) => (
            <div key={k}>
              <label className={labelCls}>{k === "bosGstRate" ? "BOS GST %" : "Service GST %"}</label>
              <input type="number" step="any" value={Math.round((s.solar?.[k] ?? 0) * 1000) / 10} onChange={(e) => set({ solar: { ...s.solar, [k]: Number(e.target.value) / 100 } })} className={inputCls} />
            </div>
          ))}
        </section>

        <section className={`${card} space-y-4 p-5`}>
          <h2 className="font-display text-xl font-medium text-muted">Default Terms & Conditions</h2>
          {(Object.keys(DOC_META) as DocType[]).map((t) => (
            <div key={t}>
              <label className={labelCls}>{DOC_META[t].label}</label>
              <textarea rows={3} value={s.terms?.[t] ?? ""} onChange={(e) => set({ terms: { ...s.terms, [t]: e.target.value } })} className={inputCls} />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
