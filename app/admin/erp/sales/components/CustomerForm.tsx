"use client";

import { useState } from "react";
import { api, compact } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, inputCls, labelCls } from "../../../crm/lib/constants";
import { ErrorText, Modal } from "../../../crm/components/ui";
import { STATES, stateByCode, type Customer } from "../../lib/sales";

export default function CustomerForm({ customer, onClose, onSaved }: { customer: Customer | null; onClose: () => void; onSaved: (c: Customer) => void }) {
  const [form, setForm] = useState({
    name: customer?.name ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    gstin: customer?.gstin ?? "",
    billingAddress: customer?.billingAddress ?? "",
    shippingAddress: customer?.shippingAddress ?? "",
    city: customer?.city ?? "",
    pincode: customer?.pincode ?? "",
    stateCode: customer?.stateCode ?? "",
    notes: customer?.notes ?? "",
  });
  const [active, setActive] = useState(customer?.active ?? true);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    // A GSTIN's first two digits are the state code; fill it in when the user hasn't picked one.
    const stateCode = form.stateCode || (/^\d{2}/.test(form.gstin) ? form.gstin.slice(0, 2) : "");
    const body = { ...compact({ ...form, stateCode }), state: stateByCode(stateCode)?.name, active };
    try {
      const r = await api<{ customer: Customer }>(customer ? `/customers/${customer._id}` : "/customers", { method: customer ? "PATCH" : "POST", body });
      onSaved(r.customer);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const field = (k: keyof typeof form, label: string) => (
    <div><label className={labelCls}>{label}</label><input value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} /></div>
  );
  const area = (k: keyof typeof form, label: string) => (
    <div className="sm:col-span-2"><label className={labelCls}>{label}</label><textarea rows={2} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} /></div>
  );

  return (
    <Modal title={customer ? "Edit Customer" : "New Customer"} onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        {field("name", "Name *")}
        {field("phone", "Phone")}
        {field("email", "Email")}
        {field("gstin", "GSTIN (for B2B)")}
        {area("billingAddress", "Billing Address")}
        {area("shippingAddress", "Site / Shipping Address (if different)")}
        {field("city", "City")}
        {field("pincode", "Pincode")}
        <div>
          <label className={labelCls}>State (place of supply)</label>
          <select value={form.stateCode} onChange={(e) => setForm({ ...form, stateCode: e.target.value })} className={inputCls}>
            <option value="">—</option>
            {STATES.map((s) => <option key={s.code} value={s.code}>{s.code} · {s.name}</option>)}
          </select>
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active</label>
        {area("notes", "Notes")}
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!form.name} className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}
