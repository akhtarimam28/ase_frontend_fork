"use client";

import { useCallback, useEffect, useState } from "react";
import { api, compact } from "../../../crm/lib/api";
import { btnPrimary, btnSecondary, card, inputCls, labelCls } from "../../../crm/lib/constants";
import { ErrorText, Modal, PageHeader } from "../../../crm/components/ui";
import type { Vendor } from "../../lib/types";
import { Empty, Th, rowLink, td, theadRow } from "../../components/ui";

export default function Vendors() {
  const [vendors, setVendors] = useState<Vendor[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Vendor | "new" | null>(null);

  const load = useCallback(() => {
    api<{ vendors: Vendor[] }>("/vendors?active=all").then((r) => setVendors(r.vendors)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  return (
    <>
      <PageHeader title="Vendors" subtitle="Suppliers for panels, inverters and BOS" actions={<button onClick={() => setEditing("new")} className={btnPrimary}>+ Vendor</button>} />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className={theadRow}><Th>Name</Th><Th>Contact</Th><Th>Phone</Th><Th>Email</Th><Th>GSTIN</Th></tr></thead>
          <tbody>
            {vendors?.map((v) => (
              <tr key={v._id} onClick={() => setEditing(v)} className={`${rowLink} ${v.active ? "" : "opacity-50"}`}>
                <td className={`${td} font-semibold text-foreground`}>{v.name}</td>
                <td className={td}>{v.contactPerson ?? "—"}</td>
                <td className={td}>{v.phone ?? "—"}</td>
                <td className={td}>{v.email ?? "—"}</td>
                <td className={`${td} font-mono text-xs`}>{v.gstin ?? "—"}</td>
              </tr>
            ))}
            {vendors?.length === 0 && <Empty cols={5}>No vendors yet</Empty>}
          </tbody>
        </table>
      </div>
      {editing && <VendorForm vendor={editing === "new" ? null : editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </>
  );
}

function VendorForm({ vendor, onClose, onSaved }: { vendor: Vendor | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: vendor?.name ?? "",
    contactPerson: vendor?.contactPerson ?? "",
    phone: vendor?.phone ?? "",
    email: vendor?.email ?? "",
    gstin: vendor?.gstin ?? "",
    address: vendor?.address ?? "",
  });
  const [active, setActive] = useState(vendor?.active ?? true);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api(vendor ? `/vendors/${vendor._id}` : "/vendors", { method: vendor ? "PATCH" : "POST", body: { ...compact(form), active } });
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  const field = (k: keyof typeof form, label: string) => (
    <div><label className={labelCls}>{label}</label><input value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} /></div>
  );

  return (
    <Modal title={vendor ? "Edit Vendor" : "New Vendor"} onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        {field("name", "Name *")}
        {field("contactPerson", "Contact Person")}
        {field("phone", "Phone")}
        {field("email", "Email")}
        {field("gstin", "GSTIN")}
        <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active</label>
        <div className="sm:col-span-2"><label className={labelCls}>Address</label><textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputCls} /></div>
        <div className="sm:col-span-2"><ErrorText error={error} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className={btnSecondary}>Cancel</button>
          <button type="submit" disabled={!form.name} className={btnPrimary}>Save</button>
        </div>
      </form>
    </Modal>
  );
}
