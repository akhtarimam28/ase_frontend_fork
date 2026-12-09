"use client";

import { useCallback, useEffect, useState } from "react";
import { api, compact } from "../lib/api";
import { btnPrimary, btnSecondary, card, inputCls, labelCls } from "../lib/constants";
import type { Role, User } from "../lib/types";
import { useCurrentUser } from "../components/CrmShell";
import { ErrorText, Modal, PageHeader } from "../components/ui";

export default function Team() {
  const me = useCurrentUser();
  const [users, setUsers] = useState<User[]>([]);
  const [editing, setEditing] = useState<User | "new" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    api<{ users: User[] }>("/users").then((r) => setUsers(r.users)).catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  if (me.role !== "admin") return <ErrorText error="Only admins can manage the team." />;

  async function toggle(u: User) {
    try {
      await api(`/users/${u._id}`, { method: "PATCH", body: { active: !u.active } });
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <>
      <PageHeader title="Team" subtitle="Sales reps see only the leads assigned to them" actions={<button onClick={() => setEditing("new")} className={btnPrimary}>+ Add Member</button>} />
      <ErrorText error={error} />
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 bg-surface text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className={`border-b border-black/5 ${u.active ? "" : "text-muted/70"}`}>
                <td className="px-4 py-2.5 font-medium">{u.name}</td>
                <td className="px-4 py-2.5">{u.email}</td>
                <td className="px-4 py-2.5">{u.phone || "—"}</td>
                <td className="px-4 py-2.5 capitalize">{u.role}</td>
                <td className="px-4 py-2.5">{u.active ? "Active" : "Disabled"}</td>
                <td className="px-4 py-2.5 text-right">
                  <button onClick={() => setEditing(u)} className="mr-3 text-brand-red">Edit</button>
                  {u._id !== me._id && (
                    <button onClick={() => toggle(u)} className={u.active ? "text-red-600" : "text-emerald-600"}>
                      {u.active ? "Disable" : "Enable"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <Modal title={editing === "new" ? "Add Team Member" : `Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <UserForm user={editing === "new" ? undefined : editing} onDone={() => { setEditing(null); load(); }} />
        </Modal>
      )}
    </>
  );
}

function UserForm({ user, onDone }: { user?: User; onDone: () => void }) {
  const [form, setForm] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: user?.phone ?? "", role: (user?.role ?? "sales") as Role, password: "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (user) await api(`/users/${user._id}`, { method: "PATCH", body: compact(form) });
      else await api("/users", { body: form });
      onDone();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <ErrorText error={error} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={labelCls}>Name *</label><input required value={form.name} onChange={set("name")} className={inputCls} /></div>
        <div><label className={labelCls}>Email *</label><input required type="email" value={form.email} onChange={set("email")} className={inputCls} /></div>
        <div><label className={labelCls}>Phone</label><input value={form.phone} onChange={set("phone")} className={inputCls} /></div>
        <div>
          <label className={labelCls}>Role</label>
          <select value={form.role} onChange={set("role")} className={inputCls}>
            <option value="sales">Sales Rep</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>{user ? "New Password (leave blank to keep)" : "Password * (min 8 chars)"}</label>
          <input type="password" required={!user} minLength={8} value={form.password} onChange={set("password")} className={inputCls} />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onDone} className={btnSecondary}>Cancel</button>
        <button type="submit" disabled={busy} className={btnPrimary}>{busy ? "Saving…" : "Save"}</button>
      </div>
    </form>
  );
}
