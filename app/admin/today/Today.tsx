"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  RiAlarmWarningLine, RiArrowRightLine, RiCalendarEventLine, RiCheckLine, RiPhoneLine, RiSparkling2Line, RiTimeLine, RiWhatsappLine,
} from "@remixicon/react";
import AdminHero from "../components/AdminHero";
import AutopilotCard from "../components/AutopilotCard";
import { EmptyState, PageSkeleton, SectionTitle, toast } from "../components/ui";
import { askCopilot } from "../components/CopilotDrawer";
import { DISPOSITIONS, dispositionMeta, telLink, waLink } from "../crm/lib/constants";
import type { Disposition, Reminder } from "../crm/lib/types";
import { buildAlerts, fetchSummary, getJson, inr, periodRange, sourceLabel, stageLabel, type Summary } from "../lib/ops";

const time = (d: string) => new Date(d).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

async function send(path: string, method: string, body: unknown) {
  const r = await fetch(`/api${path}`, { method, headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error ?? "Failed");
  return d;
}

/** A short opener line from what we know about the lead (no AI call needed). */
function opener(r: Reminder) {
  const l = r.lead;
  if (!l) return r.notes ?? "";
  const name = l.name.split(" ")[0];
  switch (l.disposition) {
    case "call_not_picked": return `Namaste ${name} ji, pehle call kiya tha — 2 minute baat ho sakti hai solar ke liye?`;
    case "quotation_sent": return `${name} ji, quotation dekha aapne? Koi sawal ho to abhi clear kar dete hain.`;
    case "need_quotation": return `Quotation banana hai — ${l.requirement ?? "requirement"} confirm karke bhejein.`;
    case "interested": return `${name} ji, site survey ke liye kal ya parso ka time fix karein?`;
    default: return l.requirement ? `Requirement: ${l.requirement}` : `Stage: ${stageLabel(l.stage)}`;
  }
}

export default function Today() {
  const [due, setDue] = useState<Reminder[] | null>(null);
  const [upcoming, setUpcoming] = useState<Reminder[]>([]);
  const [sum, setSum] = useState<{ now: Summary | null; prev: Summary | null }>({ now: null, prev: null });
  const [authed, setAuthed] = useState(true);
  const [question, setQuestion] = useState("");
  const [picking, setPicking] = useState<string | null>(null);
  const [now, setNow] = useState(0); // read the clock after mount, never during render

  const load = useCallback(async () => {
    const [d, u] = await Promise.all([getJson<{ reminders: Reminder[] }>("/reminders?due=until_today"), getJson<{ reminders: Reminder[] }>("/reminders?due=upcoming")]);
    if (!d) return setAuthed(false), setDue([]);
    setDue(d.reminders);
    setUpcoming((u?.reminders ?? []).filter((r) => new Date(r.dueAt).getTime() < Date.now() + 8 * 864e5));
    const w = periodRange("week");
    const [now, prev] = await Promise.all([fetchSummary(w.from, w.to), fetchSummary(w.prevFrom, w.prevTo)]);
    setSum({ now, prev });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load
    setNow(Date.now());
    load();
  }, [load]);

  const startToday = now ? new Date(now).setHours(0, 0, 0, 0) : 0;
  const overdue = useMemo(() => (due ?? []).filter((r) => new Date(r.dueAt).getTime() < startToday), [due, startToday]);
  const todays = useMemo(() => (due ?? []).filter((r) => new Date(r.dueAt).getTime() >= startToday), [due, startToday]);
  const alerts = buildAlerts(sum.now, sum.prev, overdue);

  async function done(r: Reminder) {
    try {
      await send(`/reminders/${r._id}`, "PATCH", { done: true });
      setDue((xs) => xs?.filter((x) => x._id !== r._id) ?? null);
      toast("Marked done");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "error");
    }
  }
  async function snooze(r: Reminder, hours: number | "tomorrow") {
    const at = hours === "tomorrow" ? new Date(new Date(Date.now() + 864e5).setHours(11, 0, 0, 0)) : new Date(Date.now() + hours * 3600e3);
    try {
      await send(`/reminders/${r._id}`, "PATCH", { dueAt: at.toISOString() });
      toast(`Snoozed to ${at.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}`);
      load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "error");
    }
  }
  async function outcome(r: Reminder, d: Disposition) {
    if (!r.lead) return;
    let remindAt: string | undefined;
    if (d === "in_future") {
      const v = (document.getElementById(`future-${r._id}`) as HTMLInputElement | null)?.value;
      if (!v) return toast("Pick a date first", "error");
      remindAt = new Date(v).toISOString();
    }
    try {
      const res = await send(`/leads/${r.lead._id}/disposition`, "PATCH", { disposition: d, remindAt });
      toast(res.reminder ? `${dispositionMeta(d)?.label} — next: ${new Date(res.reminder.dueAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}` : `${dispositionMeta(d)?.label} saved`);
      setPicking(null);
      load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "error");
    }
  }

  const Item = ({ r, late }: { r: Reminder; late?: boolean }) => (
    <li className={`rounded-2xl border bg-white p-4 transition hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] ${late ? "border-red-200" : "border-black/5"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${late ? "bg-red-100 text-red-700" : "bg-surface text-muted"}`}>{late ? `Overdue · ${day(r.dueAt)}` : time(r.dueAt)}</span>
            {r.priority === "high" && <span className="rounded-full bg-brand-red/10 px-2 py-0.5 text-xs font-medium text-brand-red">High</span>}
            {r.lead?.disposition && <span className={`rounded-full px-2 py-0.5 text-xs ${dispositionMeta(r.lead.disposition)?.color}`}>{dispositionMeta(r.lead.disposition)?.label}</span>}
          </div>
          <p className="mt-1.5 font-display text-lg font-medium text-foreground">{r.lead ? <Link href={`/admin/crm/leads/${r.lead._id}`} className="hover:text-brand-red">{r.lead.name}</Link> : r.title}</p>
          <p className="text-sm text-muted">{[r.lead?.company, r.lead?.city, r.lead && stageLabel(r.lead.stage)].filter(Boolean).join(" · ") || r.title}</p>
          {opener(r) && <p className="mt-2 rounded-xl bg-surface-warm px-3 py-2 text-sm text-foreground/90">💬 {opener(r)}</p>}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {r.lead?.phone && (
            <>
              <a href={telLink(r.lead.phone)} className="flex items-center gap-1 rounded-lg bg-foreground px-3 py-2 text-xs font-medium text-white"><RiPhoneLine className="h-4 w-4" /> Call</a>
              <a href={waLink(r.lead.phone, opener(r))} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white"><RiWhatsappLine className="h-4 w-4" /> WhatsApp</a>
            </>
          )}
          <button type="button" onClick={() => done(r)} className="flex items-center gap-1 rounded-lg border border-black/10 px-3 py-2 text-xs hover:border-green-500 hover:text-green-700"><RiCheckLine className="h-4 w-4" /> Done</button>
          <button type="button" onClick={() => snooze(r, 1)} className="rounded-lg border border-black/10 px-3 py-2 text-xs hover:border-brand-red">+1 h</button>
          <button type="button" onClick={() => snooze(r, "tomorrow")} className="rounded-lg border border-black/10 px-3 py-2 text-xs hover:border-brand-red">Tomorrow</button>
        </div>
      </div>
      {r.lead && (
        <div className="mt-3 border-t border-black/5 pt-3">
          {picking === r._id ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted">Call outcome:</span>
              {DISPOSITIONS.map((d) => (
                <button key={d.value} type="button" title={d.hint} onClick={() => outcome(r, d.value)} className={`rounded-full px-2.5 py-1 text-xs font-medium ${d.color} hover:ring-2 hover:ring-black/10`}>{d.label}</button>
              ))}
              <input id={`future-${r._id}`} type="datetime-local" className="rounded-lg border border-black/10 px-2 py-1 text-xs" aria-label="Future date" />
            </div>
          ) : (
            <button type="button" onClick={() => setPicking(r._id)} className="text-xs font-medium text-brand-red hover:underline">Record call outcome → auto next reminder</button>
          )}
        </div>
      )}
    </li>
  );

  return (
    <div className="min-h-screen pb-16">
      <AdminHero
        eyebrow={now ? new Date(now).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : "Today"}
        title="Today"
        subtitle="Kisko call karna hai, kya bolna hai, kya pending hai — sab ek jagah."
        image="/hero/plant-2.webp"
        actions={due && <span className="rounded-full bg-white/15 px-4 py-2 text-sm text-white backdrop-blur">{overdue.length} overdue · {todays.length} today · {upcoming.length} upcoming</span>}
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
        <div className="min-w-0 space-y-10">
          {!due ? (
            <PageSkeleton />
          ) : !authed ? (
            <EmptyState title="Log in to see today's plan" hint="Reminders and follow-ups come from the CRM." action={<Link href="/admin/crm/login" className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white">Log in</Link>} />
          ) : (
            <>
              <section>
                <SectionTitle eyebrow="Do these first" title="Today's plan" aside={<button type="button" onClick={() => askCopilot("Aaj kisko call karun? Har lead ke liye talking points aur WhatsApp message do")} className="flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white"><RiSparkling2Line className="h-4 w-4" /> AI call plan</button>} />
                {overdue.length + todays.length === 0 ? (
                  <EmptyState title="All clear for today 🎉" hint="No reminders due. Add leads or check upcoming follow-ups." />
                ) : (
                  <ul className="space-y-3">
                    {overdue.map((r) => <Item key={r._id} r={r} late />)}
                    {todays.map((r) => <Item key={r._id} r={r} />)}
                  </ul>
                )}
              </section>
              <section>
                <SectionTitle eyebrow="Next 7 days" title="Upcoming plan" />
                {upcoming.length === 0 ? (
                  <p className="text-sm text-muted">Nothing scheduled for the coming week.</p>
                ) : (
                  <ol className="space-y-2 border-l border-black/10 pl-5">
                    {upcoming.map((r) => (
                      <li key={r._id} className="relative">
                        <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-red ring-4 ring-surface" />
                        <p className="text-sm text-foreground"><span className="font-medium">{day(r.dueAt)}, {time(r.dueAt)}</span> — {r.lead?.name ?? r.title}</p>
                        <p className="text-xs text-muted">{r.title}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            </>
          )}
        </div>

        <aside className="space-y-6">
          <AutopilotCard />
          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="flex items-center gap-2 font-display text-lg font-medium text-foreground"><RiSparkling2Line className="h-5 w-5 text-brand-red" /> Ask about your business</div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (question.trim()) askCopilot(question.trim());
                setQuestion("");
              }}
              className="mt-3"
            >
              <textarea value={question} onChange={(e) => setQuestion(e.target.value)} rows={3} placeholder="Is mahine kitna business hua? Kaunsa source best hai? Kaunse deals close ho sakte hain?" className="w-full resize-none rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red" />
              <button type="submit" className="mt-2 w-full rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red-dark">Ask Copilot</button>
            </form>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Is hafte ka report", "Best lead source?", "Kaunse deals stuck hain?", "Pending payments"].map((q) => (
                <button key={q} type="button" onClick={() => askCopilot(q)} className="rounded-full border border-black/10 px-2.5 py-1 text-xs text-muted hover:border-brand-red hover:text-brand-red">{q}</button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="flex items-center gap-2 font-display text-lg font-medium text-foreground"><RiAlarmWarningLine className="h-5 w-5 text-brand-red" /> AI alerts</div>
            {alerts.length === 0 ? (
              <p className="mt-2 text-sm text-muted">No alerts right now.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {alerts.map((a, i) => (
                  <li key={i} className={`rounded-xl border-l-4 p-3 text-sm ${a.level === "red" ? "border-red-500 bg-red-50" : a.level === "amber" ? "border-amber-500 bg-amber-50" : "border-green-500 bg-green-50"}`}>
                    <p className="font-medium text-foreground">{a.level === "red" ? "⚠ " : a.level === "green" ? "✓ " : "• "}{a.title}</p>
                    <p className="text-xs text-muted">{a.detail}</p>
                    <div className="mt-1.5 flex gap-3 text-xs">
                      {a.href && <Link href={a.href} className="font-medium text-brand-red hover:underline">Open →</Link>}
                      {a.ask && <button type="button" onClick={() => askCopilot(a.ask)} className="font-medium text-foreground hover:underline">Let AI handle</button>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {sum.now && (
            <div className="rounded-2xl border border-black/5 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-lg font-medium text-foreground"><RiCalendarEventLine className="h-5 w-5 text-brand-red" /> This week</span>
                <Link href="/admin/reports" className="text-xs text-brand-red hover:underline">Full report <RiArrowRightLine className="inline h-3 w-3" /></Link>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                {[["Leads", sum.now.leads.new], ["Calls", sum.now.activity.calls], ["Quotes", sum.now.quotes.count], ["Won", sum.now.won.count], ["Collected", inr(sum.now.collections)], ["Pipeline", inr(sum.now.pipeline.value)]].map(([k, v]) => (
                  <div key={k as string} className="rounded-xl bg-surface p-3"><dt className="text-xs text-muted">{k}</dt><dd className="font-display text-lg font-medium tabular-nums text-foreground">{v}</dd></div>
                ))}
              </dl>
              {sum.now.bySource.length > 0 && <p className="mt-3 flex items-center gap-1 text-xs text-muted"><RiTimeLine className="h-3.5 w-3.5" /> Top source: {sourceLabel([...sum.now.bySource].sort((a, b) => b.leads - a.leads)[0].source)}</p>}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
