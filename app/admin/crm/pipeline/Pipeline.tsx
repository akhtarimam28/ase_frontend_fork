"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../lib/api";
import { SOURCES, STAGES, TIER_META, dispositionMeta, fmtDate, inr, telLink, waLink } from "../lib/constants";
import { RiPhoneLine, RiWhatsappLine, RiStarFill } from "@remixicon/react";
import type { Lead, Stage } from "../lib/types";
import { ErrorText, PageHeader } from "../components/ui";

const PER_COLUMN = 50;

export default function Pipeline() {
  const [columns, setColumns] = useState<Partial<Record<Stage, { leads: Lead[]; total: number }>>>({});
  const [dragOver, setDragOver] = useState<Stage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [losing, setLosing] = useState<{ id: string; reason: string } | null>(null);

  const load = useCallback(() => {
    Promise.all(STAGES.map((s) => api<{ leads: Lead[]; total: number }>(`/leads?stage=${s.value}&limit=${PER_COLUMN}`)))
      .then((results) => setColumns(Object.fromEntries(STAGES.map((s, i) => [s.value, results[i]]))))
      .catch((e) => setError(e.message));
  }, []);

  useEffect(load, [load]);

  async function drop(e: React.DragEvent, stage: Stage) {
    e.preventDefault();
    setDragOver(null);
    const [leadId, from] = e.dataTransfer.getData("text/plain").split("|");
    if (!leadId || from === stage) return;
    if (stage === "lost") return setLosing({ id: leadId, reason: "" });
    move(leadId, stage);
  }

  async function move(leadId: string, stage: Stage, lostReason?: string) {
    try {
      await api(`/leads/${leadId}/stage`, { method: "PATCH", body: { stage, lostReason } });
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <>
      <PageHeader title="Pipeline" subtitle="Lead → Contacted → Qualified → Site survey → Quotation → Follow-up → Negotiation → Won / Lost. Drag a card to move it." />
      {losing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setLosing(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (!losing.reason.trim()) return;
              move(losing.id, "lost", losing.reason.trim());
              setLosing(null);
            }}
            className="hero-rise w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
          >
            <p className="font-display text-lg font-medium">Why was this lead lost?</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Price too high", "Went with competitor", "Not interested now", "No roof / space", "Budget issue", "Not reachable"].map((r) => (
                <button key={r} type="button" onClick={() => setLosing({ ...losing, reason: r })} className={`rounded-full px-2.5 py-1 text-xs ${losing.reason === r ? "bg-brand-red text-white" : "bg-surface text-foreground/80"}`}>{r}</button>
              ))}
            </div>
            <input autoFocus value={losing.reason} onChange={(e) => setLosing({ ...losing, reason: e.target.value })} placeholder="Or type a reason" className="mt-3 w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red" />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setLosing(null)} className="rounded-lg border border-black/10 px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Mark lost</button>
            </div>
          </form>
        </div>
      )}
      <ErrorText error={error} />
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((s) => {
          const col = columns[s.value];
          const value = col?.leads.reduce((n, l) => n + (l.expectedValue ?? 0), 0) ?? 0;
          return (
            <div
              key={s.value}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(s.value);
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => drop(e, s.value)}
              className={`flex w-64 shrink-0 flex-col rounded-xl bg-surface p-3 ${dragOver === s.value ? "ring-2 ring-brand-red/30" : ""}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.color}`}>{s.label}</span>
                <span className="text-xs font-semibold text-muted">{col?.total ?? "…"}</span>
              </div>
              {value > 0 && <div className="-mt-2 mb-2 text-xs text-muted">{inr(value)}</div>}
              <div className="flex min-h-24 flex-col gap-2">
                {col?.leads.map((l) => (
                  <div
                    key={l._id}
                    role="link"
                    tabIndex={0}
                    onClick={() => router.push(`/admin/crm/leads/${l._id}`)}
                    onKeyDown={(e) => e.key === "Enter" && router.push(`/admin/crm/leads/${l._id}`)}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/plain", `${l._id}|${l.stage}`)}
                    className="cursor-grab rounded-lg border border-black/5 bg-white p-3 text-sm shadow-sm hover:border-brand-red"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-foreground">{l.important && <RiStarFill className="mr-1 inline h-3.5 w-3.5 text-amber-500" />}{l.name}</span>
                      {l.tier && <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase ${TIER_META[l.tier]}`}>{l.tier}</span>}
                    </div>
                    {l.company && <div className="text-xs text-foreground/70">{l.company}</div>}
                    <div className="text-xs text-muted">{l.city || l.phone}{l.requiredKW ? ` · ${l.requiredKW} kW` : ""}</div>
                    {l.expectedValue ? <div className="mt-1 text-xs font-semibold">{inr(l.expectedValue)}</div> : null}
                    {l.nextFollowUpAt && <div className="mt-1 text-xs text-brand-red">↻ {fmtDate(l.nextFollowUpAt)}</div>}
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <span className="rounded-full bg-surface px-1.5 py-0.5 text-[10px] text-muted">{SOURCES.find((x) => x.value === l.source)?.label ?? l.source}</span>
                      {l.disposition && <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${dispositionMeta(l.disposition)?.color}`}>{dispositionMeta(l.disposition)?.label}</span>}
                      {l.labels?.slice(0, 2).map((x) => <span key={x} className="rounded-full bg-brand-red/10 px-1.5 py-0.5 text-[10px] text-brand-red">{x}</span>)}
                      {Date.now() - new Date(l.updatedAt).getTime() > 7 * 864e5 && s.value !== "won" && s.value !== "lost" && <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[10px] text-red-700">idle 7d+</span>}
                    </div>
                    <div className="mt-2 flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <a href={telLink(l.phone)} onClick={(e) => e.stopPropagation()} className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-foreground hover:bg-black/5" aria-label="Call"><RiPhoneLine className="h-3.5 w-3.5" /></a>
                      <a href={waLink(l.phone)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-50 text-green-700 hover:bg-green-100" aria-label="WhatsApp"><RiWhatsappLine className="h-3.5 w-3.5" /></a>
                      {l.assignedTo && <span className="ml-auto self-center text-[10px] text-muted/70">{l.assignedTo.name}</span>}
                    </div>
                  </div>
                ))}
                {col && col.total > col.leads.length && (
                  <Link href="/admin/crm/leads" className="text-center text-xs text-brand-red">+{col.total - col.leads.length} more</Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
