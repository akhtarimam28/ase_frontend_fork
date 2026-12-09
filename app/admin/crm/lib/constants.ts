import type { ActivityType, QuoteStatus, Segment, Source, Stage } from "./types";

export const STAGES: { value: Stage; label: string; color: string }[] = [
  { value: "new", label: "Lead", color: "bg-surface text-foreground/80" },
  { value: "contacted", label: "Contacted", color: "bg-sky-100 text-sky-700" },
  { value: "qualified", label: "Qualified", color: "bg-teal-100 text-teal-700" },
  { value: "survey_scheduled", label: "Site Survey", color: "bg-indigo-100 text-indigo-700" },
  { value: "survey_done", label: "Survey Done", color: "bg-violet-100 text-violet-700" },
  { value: "quoted", label: "Quotation", color: "bg-amber-100 text-amber-800" },
  { value: "followup", label: "Follow-up", color: "bg-yellow-100 text-yellow-800" },
  { value: "negotiation", label: "Negotiation", color: "bg-orange-100 text-orange-800" },
  { value: "won", label: "Won", color: "bg-emerald-100 text-emerald-700" },
  { value: "lost", label: "Lost", color: "bg-red-100 text-red-700" },
];

export const stageMeta = (stage: Stage) => STAGES.find((s) => s.value === stage)!;

export const SOURCES: { value: Source; label: string }[] = [
  { value: "indiamart", label: "IndiaMART" },
  { value: "justdial", label: "JustDial" },
  { value: "google_business", label: "Google Business" },
  { value: "ads", label: "Ads (Meta/Google)" },
  { value: "website", label: "Website" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "calculator", label: "Solar Calculator" },
  { value: "call", label: "Inbound Call" },
  { value: "referral", label: "Referral" },
  { value: "walk-in", label: "Walk-in" },
  { value: "franchise", label: "Franchise" },
  { value: "prospect_finder", label: "Prospect Finder" },
  { value: "unknown", label: "Unknown" },
  { value: "other", label: "Other" },
];

export const SEGMENTS: { value: Segment; label: string }[] = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
  { value: "resco", label: "RESCO" },
];

export const ACTIVITY_TYPES: { value: Exclude<ActivityType, "stage_change">; label: string }[] = [
  { value: "call", label: "Call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
  { value: "visit", label: "Visit" },
  { value: "survey", label: "Site Survey" },
  { value: "note", label: "Note" },
];

export const QUOTE_STATUSES: { value: QuoteStatus; label: string; color: string }[] = [
  { value: "draft", label: "Draft", color: "bg-surface text-foreground/80" },
  { value: "sent", label: "Sent", color: "bg-sky-100 text-sky-700" },
  { value: "accepted", label: "Accepted", color: "bg-emerald-100 text-emerald-700" },
  { value: "rejected", label: "Rejected", color: "bg-red-100 text-red-700" },
];

export const inr = (n?: number) =>
  n == null ? "—" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const fmtDate = (d?: string | null, withTime = false) =>
  d
    ? new Date(d).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
      })
    : "—";

// <input type="datetime-local"> wants local time without a zone suffix.
export const toLocalInput = (d?: string | null) => {
  if (!d) return "";
  const date = new Date(d);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export const inputCls =
  "w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20";
export const labelCls = "mb-1 block text-xs font-medium uppercase tracking-[0.12em] text-muted";
export const btnPrimary =
  "rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-red-dark disabled:opacity-50";
export const btnSecondary =
  "rounded-lg border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:border-brand-red disabled:opacity-50";
export const card = "rounded-2xl border border-black/5 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)]";

export const DISPOSITIONS: { value: import("./types").Disposition; label: string; color: string; hint: string }[] = [
  { value: "interested", label: "Interested", color: "bg-emerald-100 text-emerald-700", hint: "Follow-up tomorrow 11 AM" },
  { value: "call_not_picked", label: "Call not picked", color: "bg-amber-100 text-amber-800", hint: "Retry in 3 hours" },
  { value: "busy", label: "Busy — call later", color: "bg-amber-100 text-amber-800", hint: "Retry in 2 hours" },
  { value: "call_tomorrow", label: "Call tomorrow", color: "bg-sky-100 text-sky-700", hint: "Tomorrow 11 AM" },
  { value: "call_again", label: "Call again", color: "bg-sky-100 text-sky-700", hint: "In 2 days" },
  { value: "need_quotation", label: "Need to send quotation", color: "bg-brand-red/10 text-brand-red", hint: "Today 6 PM" },
  { value: "quotation_sent", label: "Quotation sent", color: "bg-violet-100 text-violet-700", hint: "Follow-up in 2 days" },
  { value: "in_future", label: "In future (pick date)", color: "bg-surface text-foreground/80", hint: "You choose the date" },
  { value: "irrelevant", label: "Irrelevant", color: "bg-red-100 text-red-700", hint: "No reminder" },
];
export const dispositionMeta = (d?: string | null) => DISPOSITIONS.find((x) => x.value === d);
export const TIER_META = { hot: "bg-red-100 text-red-700", warm: "bg-amber-100 text-amber-800", cold: "bg-sky-100 text-sky-700" } as const;
export const waLink = (phone: string, text = "") => `https://wa.me/91${phone.replace(/\D/g, "").slice(-10)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const telLink = (phone: string) => `tel:+91${phone.replace(/\D/g, "").slice(-10)}`;
export const smsLink = (phone: string, text = "") => `sms:+91${phone.replace(/\D/g, "").slice(-10)}${text ? `?body=${encodeURIComponent(text)}` : ""}`;
