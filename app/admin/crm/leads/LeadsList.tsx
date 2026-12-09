"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { RiAddLine, RiChat3Line, RiMapPin2Line, RiPhoneLine, RiSearchLine, RiStarFill, RiStarLine, RiWhatsappLine } from "@remixicon/react";
import { api } from "../lib/api";
import { SEGMENTS, SOURCES, TIER_META, btnPrimary, dispositionMeta, fmtDate, inputCls, smsLink, telLink, waLink } from "../lib/constants";
import type { Lead, User } from "../lib/types";
import { useCurrentUser } from "../components/CrmShell";
import LeadForm from "../components/LeadForm";
import CallFromMobile from "../components/CallFromMobile";
import { ErrorText, Modal, PageHeader, StageBadge } from "../components/ui";
import { toast } from "../../components/ui";

const PAGE_SIZE = 25;

// Smart inbox tabs (server side: /api/leads?tab=…).
const TABS: { id: string; label: string }[] = [
  { id: "relevant", label: "Relevant" },
  { id: "recent", label: "Recent" },
  { id: "all", label: "All" },
  { id: "followup", label: "Follow-up due" },
  { id: "new", label: "New lead" },
  { id: "contacted", label: "Contacted" },
  { id: "call_again", label: "Call again" },
  { id: "need_quotation", label: "Need quotation" },
  { id: "quotation_sent", label: "Quotation sent" },
  { id: "negotiation", label: "Negotiation" },
  { id: "won", label: "Deal done" },
  { id: "future", label: "In future" },
  { id: "important", label: "Important" },
  { id: "irrelevant", label: "Irrelevant" },
];

