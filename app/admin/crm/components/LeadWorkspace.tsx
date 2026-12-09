"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RiAlarmLine, RiChat3Line, RiCheckboxCircleFill, RiCheckboxBlankCircleLine, RiFileCopyLine, RiMapPin2Line, RiPhoneLine,
  RiShareLine, RiSparkling2Line, RiStarFill, RiStarLine, RiStickyNoteLine, RiWhatsappLine,
} from "@remixicon/react";
import { api } from "../lib/api";
import { DISPOSITIONS, dispositionMeta, smsLink, telLink, waLink } from "../lib/constants";
import type { Lead, TimelineItem } from "../lib/types";
import { PAPERWORK_LABELS } from "../../../lib/solar/calc";
import { toast } from "../../components/ui";
import { askCopilot } from "../../components/CopilotDrawer";

type Mode = "note" | "call" | "whatsapp" | "reminder";
const ICON = { note: RiStickyNoteLine, call: RiPhoneLine, whatsapp: RiWhatsappLine, reminder: RiAlarmLine, visit: RiMapPin2Line, survey: RiMapPin2Line, email: RiChat3Line, stage_change: RiCheckboxCircleFill } as Record<string, typeof RiStickyNoteLine>;

/** Workspace for one lead: call outcome, labels, chat-style timeline, paperwork and location. */
export default function LeadWorkspace({ lead, onChange }: { lead: Lead; onChange: () => void }) {
  const [items, setItems] = useState<TimelineItem[]>([]);
  const [mode, setMode] = useState<Mode>("note");
  const [text, setText] = useState("");
  const [when, setWhen] = useState("");
  const [future, setFuture] = useState("");
  const [labelInput, setLabelInput] = useState("");
  const [busy, setBusy] = useState(false);

  const loadTimeline = useCallback(() => {
    api<{ items: TimelineItem[] }>(`/leads/${lead._id}/timeline`).then((r) => setItems(r.items)).catch(() => {});
  }, [lead._id]);
  useEffect(loadTimeline, [loadTimeline]);

  const refresh = () => {
    loadTimeline();
    onChange();
  };

  async function disposition(d: string) {
    if (d === "in_future" && !future) return toast("Pick the future date first", "error");
    try {
      const r = await api<{ reminder?: { dueAt: string } }>(`/leads/${lead._id}/disposition`, { method: "PATCH", body: { disposition: d, ...(d === "in_future" ? { remindAt: new Date(future).toISOString() } : {}) } });
      toast(r.reminder ? `Saved — next reminder ${new Date(r.reminder.dueAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}` : "Saved");
      refresh();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  async function saveLabels(labels: string[], important = lead.important) {
    try {
      await api(`/leads/${lead._id}`, { method: "PATCH", body: { labels, important } });
      onChange();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  async function post(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() && mode !== "reminder") return;
    setBusy(true);
    try {
      if (mode === "note") await api("/notes", { body: { lead: lead._id, body: text.trim() } });
      if (mode === "call" || mode === "whatsapp") await api(`/leads/${lead._id}/activities`, { body: { type: mode, outcome: text.trim(), ...(when ? { nextFollowUpAt: new Date(when).toISOString() } : {}) } });
      if (mode === "reminder") {
        if (!when) throw new Error("Pick date & time");
        await api("/reminders", { body: { lead: lead._id, title: text.trim() || `Follow up — ${lead.name}`, dueAt: new Date(when).toISOString() } });
      }
      setText("");
      setWhen("");
      toast(mode === "reminder" ? "Reminder set" : "Saved");
      refresh();
    } catch (err) {
      toast((err as Error).message, "error");
    } finally {
      setBusy(false);
    }
  }

  async function paper(key: string, done: boolean) {
    try {
      await api(`/leads/${lead._id}/paperwork`, { method: "PATCH", body: { key, done } });
      onChange();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  function captureLocation() {
    if (!navigator.geolocation) return toast("Location not available on this device", "error");
    navigator.geolocation.getCurrentPosition(
      async (p) => {
        const { latitude: lat, longitude: lng } = p.coords;
        await api(`/leads/${lead._id}`, { method: "PATCH", body: { location: { lat, lng, mapsUrl: `https://www.google.com/maps?q=${lat},${lng}` } } }).catch(() => {});
        toast("Site location saved");
        onChange();
      },
      () => toast("Location permission denied", "error"),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }

  const summary = [`*${lead.name}*${lead.company ? ` (${lead.company})` : ""}`, `📞 ${lead.phone}`, lead.city && `📍 ${lead.city}`, lead.requirement && `Need: ${lead.requirement}`, lead.location?.mapsUrl].filter(Boolean).join("\n");
  const disp = dispositionMeta(lead.disposition);
  const paperDone = Object.keys(PAPERWORK_LABELS).filter((k) => lead.paperwork?.find((p) => p.key === k)?.done).length;
  const mapsUrl = lead.location?.mapsUrl ?? (lead.address || lead.city ? `https://www.google.com/maps/search/${encodeURIComponent([lead.address, lead.city, lead.state].filter(Boolean).join(", "))}` : undefined);

  return (
    <div className="mb-6 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section className="rounded-2xl border border-black/5 bg-white">
        <div className="flex flex-wrap items-center gap-2 border-b border-black/5 p-4">
          <a href={telLink(lead.phone)} className="flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-white"><RiPhoneLine className="h-4 w-4" /> Call</a>
          <a href={waLink(lead.phone, `Namaste ${lead.name.split(" ")[0]} ji 🙏`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white"><RiWhatsappLine className="h-4 w-4" /> WhatsApp</a>
          <a href={smsLink(lead.phone)} className="flex items-center gap-1.5 rounded-lg bg-surface px-3 py-2 text-sm"><RiChat3Line className="h-4 w-4" /> SMS</a>
          <a href={`/admin/site/${lead._id}`} className="flex items-center gap-1.5 rounded-lg border border-brand-red px-3 py-2 text-sm font-medium text-brand-red"><RiMapPin2Line className="h-4 w-4" /> Site visit</a>
          <button type="button" onClick={() => askCopilot(`Lead ${lead.name} (id ${lead._id}, ${lead.phone}) — history padh ke batao abhi kya bolna hai: call talking points aur ek WhatsApp message`)} className="flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-sm font-medium text-white"><RiSparkling2Line className="h-4 w-4" /> What to say?</button>
          <button type="button" onClick={() => navigator.clipboard.writeText(summary).then(() => toast("Lead summary copied"))} className="flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-2 text-sm"><RiFileCopyLine className="h-4 w-4" /> Copy</button>
          <a href={`https://wa.me/?text=${encodeURIComponent(summary)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-2 text-sm"><RiShareLine className="h-4 w-4" /> Share</a>
          <button type="button" onClick={() => saveLabels(lead.labels ?? [], !lead.important)} className="ml-auto" aria-label="Important">
            {lead.important ? <RiStarFill className="h-6 w-6 text-amber-500" /> : <RiStarLine className="h-6 w-6 text-muted hover:text-amber-500" />}
          </button>
        </div>

        <div className="border-b border-black/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Call outcome {disp && <span className={`ml-1 rounded-full px-2 py-0.5 normal-case tracking-normal ${disp.color}`}>now: {disp.label}</span>}</span>
            <input type="datetime-local" value={future} onChange={(e) => setFuture(e.target.value)} className="rounded-lg border border-black/10 px-2 py-1 text-xs" aria-label="Date for In future" />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {DISPOSITIONS.map((d) => (
              <button key={d.value} type="button" title={d.hint} onClick={() => disposition(d.value)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition hover:ring-2 hover:ring-black/10 ${d.color} ${lead.disposition === d.value ? "ring-2 ring-foreground/30" : ""}`}>{d.label}</button>
            ))}
          </div>
        </div>

        <div className="max-h-[28rem] space-y-3 overflow-y-auto p-4">
          {items.length === 0 && <p className="text-center text-sm text-muted">No history yet — log the first call or add a note.</p>}
          {items.map((it) => {
            const Icon = ICON[it.kind === "activity" ? it.type ?? "note" : it.kind] ?? RiStickyNoteLine;
            const isReminder = it.kind === "reminder";
            return (
              <div key={`${it.kind}-${it.id}`} className="flex gap-3">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${isReminder ? (it.done ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-800") : it.kind === "note" ? "bg-yellow-100 text-yellow-800" : "bg-surface text-foreground"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className={`min-w-0 flex-1 rounded-2xl rounded-tl-md px-3 py-2 ${it.kind === "note" ? "bg-yellow-50" : "bg-surface"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-medium capitalize text-foreground/80">{isReminder ? `Reminder${it.done ? " · done" : ""}` : it.kind === "note" ? "Note" : (it.type ?? "").replace("_", " ")}</span>
                    <span>{new Date(it.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}{it.by ? ` · ${it.by}` : ""}</span>
                  </div>
                  {it.text && <p className="mt-0.5 whitespace-pre-wrap text-sm text-foreground">{it.text}</p>}
                  {it.notes && <p className="mt-0.5 whitespace-pre-wrap text-xs text-muted">{it.notes}</p>}
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={post} className="border-t border-black/5 p-3">
          <div className="mb-2 flex gap-1">
            {(["note", "call", "whatsapp", "reminder"] as Mode[]).map((m) => {
              const Icon = ICON[m];
              return (
                <button key={m} type="button" onClick={() => setMode(m)} className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${mode === m ? "bg-foreground text-white" : "bg-surface text-foreground/80"}`}>
                  <Icon className="h-3.5 w-3.5" /> {m === "call" ? "Call log" : m === "whatsapp" ? "WhatsApp log" : m}
                </button>
              );
            })}
          </div>
          <div className="flex items-end gap-2">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder={mode === "reminder" ? "What to do (optional)" : mode === "note" ? "Add a note…" : "What happened on the call / chat?"} className="min-w-0 flex-1 resize-none rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red" />
            <div className="flex flex-col gap-1.5">
              {(mode === "reminder" || mode === "call" || mode === "whatsapp") && <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} title={mode === "reminder" ? "Remind at" : "Next follow-up (optional)"} className="rounded-lg border border-black/10 px-2 py-1.5 text-xs" />}
              <button type="submit" disabled={busy} className="rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white disabled:opacity-60">Save</button>
            </div>
          </div>
        </form>
      </section>

      <div className="space-y-4">
        <section className="rounded-2xl border border-black/5 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Labels</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(lead.labels ?? []).map((l) => (
              <button key={l} type="button" onClick={() => saveLabels((lead.labels ?? []).filter((x) => x !== l))} className="rounded-full bg-brand-red/10 px-2.5 py-1 text-xs text-brand-red hover:line-through">{l} ×</button>
            ))}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const v = labelInput.trim();
                if (v) saveLabels([...new Set([...(lead.labels ?? []), v])]);
                setLabelInput("");
              }}
            >
              <input value={labelInput} onChange={(e) => setLabelInput(e.target.value)} placeholder="+ label" className="w-28 rounded-full border border-dashed border-black/20 px-2.5 py-1 text-xs outline-none focus:border-brand-red" />
            </form>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {["VIP", "Subsidy", "Bank loan", "Commercial", "Referral", "Hot", "Call tomorrow"].filter((x) => !lead.labels?.includes(x)).map((x) => (
              <button key={x} type="button" onClick={() => saveLabels([...(lead.labels ?? []), x])} className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-muted hover:text-brand-red">+ {x}</button>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-black/5 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Location</p>
          <p className="mt-1 text-sm text-foreground">{[lead.address, lead.city, lead.state].filter(Boolean).join(", ") || "No address yet"}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-lg bg-surface px-3 py-1.5 text-xs font-medium"><RiMapPin2Line className="h-3.5 w-3.5" /> Open in Maps</a>}
            <button type="button" onClick={captureLocation} className="rounded-lg border border-black/10 px-3 py-1.5 text-xs">📍 Save my current location (on site)</button>
          </div>
        </section>

        <section className="rounded-2xl border border-black/5 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Paperwork</p>
            <span className="text-xs tabular-nums text-muted">{paperDone}/{Object.keys(PAPERWORK_LABELS).length}</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-surface"><div className="h-1.5 rounded-full bg-green-500" style={{ width: `${(paperDone / Object.keys(PAPERWORK_LABELS).length) * 100}%` }} /></div>
          <ul className="mt-3 space-y-1">
            {Object.entries(PAPERWORK_LABELS).map(([k, label]) => {
              const done = lead.paperwork?.find((p) => p.key === k)?.done ?? false;
              return (
                <li key={k}>
                  <button type="button" onClick={() => paper(k, !done)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-sm hover:bg-surface">
                    {done ? <RiCheckboxCircleFill className="h-4 w-4 text-green-600" /> : <RiCheckboxBlankCircleLine className="h-4 w-4 text-muted" />}
                    <span className={done ? "text-muted line-through" : "text-foreground"}>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
