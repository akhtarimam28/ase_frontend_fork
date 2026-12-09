"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiAlarmLine, RiArrowDownSLine, RiArrowUpSLine, RiCalendarCheckLine, RiFileChartLine, RiFlowChart, RiStickyNoteLine, RiToolsLine, RiUserAddLine, RiUserSearchLine,
} from "@remixicon/react";
import { remember, toast } from "./ui";

type Panel = "lead" | "note" | "reminder" | null;
const KEY = "astral-dock-open";

async function post(path: string, body: unknown) {
  const r = await fetch(`/api${path}`, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(r.status === 401 ? "Log in to the CRM first" : d.error ?? "Failed");
  return d;
}

/** Bottom dock of quick tools on every admin page: 20-second lead capture, note, reminder and shortcuts. */
export default function Dock() {
  const path = usePathname();
  const [open, setOpen] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const [f, setF] = useState({ name: "", phone: "", requirement: "", source: "call", text: "", when: "" });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore per-browser preference
    setOpen(remember.get(KEY, true));
  }, []);
  if (path === "/admin/crm/login" || path.startsWith("/admin/tools/sld")) return null;

  const toggle = () => {
    setOpen((o) => {
      remember.set(KEY, !o);
      return !o;
    });
    setPanel(null);
  };
  const reset = () => setF({ name: "", phone: "", requirement: "", source: "call", text: "", when: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (panel === "lead") {
        const d = await post("/leads", { name: f.name.trim(), phone: f.phone.trim(), requirement: f.requirement || undefined, source: f.source });
        toast(`Lead added — ${d.lead?.leadNo ?? f.name}`);
      } else if (panel === "note") {
        await post("/notes", { body: f.text.trim() });
        toast("Note saved");
      } else if (panel === "reminder") {
        if (!f.when) throw new Error("Pick date & time");
        await post("/reminders", { title: f.text.trim() || "Reminder", dueAt: new Date(f.when).toISOString() });
        toast("Reminder set");
      }
      reset();
      setPanel(null);
    } catch (err) {
      toast((err as Error).message, "error");
    }
  }

  const links = [
    { href: "/admin/today", label: "Today", Icon: RiCalendarCheckLine },
    { href: "/admin/crm/leads", label: "Leads", Icon: RiUserSearchLine },
    { href: "/admin/crm/pipeline", label: "Pipeline", Icon: RiFlowChart },
    { href: "/admin/reports", label: "Reports", Icon: RiFileChartLine },
    { href: "/admin/tools", label: "Toolbox", Icon: RiToolsLine },
  ];
  const actions: { id: Exclude<Panel, null>; label: string; Icon: typeof RiUserAddLine }[] = [
    { id: "lead", label: "Quick lead", Icon: RiUserAddLine },
    { id: "note", label: "Note", Icon: RiStickyNoteLine },
    { id: "reminder", label: "Reminder", Icon: RiAlarmLine },
  ];
  const input = "w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand-red";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[55] hidden justify-center md:flex print:hidden">
      <div className="pointer-events-auto relative">
        {panel && (
          <form onSubmit={submit} className="hero-rise absolute bottom-full left-1/2 mb-3 w-80 -translate-x-1/2 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
            <p className="font-display text-lg font-medium">{actions.find((a) => a.id === panel)?.label}</p>
            <div className="mt-2 space-y-2">
              {panel === "lead" ? (
                <>
                  <input autoFocus required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Name" className={input} />
                  <input required value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="Mobile" inputMode="tel" className={input} />
                  <input value={f.requirement} onChange={(e) => setF({ ...f, requirement: e.target.value })} placeholder="Requirement (e.g. 5 kW hybrid)" className={input} />
                  <select value={f.source} onChange={(e) => setF({ ...f, source: e.target.value })} className={input}>
                    {[["call", "Inbound call"], ["indiamart", "IndiaMART"], ["justdial", "JustDial"], ["google_business", "Google Business"], ["ads", "Ads"], ["website", "Website"], ["whatsapp", "WhatsApp"], ["referral", "Referral"], ["walk-in", "Walk-in"], ["unknown", "Unknown"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </>
              ) : (
                <>
                  <textarea autoFocus value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} rows={3} placeholder={panel === "note" ? "Write a note…" : "What to do"} required={panel === "note"} className={input} />
                  {panel === "reminder" && <input type="datetime-local" value={f.when} onChange={(e) => setF({ ...f, when: e.target.value })} className={input} />}
                </>
              )}
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button type="button" onClick={() => setPanel(null)} className="rounded-lg border border-black/10 px-3 py-1.5 text-sm">Cancel</button>
              <button type="submit" className="rounded-lg bg-brand-red px-4 py-1.5 text-sm font-medium text-white">Save</button>
            </div>
          </form>
        )}
        <div className="flex items-center gap-1 rounded-2xl border border-black/5 bg-white/90 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-md">
          {open && (
            <>
              {actions.map(({ id, label, Icon }) => (
                <button key={id} type="button" title={label} onClick={() => setPanel(panel === id ? null : id)} className={`group flex h-11 w-11 flex-col items-center justify-center rounded-xl transition hover:-translate-y-1 ${panel === id ? "bg-brand-red text-white" : "bg-brand-red/10 text-brand-red"}`}>
                  <Icon className="h-5 w-5" />
                </button>
              ))}
              <span className="mx-1 h-7 w-px bg-black/10" />
              {links.map(({ href, label, Icon }) => (
                <Link key={href} href={href} title={label} className={`flex h-11 w-11 items-center justify-center rounded-xl transition hover:-translate-y-1 ${path.startsWith(href) ? "bg-foreground text-white" : "text-foreground/80 hover:bg-surface"}`}>
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </>
          )}
          <button type="button" onClick={toggle} title={open ? "Hide dock" : "Show quick tools"} className="flex h-11 items-center gap-1 rounded-xl px-2 text-xs text-muted hover:bg-surface">
            {open ? <RiArrowDownSLine className="h-4 w-4" /> : <><RiArrowUpSLine className="h-4 w-4" /> Quick tools</>}
          </button>
        </div>
      </div>
    </div>
  );
}