export default function LeadsList() {
  const me = useCurrentUser();
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState("relevant");
  const [search, setSearch] = useState("");
  const [source, setSource] = useState("");
  const [segment, setSegment] = useState("");
  const [label, setLabel] = useState("");
  const [city, setCity] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<{ counts: Record<string, number>; labels: string[]; cities: string[] } | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (me.role === "admin") api<{ users: User[] }>("/users").then((r) => setUsers(r.users)).catch(() => {});
  }, [me.role]);

  const loadMeta = useCallback(() => {
    api<{ counts: Record<string, number>; labels: string[]; cities: string[] }>("/leads/meta/counts").then(setMeta).catch(() => {});
  }, []);
  useEffect(loadMeta, [loadMeta]);

  const load = useCallback(() => {
    const params = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (tab !== "all") params.set("tab", tab);
    if (search) params.set("search", search);
    if (source) params.set("source", source);
    if (segment) params.set("segment", segment);
    if (label) params.set("label", label);
    if (city) params.set("city", city);
    if (assignedTo) params.set("assignedTo", assignedTo);
    setLoading(true);
    return api<{ leads: Lead[]; total: number }>(`/leads?${params}`)
      .then((r) => {
        setLeads(r.leads);
        setTotal(r.total);
        setError(null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, tab, search, source, segment, label, city, assignedTo]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function toggleImportant(l: Lead) {
    try {
      await api(`/leads/${l._id}`, { method: "PATCH", body: { important: !l.important } });
      setLeads((xs) => xs.map((x) => (x._id === l._id ? { ...x, important: !l.important } : x)));
      loadMeta();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const sel = `${inputCls} w-auto`;

  return (
    <>
      <PageHeader
        title="Leads"
        subtitle="Smart inbox — filter, call, WhatsApp and record the outcome in one place"
        actions={<button onClick={() => setCreating(true)} className={`${btnPrimary} flex items-center gap-1.5`}><RiAddLine className="h-4 w-4" /> New lead</button>}
      />

      <div className="-mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { setTab(t.id); setPage(1); }}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition ${tab === t.id ? "bg-foreground text-white" : "bg-white text-foreground/80 hover:bg-black/5"}`}
          >
            {t.label}
            {meta?.counts[t.id] !== undefined && <span className={`rounded-full px-1.5 text-xs tabular-nums ${tab === t.id ? "bg-white/20" : "bg-surface text-muted"}`}>{meta.counts[t.id]}</span>}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-black/5 bg-white p-3">
        <label className="flex min-w-[14rem] flex-1 items-center gap-2 rounded-xl bg-surface px-3">
          <RiSearchLine className="h-4 w-4 text-muted" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Name, phone, email, company, city, requirement…" className="h-10 flex-1 bg-transparent text-sm outline-none" />
        </label>
        <select value={source} onChange={(e) => { setSource(e.target.value); setPage(1); }} className={sel} aria-label="Source">
          <option value="">All sources</option>
          {SOURCES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <select value={segment} onChange={(e) => { setSegment(e.target.value); setPage(1); }} className={sel} aria-label="Segment">
          <option value="">All segments</option>
          {SEGMENTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        {meta && meta.labels.length > 0 && (
          <select value={label} onChange={(e) => { setLabel(e.target.value); setPage(1); }} className={sel} aria-label="Label">
            <option value="">All labels</option>
            {meta.labels.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        )}
        {meta && meta.cities.length > 0 && (
          <select value={city} onChange={(e) => { setCity(e.target.value); setPage(1); }} className={sel} aria-label="City">
            <option value="">All locations</option>
            {meta.cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        )}
        {me.role === "admin" && users.length > 1 && (
          <select value={assignedTo} onChange={(e) => { setAssignedTo(e.target.value); setPage(1); }} className={sel} aria-label="Assigned to">
            <option value="">Everyone</option>
            <option value="none">Unassigned</option>
            {users.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
          </select>
        )}
      </div>

      <ErrorText error={error} />

      <ul className={`space-y-2 transition-opacity ${loading ? "opacity-60" : ""}`}>
        {leads.length === 0 && !loading && <li className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-12 text-center text-sm text-muted">No leads in this view.</li>}
        {leads.map((l) => {
          const disp = dispositionMeta(l.disposition);
          const overdue = l.nextFollowUpAt && new Date(l.nextFollowUpAt) < new Date();
          return (
            <li key={l._id} className="group flex flex-wrap items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 transition hover:border-brand-red/40 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] sm:flex-nowrap sm:p-4">
              <button type="button" onClick={() => toggleImportant(l)} aria-label={l.important ? "Unmark important" : "Mark important"} className="shrink-0 text-muted hover:text-amber-500">
                {l.important ? <RiStarFill className="h-5 w-5 text-amber-500" /> : <RiStarLine className="h-5 w-5" />}
              </button>
              <Link href={`/admin/crm/leads/${l._id}`} className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-foreground group-hover:text-brand-red">{l.name}</span>
                  {l.company && <span className="text-sm text-muted">· {l.company}</span>}
                  {l.tier && <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase ${TIER_META[l.tier]}`}>{l.tier}</span>}
                  <StageBadge stage={l.stage} />
                  {disp && <span className={`rounded-full px-2 py-0.5 text-xs ${disp.color}`}>{disp.label}</span>}
                  {l.labels?.map((x) => <span key={x} className="rounded-full bg-brand-red/10 px-2 py-0.5 text-xs text-brand-red">{x}</span>)}
                </div>
                <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
                  <span>{l.phone}</span>
                  {l.city && <span className="flex items-center gap-0.5"><RiMapPin2Line className="h-3 w-3" />{l.city}</span>}
                  <span>{SOURCES.find((x) => x.value === l.source)?.label ?? l.source}</span>
                  {(l.requirement || l.requiredKW) && <span className="max-w-[18rem] truncate">{l.requirement ?? `${l.requiredKW} kW ${l.systemType ?? ""}`}</span>}
                  {l.nextFollowUpAt && <span className={overdue ? "font-medium text-red-600" : "text-brand-red"}>↻ {fmtDate(l.nextFollowUpAt)}</span>}
                </div>
              </Link>
              <div className="flex shrink-0 gap-1.5">
                <CallFromMobile leadId={l._id} compact />
                <a href={telLink(l.phone)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-white" aria-label="Call"><RiPhoneLine className="h-4 w-4" /></a>
                <a href={waLink(l.phone, `Namaste ${l.name.split(" ")[0]} ji 🙏`)} target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-600 text-white" aria-label="WhatsApp"><RiWhatsappLine className="h-4 w-4" /></a>
                <a href={smsLink(l.phone)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface text-foreground" aria-label="SMS"><RiChat3Line className="h-4 w-4" /></a>
              </div>
            </li>
          );
        })}
      </ul>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-black/10 bg-white px-3 py-1.5 disabled:opacity-40">← Prev</button>
          <span className="text-muted">Page {page} of {pages} · {total} leads</span>
          <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-black/10 bg-white px-3 py-1.5 disabled:opacity-40">Next →</button>
        </div>
      )}

      {creating && (
        <Modal title="New lead" onClose={() => setCreating(false)}>
          <LeadForm onCancel={() => setCreating(false)} onSaved={(lead) => router.push(`/admin/crm/leads/${lead._id}`)} />
        </Modal>
      )}
    </>
  );
}
