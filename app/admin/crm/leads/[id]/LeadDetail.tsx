"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/api";
import { ACTIVITY_TYPES, SEGMENTS, SOURCES, STAGES, btnPrimary, btnSecondary, card, fmtDate, inputCls, inr, labelCls } from "../../lib/constants";
import type { Activity, Lead, Quotation, Stage } from "../../lib/types";
import { useCurrentUser } from "../../components/CrmShell";
import LeadForm from "../../components/LeadForm";
import QuoteBuilder from "../../components/QuoteBuilder";
import LeadWorkspace from "../../components/LeadWorkspace";
import CallFromMobile from "../../components/CallFromMobile";
import { ErrorText, Modal, PageHeader, QuoteStatusBadge, StageBadge } from "../../components/ui";

export default function LeadDetail() {
  const { id } = useParams<{ id: string }>();
  const me = useCurrentUser();
  const router = useRouter();
  const [lead, setLead] = useState<Lead | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [quotes, setQuotes] = useState<Quotation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [quoting, setQuoting] = useState(false);
  const [lostFor, setLostFor] = useState<string | null>(null);
  const [project, setProject] = useState<{ _id: string; projectNo: string } | null>(null);

  const load = useCallback(() => {
    Promise.all([
      api<{ lead: Lead }>(`/leads/${id}`),
      api<{ activities: Activity[] }>(`/leads/${id}/activities`),
      api<{ quotations: Quotation[] }>(`/quotations?lead=${id}`),
      api<{ projects: { _id: string; projectNo: string }[] }>(`/projects?lead=${id}`),
    ])
      .then(([l, a, q, p]) => {
        setLead(l.lead);
        setActivities(a.activities);
        setQuotes(q.quotations);
        setProject(p.projects[0] ?? null);
      })
      .catch((e) => setError(e.message));
  }, [id]);

  useEffect(load, [load]);

  async function createProject() {
    try {
      const r = await api<{ project: { _id: string } }>(`/projects/from-lead/${id}`, { method: "POST", body: {} });
      router.push(`/admin/erp/projects/${r.project._id}`);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function changeStage(stage: Stage, lostReason?: string) {
    if (stage === "lost" && !lostReason) return setLostFor("");
    try {
      await api(`/leads/${id}/stage`, { method: "PATCH", body: { stage, lostReason } });
      setLostFor(null);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function remove() {
    if (!confirm("Delete this lead with all its activities and quotations?")) return;
    await api(`/leads/${id}`, { method: "DELETE" });
    router.replace("/admin/crm/leads");
  }

  if (error && !lead) return <ErrorText error={error} />;
  if (!lead) return <p className="text-sm text-muted">Loading…</p>;

  const info: [string, React.ReactNode][] = [
    ["Phone", <a key="p" href={`tel:${lead.phone}`} className="text-brand-red">{lead.phone}</a>],
    ["Email", lead.email || "—"],
    ["Address", [lead.address, lead.city, lead.state, lead.pincode].filter(Boolean).join(", ") || "—"],
    ["Source", SOURCES.find((s) => s.value === lead.source)?.label],
    ["Segment", SEGMENTS.find((s) => s.value === lead.segment)?.label],
    ["Monthly Bill", lead.monthlyBill ? inr(lead.monthlyBill) : "—"],
    ["Monthly Units", lead.monthlyUnits ? `${lead.monthlyUnits} kWh` : "—"],
    ["Required", lead.requiredKW ? `${lead.requiredKW} kW ${lead.systemType ?? ""}` : "—"],
    ["Roof", [lead.roofType, lead.roofArea && `${lead.roofArea} sq ft`].filter(Boolean).join(" · ") || "—"],
    ["Connection", lead.connectionType ?? "—"],
    ["Expected Value", inr(lead.expectedValue)],
    ["Assigned To", lead.assignedTo?.name ?? "Unassigned"],
    ["Next Follow-up", fmtDate(lead.nextFollowUpAt, true)],
    ["Created", fmtDate(lead.createdAt)],
  ];

  return (
    <>
      <Link href="/admin/crm/leads" className="text-sm text-brand-red">← All leads</Link>
      <PageHeader
        title={lead.name}
        subtitle={lead.leadNo}
        actions={
          <>
            <CallFromMobile leadId={lead._id} />
            <a href={`https://wa.me/91${lead.phone.replace(/\D/g, "").slice(-10)}`} target="_blank" rel="noreferrer" className={btnSecondary}>WhatsApp</a>
            <button onClick={() => setEditing(true)} className={btnSecondary}>Edit</button>
            <button onClick={() => setQuoting(true)} className={btnPrimary}>+ Quotation</button>
            {project ? (
              <Link href={`/admin/erp/projects/${project._id}`} className={btnSecondary}>Project {project.projectNo} ↗</Link>
            ) : (
              lead.stage === "won" && me.role === "admin" && <button onClick={createProject} className={btnPrimary}>Create Project</button>
            )}
            {me.role === "admin" && <button onClick={remove} className={`${btnSecondary} text-red-600`}>Delete</button>}
          </>
        }
      />
      <ErrorText error={error} />

      <div className={`${card} mb-6 flex flex-wrap gap-2 p-4`}>
        {STAGES.map((s) => (
          <button
            key={s.value}
            onClick={() => s.value !== lead.stage && changeStage(s.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              s.value === lead.stage ? `${s.color} ring-2 ring-brand-red/30` : "border border-black/5 text-muted hover:border-brand-red"
            }`}
          >
            {s.label}
          </button>
        ))}
        {lead.stage === "lost" && lead.lostReason && <span className="self-center text-xs text-red-600">Reason: {lead.lostReason}</span>}
      </div>

      <LeadWorkspace lead={lead} onChange={load} />

      <div className="grid gap-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className={`${card} p-5`}>
            <dl className="grid grid-cols-[8rem_1fr] gap-x-4 gap-y-2 text-sm">
              {info.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            {lead.notes && <p className="mt-4 whitespace-pre-wrap rounded-lg bg-surface p-3 text-sm text-foreground/80">{lead.notes}</p>}
          </div>

          <div className={`${card} p-5`}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-xl font-medium text-foreground">Quotations</h2>
              {me.role === "admin" && (
                <Link href={`/admin/erp/sales/quotations/new?kind=solar&lead=${lead._id}`} className="text-xs font-semibold text-brand-red">
                  + GST Solar Quote / Proposal ↗
                </Link>
              )}
            </div>
            {quotes.length === 0 && <p className="text-sm text-muted/70">No quotations yet</p>}
            <ul className="divide-y divide-black/5">
              {quotes.map((q) => (
                <li key={q._id}>
                  <Link href={`/admin/crm/quotations/${q._id}`} className="flex items-center justify-between py-2 text-sm hover:text-brand-red">
                    <span className="font-semibold">{q.quoteNo}</span>
                    <span className="flex items-center gap-3">{inr(q.total)} <QuoteStatusBadge status={q.status} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {editing && (
        <Modal title="Edit Lead" onClose={() => setEditing(false)}>
          <LeadForm lead={lead} onCancel={() => setEditing(false)} onSaved={() => { setEditing(false); load(); }} />
        </Modal>
      )}
      {quoting && (
        <Modal title="New Quotation" onClose={() => setQuoting(false)}>
          <QuoteBuilder leadId={lead._id} onCancel={() => setQuoting(false)} onSaved={(q) => router.push(`/admin/crm/quotations/${q._id}`)} />
        </Modal>
      )}
      {lostFor !== null && (
        <Modal title="Mark as Lost" onClose={() => setLostFor(null)}>
          <label className={labelCls}>Reason</label>
          <select value={lostFor} onChange={(e) => setLostFor(e.target.value)} className={inputCls}>
            <option value="">Select reason…</option>
            {["Price too high", "Went with competitor", "Not interested", "Roof not suitable", "Not reachable", "Budget / financing issue", "Other"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={() => setLostFor(null)} className={btnSecondary}>Cancel</button>
            <button disabled={!lostFor} onClick={() => changeStage("lost", lostFor)} className={btnPrimary}>Mark Lost</button>
          </div>
        </Modal>
      )}
    </>
  );
}
