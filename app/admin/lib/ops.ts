// Shared data + rules for the Command Center, Reports and AI alerts.
import type { Reminder } from "../crm/lib/types";

export type Summary = {
  range: { from: string; to: string };
  leads: { new: number; hot: number; qualified: number; lost: number };
  activity: { calls: number; whatsapp: number; visits: number; surveys: number; reminders_done: number };
  quotes: { count: number; value: number; accepted: number };
  won: { count: number; value: number };
  invoiced: { count: number; value: number; gst_output: number };
  collections: number;
  expenses: { total: number; gst_input: number; project: number; overhead: number };
  payables: { total: number; overdue: number };
  pipeline: { open: number; value: number; stale: number; no_followup: number; byStage: { stage: string; count: number; value: number }[] };
  funnel: { stage: string; count: number }[];
  bySource: { source: string; leads: number; won: number; value: number }[];
};

export type Period = "today" | "week" | "month";
export const PERIOD_LABEL: Record<Period, string> = { today: "Today", week: "This week", month: "This month" };

/** [from, to] for the period and the same-length previous period. */
export function periodRange(p: Period, now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (p === "week") start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // Monday
  if (p === "month") start.setDate(1);
  const len = now.getTime() - start.getTime();
  const prevFrom = new Date(p === "month" ? new Date(start.getFullYear(), start.getMonth() - 1, 1) : start.getTime() - (p === "week" ? 7 : 1) * 864e5);
  const prevTo = new Date(prevFrom.getTime() + len);
  return { from: start, to: now, prevFrom, prevTo };
}

/** Plain fetch (no login redirect) so pages degrade gracefully when the CRM session is missing. */
export async function getJson<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`/api${path}`, { credentials: "same-origin", cache: "no-store" });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

export const fetchSummary = (from: Date, to: Date) => getJson<Summary>(`/reports/summary?from=${from.toISOString()}&to=${to.toISOString()}`);

export const inr = (n: number) => `₹${Math.round(n || 0).toLocaleString("en-IN")}`;
export const delta = (now: number, prev: number) => (prev ? Math.round(((now - prev) / prev) * 100) : null);

export type Alert = { level: "red" | "amber" | "green"; title: string; detail: string; href?: string; ask?: string };

/** Rule-based alerts (ported from the Solar OS prototype's briefing rules). */
export function buildAlerts(s: Summary | null, prev: Summary | null, overdue: Reminder[]): Alert[] {
  const out: Alert[] = [];
  if (overdue.length) out.push({ level: "red", title: `${overdue.length} overdue follow-up${overdue.length > 1 ? "s" : ""}`, detail: overdue.slice(0, 3).map((r) => r.lead?.name ?? r.title).join(", "), href: "/admin/today", ask: "Overdue follow-ups ke liye call list aur talking points do" });
  if (!s) return out;
  if (s.pipeline.stale) out.push({ level: "amber", title: `${s.pipeline.stale} leads idle for 7+ days`, detail: "No update in a week — re-engage before they go cold.", href: "/admin/crm/leads", ask: "7 din se idle leads ke liye re-engagement messages draft karo" });
  if (s.pipeline.no_followup) out.push({ level: "amber", title: `${s.pipeline.no_followup} open leads without a follow-up date`, detail: "Every open lead should have a next step.", href: "/admin/crm/leads" });
  if (s.payables.overdue) out.push({ level: "red", title: `${s.payables.overdue} vendor payable(s) overdue`, detail: `Total payable ${inr(s.payables.total)}`, href: "/admin/accounts" });
  const qualRate = s.leads.new ? s.leads.qualified / s.leads.new : 0;
  const prevQual = prev?.leads.new ? prev.leads.qualified / prev.leads.new : 0;
  if (prev && s.leads.new >= 5 && prevQual && qualRate < prevQual * 0.7) out.push({ level: "amber", title: "Qualification rate dropped", detail: `${Math.round(qualRate * 100)}% vs ${Math.round(prevQual * 100)}% last period`, ask: "Qualification rate kyun gira? lead sources aur funnel analyse karo" });
  const fu = s.pipeline.byStage.find((x) => x.stage === "followup")?.count ?? 0;
  if (fu >= 5) out.push({ level: "amber", title: `${fu} deals stuck in Follow-up`, detail: "Push for a decision: offer a site visit or a limited-time price.", href: "/admin/crm/pipeline", ask: "Follow-up stage ke deals close karne ka plan do" });
  const best = [...s.bySource].filter((x) => x.leads >= 3).sort((a, b) => b.won / b.leads - a.won / a.leads)[0];
  if (best && best.won) out.push({ level: "green", title: `Best source: ${sourceLabel(best.source)}`, detail: `${best.won}/${best.leads} won — put more budget here.` });
  if (s.collections && prev && s.collections > prev.collections) out.push({ level: "green", title: "Collections up", detail: `${inr(s.collections)} vs ${inr(prev.collections)} last period` });
  return out;
}

const SRC: Record<string, string> = {
  indiamart: "IndiaMART", justdial: "JustDial", google_business: "Google Business", ads: "Ads", website: "Website", whatsapp: "WhatsApp", calculator: "Calculator",
  call: "Inbound call", referral: "Referral", "walk-in": "Walk-in", franchise: "Franchise", prospect_finder: "Prospect finder", unknown: "Unknown", other: "Other",
};
export const sourceLabel = (s: string) => SRC[s] ?? s;
const STAGE: Record<string, string> = { new: "Lead", contacted: "Contacted", qualified: "Qualified", survey_scheduled: "Site survey", survey_done: "Survey done", quoted: "Quotation", followup: "Follow-up", negotiation: "Negotiation", won: "Won", lost: "Lost" };
export const stageLabel = (s: string) => STAGE[s] ?? s;

/** WhatsApp-ready report text (no supplier names or costs). */
export function reportText(p: Period, s: Summary, prev: Summary | null) {
  const d = (n: number, q?: number) => (q === undefined ? "" : (() => { const x = delta(n, q); return x === null ? "" : ` (${x >= 0 ? "▲" : "▼"}${Math.abs(x)}%)`; })());
  return [
    `*Astral — ${PERIOD_LABEL[p]} report* (${new Date(s.range.from).toLocaleDateString("en-IN")} – ${new Date(s.range.to).toLocaleDateString("en-IN")})`,
    "",
    `Leads: ${s.leads.new}${d(s.leads.new, prev?.leads.new)} · Hot ${s.leads.hot} · Qualified ${s.leads.qualified}`,
    `Calls ${s.activity.calls} · WhatsApp ${s.activity.whatsapp} · Visits ${s.activity.visits}`,
    `Quotations: ${s.quotes.count} (${inr(s.quotes.value)})`,
    `Won: ${s.won.count}${d(s.won.count, prev?.won.count)} · ${inr(s.won.value)}`,
    `Collections: ${inr(s.collections)}${d(s.collections, prev?.collections)}`,
    `Expenses: ${inr(s.expenses.total)} · Payables ${inr(s.payables.total)}`,
    `Open pipeline: ${s.pipeline.open} leads · ${inr(s.pipeline.value)}`,
    s.bySource.length ? `Top source: ${sourceLabel([...s.bySource].sort((a, b) => b.leads - a.leads)[0].source)}` : "",
  ].filter(Boolean).join("\n");
}
