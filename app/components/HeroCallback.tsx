"use client";

import { useState } from "react";
import { useForm } from "@formspree/react";
import { submitLead } from "../lib/submitLead";

// Slim glass call-back bar for the hero: phone number only.
export default function HeroCallback() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [, sendBackup] = useForm("mkoddvwb");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const phone = String(new FormData(e.currentTarget).get("phone") ?? "").trim();
    setState("sending");
    setError(null);
    try {
      // CRM first; Formspree email is the backup so a lead is never lost.
      const lead = { name: "Website visitor", phone, message: "Hero call-back request" };
      const [crm, mail] = await Promise.allSettled([submitLead(lead), sendBackup({ _subject: `Hero call-back – ${phone}`, ...lead })]);
      if (crm.status === "rejected" && mail.status === "rejected") throw crm.reason;
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="mt-8 max-w-md rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-sm text-white backdrop-blur-md">
        ✓ Thank you! Our solar expert will call you within 30 minutes.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-md">
      <p className="text-xs text-white/65">Free site survey — get a call back in 30 minutes</p>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 pl-5 backdrop-blur-md">
        <span className="text-sm text-white/60">+91</span>
        <input
          required
          name="phone"
          type="tel"
          inputMode="numeric"
          pattern="[0-9]{10}"
          title="10-digit mobile number"
          placeholder="Your mobile number"
          aria-label="Mobile number"
          className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-full bg-brand-red px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-red-dark disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Call me back"}
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </form>
  );
}
