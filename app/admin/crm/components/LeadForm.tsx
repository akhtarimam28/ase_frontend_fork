"use client";

import { useEffect, useState } from "react";
import { api, compact } from "../lib/api";
import { SEGMENTS, SOURCES, btnPrimary, btnSecondary, inputCls, labelCls, toLocalInput } from "../lib/constants";
import type { Lead, User } from "../lib/types";
import { useCurrentUser } from "./CrmShell";
import { ErrorText } from "./ui";

type FormState = Record<string, string>;

const fromLead = (lead?: Lead): FormState => ({
  name: lead?.name ?? "",
  phone: lead?.phone ?? "",
  email: lead?.email ?? "",
  address: lead?.address ?? "",
  city: lead?.city ?? "",
  state: lead?.state ?? "",
  pincode: lead?.pincode ?? "",
  source: lead?.source ?? "call",
  segment: lead?.segment ?? "residential",
  monthlyBill: lead?.monthlyBill?.toString() ?? "",
  monthlyUnits: lead?.monthlyUnits?.toString() ?? "",
  roofArea: lead?.roofArea?.toString() ?? "",
  roofType: lead?.roofType ?? "",
  connectionType: lead?.connectionType ?? "",
  requiredKW: lead?.requiredKW?.toString() ?? "",
  systemType: lead?.systemType ?? "",
  assignedTo: lead?.assignedTo?._id ?? "",
  nextFollowUpAt: toLocalInput(lead?.nextFollowUpAt),
  notes: lead?.notes ?? "",
  company: lead?.company ?? "",
  requirement: lead?.requirement ?? "",
  labels: lead?.labels?.join(", ") ?? "",
});

export default function LeadForm({ lead, onSaved, onCancel }: { lead?: Lead; onSaved: (lead: Lead) => void; onCancel: () => void }) {
  const me = useCurrentUser();
  const [form, setForm] = useState<FormState>(() => fromLead(lead));
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (me.role === "admin") api<{ users: User[] }>("/users").then((r) => setUsers(r.users.filter((u) => u.active)));
  }, [me.role]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const body: Record<string, unknown> = compact(form);
    body.labels = form.labels.split(",").map((x) => x.trim()).filter(Boolean);
    if (form.nextFollowUpAt) body.nextFollowUpAt = new Date(form.nextFollowUpAt).toISOString();
    if (lead && !form.nextFollowUpAt) body.nextFollowUpAt = null;
    if (me.role !== "admin") delete body.assignedTo;
    try {
      const r = lead
        ? await api<{ lead: Lead }>(`/leads/${lead._id}`, { method: "PATCH", body })
        : await api<{ lead: Lead }>("/leads", { body });
      onSaved(r.lead);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  const field = (k: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className={labelCls}>{label}</label>
      <input value={form[k]} onChange={set(k)} className={inputCls} {...props} />
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      <ErrorText error={error} />
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Name *", { required: true })}
        {field("phone", "Phone *", { required: true, type: "tel" })}
        {field("company", "Company / organisation")}
        {field("requirement", "Requirement (e.g. 5 kW hybrid, 4 hr backup)")}
        {field("labels", "Labels (comma separated, e.g. VIP, Subsidy, Bank loan)")}
        {field("email", "Email", { type: "email" })}
        {field("city", "City")}
        {field("address", "Address")}
        <div className="grid grid-cols-2 gap-4">
          {field("state", "State")}
          {field("pincode", "Pincode")}
        </div>
        <div>
          <label className={labelCls}>Source</label>
          <select value={form.source} onChange={set("source")} className={inputCls}>
            {SOURCES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Segment</label>
          <select value={form.segment} onChange={set("segment")} className={inputCls}>
            {SEGMENTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="border-t border-black/5 pt-4 text-xs font-medium uppercase tracking-[0.12em] text-foreground">Site & Requirement</div>
      <div className="grid gap-4 sm:grid-cols-3">
        {field("monthlyBill", "Monthly Bill (₹)", { type: "number", min: 0 })}
        {field("monthlyUnits", "Monthly Units (kWh)", { type: "number", min: 0 })}
        {field("requiredKW", "Required kW", { type: "number", min: 0, step: "0.1" })}
        {field("roofArea", "Roof Area (sq ft)", { type: "number", min: 0 })}
        {field("roofType", "Roof Type", { placeholder: "RCC / Tin shed / Ground" })}
        <div>
          <label className={labelCls}>Connection</label>
          <select value={form.connectionType} onChange={set("connectionType")} className={inputCls}>
            <option value="">—</option>
            <option value="1-phase">1-Phase</option>
            <option value="3-phase">3-Phase</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>System Type</label>
          <select value={form.systemType} onChange={set("systemType")} className={inputCls}>
            <option value="">—</option>
            <option value="ongrid">On-grid</option>
            <option value="hybrid">Hybrid</option>
            <option value="offgrid">Off-grid</option>
          </select>
        </div>
        {field("nextFollowUpAt", "Next Follow-up", { type: "datetime-local" })}
        {me.role === "admin" && (
          <div>
            <label className={labelCls}>Assigned To</label>
            <select value={form.assignedTo} onChange={set("assignedTo")} className={inputCls}>
              <option value="">{lead ? "Unassigned" : "Me"}</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div>
        <label className={labelCls}>Notes</label>
        <textarea value={form.notes} onChange={set("notes")} rows={3} className={inputCls} />
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className={btnSecondary}>Cancel</button>
        <button type="submit" disabled={busy} className={btnPrimary}>{busy ? "Saving…" : lead ? "Save Changes" : "Create Lead"}</button>
      </div>
    </form>
  );
}
