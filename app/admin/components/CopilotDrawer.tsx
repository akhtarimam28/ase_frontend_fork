"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiCloseLine, RiExpandDiagonalLine, RiSparkling2Line } from "@remixicon/react";
import Assistant, { COPILOT_ASK } from "../assistant/Assistant";

export const OPEN_COPILOT = "admin-copilot-open";

/** Floating AI Copilot launcher + side drawer on every admin page (the full page lives at /admin/assistant). */
export default function CopilotDrawer() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string>).detail;
      if (q) setTimeout(() => window.dispatchEvent(new CustomEvent(COPILOT_ASK, { detail: q })), 60);
    };
    window.addEventListener(OPEN_COPILOT, on);
    return () => window.removeEventListener(OPEN_COPILOT, on);
  }, []);
  if (pathname === "/admin/assistant" || pathname === "/admin/crm/login") return null;
  // Site-visit mode has its own bottom bar on phones; open the drawer from its buttons instead.
  const hideLauncher = pathname.startsWith("/admin/site/");
  return (
    <>
      {!open && !hideLauncher && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 rounded-full bg-foreground py-3 pl-3 pr-5 text-sm font-medium text-white shadow-[0_14px_40px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 print:hidden"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red"><RiSparkling2Line className="h-4 w-4" /></span>
          Ask Copilot
        </button>
      )}
      {open && (
        <div className="fixed inset-0 z-[75] print:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="hero-rise absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface shadow-[0_0_60px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between border-b border-black/5 bg-white px-4 py-3">
              <span className="flex items-center gap-2 font-display text-lg font-medium text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-red text-white"><RiSparkling2Line className="h-4 w-4" /></span>
                Astral Copilot
              </span>
              <span className="flex items-center gap-1">
                <Link href="/admin/assistant" onClick={() => setOpen(false)} className="rounded-full p-2 text-muted hover:bg-surface hover:text-foreground" aria-label="Open full page"><RiExpandDiagonalLine className="h-5 w-5" /></Link>
                <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-muted hover:bg-surface hover:text-foreground" aria-label="Close"><RiCloseLine className="h-5 w-5" /></button>
              </span>
            </div>
            <div className="min-h-0 flex-1"><Assistant compact /></div>
          </div>
        </div>
      )}
    </>
  );
}

export const askCopilot = (q?: string) => window.dispatchEvent(new CustomEvent(OPEN_COPILOT, { detail: q }));
