"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { card, fmtDate } from "../lib/constants";
import type { Lead } from "../lib/types";
import { ErrorText, PageHeader, StageBadge } from "../components/ui";
import CallFromMobile from "../components/CallFromMobile";

export default function FollowUps() {
  const [overdue, setOverdue] = useState<Lead[] | null>(null);
  const [today, setToday] = useState<Lead[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api<{ leads: Lead[] }>("/leads?due=overdue&limit=100"), api<{ leads: Lead[] }>("/leads?due=today&limit=100")])
      .then(([o, t]) => {
        setOverdue(o.leads);
        setToday(t.leads);
      })
      .catch((e) => setError(e.message));
  }, []);

  const section = (title: string, leads: Lead[] | null, tone: string) => (
    <div className={`${card} p-5`}>
      <h2 className={`mb-3 text-sm font-medium uppercase tracking-[0.12em] ${tone}`}>
        {title} {leads && `(${leads.length})`}
      </h2>
      {!leads ? (
        <p className="text-sm text-muted/70">Loading…</p>
      ) : leads.length === 0 ? (
        <p className="text-sm text-muted/70">Nothing here 🎉</p>
      ) : (
        <ul className="divide-y divide-black/5">
          {leads.map((l) => (
            <li key={l._id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
              <div>
                <Link href={`/admin/crm/leads/${l._id}`} className="font-semibold text-foreground hover:text-brand-red">{l.name}</Link>
                <span className="ml-2 text-muted">{l.city}</span>
                <div className="text-xs text-muted/70">{fmtDate(l.nextFollowUpAt, true)}{l.assignedTo ? ` · ${l.assignedTo.name}` : ""}</div>
              </div>
              <div className="flex items-center gap-3">
                <StageBadge stage={l.stage} />
                <CallFromMobile leadId={l._id} compact />
                <a href={`tel:${l.phone}`} className="rounded-lg bg-brand-red px-3 py-1.5 text-xs font-semibold text-white">Call {l.phone}</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <>
      <PageHeader title="Follow-ups" subtitle="Log an activity on the lead to set the next follow-up date" />
      <ErrorText error={error} />
      <div className="space-y-6">
        {section("Overdue", overdue, "text-red-600")}
        {section("Today", today, "text-foreground")}
      </div>
    </>
  );
}
