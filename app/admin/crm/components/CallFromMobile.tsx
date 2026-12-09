"use client";

import { useState } from "react";
import { RiSmartphoneLine } from "@remixicon/react";
import { api } from "../lib/api";
import { btnPrimary } from "../lib/constants";
import { toast } from "../../components/ui";

/** Sends a tap-to-dial notification for this lead to the user's phone (Astral Admin app). */
export default function CallFromMobile({ leadId, compact = false }: { leadId: string; compact?: boolean }) {
  const [sending, setSending] = useState(false);

  async function send() {
    setSending(true);
    try {
      await api("/devices/call-request", { method: "POST", body: { leadId } });
      toast("📱 Phone par notification bhej diya — tap karke call karein");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSending(false);
    }
  }

  if (compact) {
    return (
      <button onClick={send} disabled={sending} title="Call from mobile" aria-label="Call from mobile" className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red text-white disabled:opacity-50">
        <RiSmartphoneLine className="h-4 w-4" />
      </button>
    );
  }
  return (
    <button onClick={send} disabled={sending} className={btnPrimary}>
      {sending ? "Sending…" : "📱 Call from mobile"}
    </button>
  );
}
