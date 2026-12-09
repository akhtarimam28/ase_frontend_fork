"use client";

import { useEffect, useState } from "react";
import { useForm } from "@formspree/react";
import { formText, submitLead } from "../lib/submitLead";

const KEY = "astral-quick-quote-seen";

// Small lead popup (mirrors the live site). Shows once per visitor after 20s or half-page scroll.
export default function QuickQuote() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [, sendBackup] = useForm("mkoddvwb");

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    const show = () => {
      setOpen(true);
      try {
        localStorage.setItem(KEY, "1");
      } catch {}
      cleanup();
    };
    const onScroll = () => {
      if (window.scrollY > document.body.scrollHeight * 0.45) show();
    };
    const timer = window.setTimeout(show, 20000);
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError(null);
    try {
      const lead = {
        name: formText(form, "name")!,
        phone: formText(form, "phone")!,
        email: formText(form, "email"),
        message: "Quick quote popup",
      };
      // CRM first; Formspree email is the backup so a lead is never lost.
      const [crm, mail] = await Promise.allSettled([submitLead(lead), sendBackup({ _subject: `Quick quote – ${lead.name}`, ...lead })]);
      if (crm.status === "rejected" && mail.status === "rejected") throw crm.reason;
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-quote-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-muted hover:text-foreground"
        >
          ×
        </button>
        {state === "done" ? (
          <div className="py-6 text-center">
            <h2 className="font-display text-2xl font-medium text-foreground">Thank you!</h2>
            <p className="mt-2 text-sm text-muted">Our solar expert will call you shortly.</p>
          </div>
        ) : (
          <>
            <h2 id="quick-quote-title" className="pr-8 font-display text-2xl font-medium text-foreground">
              Get a free solar consultation
            </h2>
            <p className="mt-2 text-sm text-muted">
              Share your details and our solar expert will get back to you with the right recommendation.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <input required name="name" placeholder="Full Name" className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm focus:border-brand-red focus:outline-none" />
              <input required name="phone" type="tel" placeholder="Mobile Number" className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm focus:border-brand-red focus:outline-none" />
              <input name="email" type="email" placeholder="Email (optional)" className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm focus:border-brand-red focus:outline-none" />
              {error && <p className="text-sm text-brand-red">{error}</p>}
              <button
                type="submit"
                disabled={state === "sending"}
                className="w-full rounded-lg bg-brand-red py-3 text-sm font-medium text-white hover:bg-brand-red-dark"
              >
                {state === "sending" ? "Submitting…" : "Get Free Quote →"}
              </button>
              <p className="text-center text-xs text-muted">
                By submitting, you agree to our{" "}
                <a href="/privacy-policy" className="underline">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
