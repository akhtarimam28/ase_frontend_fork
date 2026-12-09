"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  RiAddLine, RiArrowUpLine, RiCheckLine, RiCloseLine, RiDeleteBinLine, RiFileCopyLine, RiLoader4Line, RiPhoneLine, RiSparkling2Line, RiWhatsappLine,
} from "@remixicon/react";
import { pricingSnapshot } from "../pricing/load";
import { remember, toast } from "../components/ui";
import Markdown from "./Markdown";

type Step = { tool: string; label: string; ok: boolean };
type Action = { id: string; tool: string; args: Record<string, unknown>; title: string; preview: string[]; state?: "pending" | "running" | "done" | "cancelled" | "error"; result?: string; href?: string };
type Plan = { goal: string; steps: string[] };
type Msg = { role: "user" | "assistant"; content: string; steps?: Step[]; actions?: Action[]; sources?: { title?: string; url?: string }[]; error?: boolean; plan?: Plan | null; hidden?: boolean; usage?: { tokens: number; model: string } };
type Convo = { id: string; title: string; at: number; messages: Msg[] };

const KEY = "astral-admin-copilot-v1";
export const COPILOT_ASK = "admin-copilot-ask";

export const QUICK = [
  "Aaj kisko call karun? Talking points bhi do",
  "5 kW hybrid + LV 5 kW battery — mera cost aur client price kitna?",
  "Market mein 5 kW on-grid system ka rate kya chal raha hai? (min, max, avg)",
  "Is hafte ki must-know solar news (India / Jharkhand)",
  "Client 5 kW hybrid ke liye ₹2,10,000 incl GST bol raha hai — deal karun?",
  "Pending invoices aur overdue payments dikhao",
];

/** Phone numbers in a reply become WhatsApp / Call buttons (the owner sends; the agent never does). */
function phonesIn(text: string) {
  const set = new Set<string>();
  for (const m of text.matchAll(/(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g)) set.add(m[0].replace(/\D/g, "").slice(-10));
  return [...set].slice(0, 6);
}
/** A drafted client message in a fenced block or after "Message:" goes into the WhatsApp link. */
function draftIn(text: string) {
  const fence = text.match(/```(?:text)?\n([\s\S]*?)```/);
  return fence?.[1]?.trim();
}

function PlanCard({ plan, done, live }: { plan: Plan; done: number; live?: boolean }) {
  return (
    <div className="mb-2 rounded-2xl border border-black/5 bg-white px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Plan{plan.goal ? ` · ${plan.goal}` : ""}</span>
        <span className="text-xs tabular-nums text-muted">{Math.min(done, plan.steps.length)}/{plan.steps.length}</span>
      </div>
      <ol className="mt-2 space-y-1.5 text-sm">
        {plan.steps.map((st, i) => {
          const state = i < done ? "done" : i === done && live ? "now" : "todo";
          return (
            <li key={i} className="flex items-start gap-2">
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${state === "done" ? "bg-green-500 text-white" : state === "now" ? "bg-brand-red text-white" : "bg-surface text-muted"}`}>
                {state === "done" ? "✓" : i + 1}
              </span>
              <span className={state === "done" ? "text-muted line-through decoration-black/20" : "text-foreground"}>{st}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Assistant({ compact = false }: { compact?: boolean }) {
  const [convos, setConvos] = useState<Convo[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [live, setLive] = useState<{ steps: (Step & { running?: boolean })[]; plan: Plan | null }>({ steps: [], plan: null });
  const endRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  const convosRef = useRef(convos);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate saved chats from this browser
    setConvos(remember.get<Convo[]>(KEY, []));
  }, []);
  useEffect(() => {
    convosRef.current = convos;
    if (convos.length) remember.set(KEY, convos.slice(0, 30));
  }, [convos]);

  const active = convos.find((c) => c.id === activeId);
  const messages = active?.messages ?? [];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, busy]);

  function update(id: string, fn: (m: Msg[]) => Msg[]) {
    setConvos((cs) => cs.map((c) => (c.id === id ? { ...c, messages: fn(c.messages), at: Date.now() } : c)));
  }

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    let id = activeId;
    // Read the latest saved state (not this render's), so action results set during awaits are kept.
    const current = convosRef.current.find((c) => c.id === activeId);
    let prior: Msg[] = current?.messages ?? [];
    if (!current) {
      id = `c_${Date.now().toString(36)}`;
      prior = [];
      setConvos((cs) => [{ id, title: q.slice(0, 60), at: Date.now(), messages: [] }, ...cs]);
      setActiveId(id);
    }
    const next: Msg[] = [...prior, { role: "user", content: q, hidden: q.startsWith("[APPROVED RESULTS]") }];
    update(id, () => next);
    setBusy(true);
    setLive({ steps: [], plan: null });
    try {
      const res = await fetch("/api/admin-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ messages: next.filter((m) => !m.error).map((m) => ({ role: m.role, content: m.content })), pricing: pricingSnapshot() }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 || res.status === 403) {
          setAuthError(data.error ?? "Please log in");
          update(id, (m) => [...m, { role: "assistant", content: data.error ?? "Please log in to the CRM first.", error: true }]);
          return;
        }
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }
      setAuthError("");
      // Read the server-sent event stream: step / plan / final / error.
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      let finished = false;
      while (!finished) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let cut;
        while ((cut = buf.indexOf("\n\n")) >= 0) {
          const chunk = buf.slice(0, cut);
          buf = buf.slice(cut + 2);
          const ev = chunk.match(/^event: (.+)$/m)?.[1];
          const raw = chunk.match(/^data: (.+)$/m)?.[1];
          if (!ev || !raw) continue;
          const data = JSON.parse(raw);
          if (ev === "step")
            setLive((l) => {
              const steps = [...l.steps];
              const i = steps.findIndex((x) => x.tool === data.tool && x.running);
              if (data.running) steps.push(data);
              else if (i >= 0) steps[i] = data;
              else steps.push(data);
              return { ...l, steps };
            });
          if (ev === "plan") setLive((l) => ({ ...l, plan: data }));
          if (ev === "error") throw new Error(data.error);
          if (ev === "final") {
            finished = true;
            update(id, (m) => [...m, { role: "assistant", content: data.reply || "_(no answer)_", steps: data.steps, plan: data.plan, actions: (data.actions ?? []).map((a: Action) => ({ ...a, state: "pending" })), sources: data.sources, usage: data.usage }]);
          }
        }
      }
      if (!finished) throw new Error("Connection closed before the answer finished");
    } catch (e) {
      update(id, (m) => [...m, { role: "assistant", content: e instanceof Error ? e.message : "Something went wrong", error: true }]);
    } finally {
      setBusy(false);
      setLive({ steps: [], plan: null });
      setTimeout(() => boxRef.current?.focus(), 50);
    }
  }

  // Ask from elsewhere (Ctrl+K "Ask AI", drawer launcher).
  useEffect(() => {
    const on = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      if (q) {
        setActiveId("");
        setTimeout(() => sendRef.current(q), 0);
      }
    };
    window.addEventListener(COPILOT_ASK, on);
    return () => window.removeEventListener(COPILOT_ASK, on);
  }, []);
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });

  async function runAction(msgIndex: number, action: Action, confirm: boolean) {
    const setState = (patch: Partial<Action>) =>
      update(activeId, (ms) => ms.map((m, i) => (i === msgIndex ? { ...m, actions: m.actions?.map((a) => (a.id === action.id ? { ...a, ...patch } : a)) } : m)));
    if (!confirm) return setState({ state: "cancelled" });
    setState({ state: "running" });
    return runOne(action, setState);
  }

  async function runOne(action: Action, setState: (p: Partial<Action>) => void): Promise<{ ok: boolean; message?: string; href?: string }> {
    try {
      const res = await fetch("/api/admin-agent/execute", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ tool: action.tool, args: action.args }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Action failed");
      setState({ state: "done", result: data.message, href: data.href });
      toast(data.message ?? "Done");
      return { ok: true, message: data.message, href: data.href };
    } catch (e) {
      setState({ state: "error", result: e instanceof Error ? e.message : "Failed" });
      toast(e instanceof Error ? e.message : "Action failed", "error");
      return { ok: false, message: e instanceof Error ? e.message : "Failed" };
    }
  }

  /** Approve every pending action in order, then hand the results back so the agent finishes the plan. */
  async function approveAll(msgIndex: number, actions: Action[]) {
    const results: string[] = [];
    for (const a of actions) {
      const setState = (patch: Partial<Action>) =>
        update(activeId, (ms) => ms.map((m, i) => (i === msgIndex ? { ...m, actions: m.actions?.map((x) => (x.id === a.id ? { ...x, ...patch } : x)) } : m)));
      setState({ state: "running" });
      const r = await runOne(a, setState);
      results.push(`- ${a.title}: ${r.ok ? "DONE" : "FAILED"} — ${r.message ?? ""}${r.href ? ` (${r.href})` : ""}`);
    }
    send(`[APPROVED RESULTS]\n${results.join("\n")}\nContinue the remaining steps of the plan and finish with a short summary.`);
  }

  const sorted = [...convos].sort((a, b) => b.at - a.at);

  return (
    <div className={`flex min-h-0 ${compact ? "h-full" : "h-[calc(100svh-4.6rem)]"}`}>
      {!compact && (
        <aside className="hidden w-72 shrink-0 flex-col border-r border-black/5 bg-white lg:flex">
          <div className="p-4">
            <button type="button" onClick={() => setActiveId("")} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-red-dark">
              <RiAddLine className="h-4 w-4" /> New chat
            </button>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
            {sorted.length === 0 && <p className="px-3 text-xs text-muted">Your chats are saved in this browser.</p>}
            {sorted.map((c) => (
              <div key={c.id} className={`group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm ${c.id === activeId ? "bg-brand-red/10 text-brand-red" : "text-foreground/80 hover:bg-surface"}`}>
                <button type="button" onClick={() => setActiveId(c.id)} className="min-w-0 flex-1 truncate text-left">{c.title}</button>
                <button type="button" aria-label="Delete chat" onClick={() => { setConvos((cs) => cs.filter((x) => x.id !== c.id)); if (activeId === c.id) setActiveId(""); if (convos.length === 1) remember.set(KEY, []); }} className="opacity-0 transition group-hover:opacity-100">
                  <RiDeleteBinLine className="h-4 w-4 text-muted hover:text-red-600" />
                </button>
              </div>
            ))}
          </div>
        </aside>
      )}

      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className={`mx-auto w-full ${compact ? "px-4" : "max-w-3xl px-4 sm:px-6"} py-6`}>
            {messages.length === 0 ? (
              <div className="hero-rise pt-6 text-center sm:pt-12">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red text-white shadow-[0_12px_30px_rgba(233,74,39,0.35)]">
                  <RiSparkling2Line className="h-7 w-7" />
                </span>
                <h1 className="mt-5 font-display text-3xl font-medium text-foreground">Astral Copilot</h1>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                  Leads, follow-ups, quotations, invoices, your price list, deal maths, market rates and solar news — just ask. Anything that changes data waits for your Confirm.
                </p>
                <div className={`mt-8 grid gap-2 text-left ${compact ? "" : "sm:grid-cols-2"}`}>
                  {QUICK.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} className="rounded-2xl border border-black/5 bg-white px-4 py-3 text-sm text-foreground transition hover:border-brand-red hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((m, mi) =>
                  m.hidden ? (
                    <div key={mi} className="flex justify-center"><span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">✓ Approved actions done — continuing the plan…</span></div>
                  ) : m.role === "user" ? (
                    <div key={mi} className="flex justify-end">
                      <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-foreground px-4 py-3 text-sm text-white">{m.content}</div>
                    </div>
                  ) : (
                    <div key={mi} className="flex gap-3">
                      <span className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${m.error ? "bg-red-100 text-red-600" : "bg-brand-red text-white"}`}>
                        <RiSparkling2Line className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        {m.steps && m.steps.length > 0 && (
                          <div className="mb-2 flex flex-wrap gap-1.5">
                            {m.steps.map((s, si) => (
                              <span key={si} className={`rounded-full px-2.5 py-1 text-xs ${s.ok ? "bg-surface text-muted" : "bg-red-50 text-red-700"}`}>
                                {s.ok ? "✓" : "!"} {s.label}
                              </span>
                            ))}
                          </div>
                        )}
                        {m.plan && <PlanCard plan={m.plan} done={m.plan.steps.length - (m.actions?.filter((a) => a.state === "pending").length ? 1 : 0)} />}
                        <div className={`rounded-2xl rounded-tl-md border px-4 py-3 ${m.error ? "border-red-200 bg-red-50" : "border-black/5 bg-white"}`}>
                          <Markdown text={m.content} />
                          {m.sources && m.sources.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-black/5 pt-3">
                              {m.sources.filter((s) => s.url).slice(0, 6).map((s, si) => {
                                let host = s.url!;
                                try { host = new URL(s.url!).hostname.replace(/^www\./, ""); } catch {}
                                return (
                                  <a key={si} href={s.url} target="_blank" rel="noopener noreferrer" title={s.title} className="rounded-full border border-black/10 px-2.5 py-1 text-xs text-muted hover:border-brand-red hover:text-brand-red">
                                    {si + 1}. {host}
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </div>
                        {!m.error && (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {m.usage && <span className="text-[11px] text-muted/80" title="AI usage for this answer">{m.usage.model === "none" ? "⚡ instant · 0 tokens" : `${m.usage.tokens.toLocaleString("en-IN")} tokens · ${m.usage.model.replace("openai/", "")}`}</span>}
                            <button type="button" onClick={() => navigator.clipboard.writeText(draftIn(m.content) ?? m.content).then(() => toast("Copied"), () => toast("Copy blocked", "error"))} className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-muted hover:bg-surface hover:text-foreground">
                              <RiFileCopyLine className="h-3.5 w-3.5" /> Copy{draftIn(m.content) ? " message" : ""}
                            </button>
                            {phonesIn(m.content).map((p) => (
                              <span key={p} className="flex items-center gap-1">
                                <a href={`https://wa.me/91${p}${draftIn(m.content) ? `?text=${encodeURIComponent(draftIn(m.content)!)}` : ""}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700 hover:bg-green-100">
                                  <RiWhatsappLine className="h-3.5 w-3.5" /> {p}
                                </a>
                                <a href={`tel:+91${p}`} className="flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-foreground hover:bg-black/5" aria-label={`Call ${p}`}>
                                  <RiPhoneLine className="h-3.5 w-3.5" />
                                </a>
                              </span>
                            ))}
                          </div>
                        )}
                        {(m.actions?.filter((a) => a.state === "pending").length ?? 0) > 1 && (
                          <button type="button" onClick={() => approveAll(mi, m.actions!.filter((a) => a.state === "pending"))} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-medium text-white hover:bg-black">
                            <RiCheckLine className="h-4 w-4" /> Approve all {m.actions!.filter((a) => a.state === "pending").length} actions & continue
                          </button>
                        )}
                        {m.actions?.map((a) => (
                          <div key={a.id} className={`mt-3 rounded-2xl border p-4 ${a.state === "done" ? "border-green-200 bg-green-50" : a.state === "error" ? "border-red-200 bg-red-50" : a.state === "cancelled" ? "border-black/5 bg-surface opacity-70" : "border-brand-red/30 bg-surface-warm"}`}>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Action · needs your OK</span>
                              {a.state === "done" && <span className="text-xs font-medium text-green-700">✓ Done</span>}
                              {a.state === "cancelled" && <span className="text-xs text-muted">Cancelled</span>}
                            </div>
                            <p className="mt-1 font-display text-lg font-medium capitalize text-foreground">{a.title.replace(/_/g, " ")}</p>
                            <ul className="mt-1 space-y-0.5 text-sm text-foreground/80">{a.preview.map((p, pi) => <li key={pi}>{p}</li>)}</ul>
                            {a.result && <p className={`mt-2 text-sm ${a.state === "error" ? "text-red-700" : "text-green-800"}`}>{a.result} {a.href && <Link href={a.href} className="font-medium underline">Open →</Link>}</p>}
                            {(a.state === "pending" || a.state === "running") && (
                              <div className="mt-3 flex gap-2">
                                <button type="button" disabled={a.state === "running"} onClick={() => runAction(mi, a, true)} className="flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red-dark disabled:opacity-60">
                                  {a.state === "running" ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiCheckLine className="h-4 w-4" />} Confirm
                                </button>
                                <button type="button" disabled={a.state === "running"} onClick={() => runAction(mi, a, false)} className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-4 py-2 text-sm text-foreground hover:border-brand-red">
                                  <RiCloseLine className="h-4 w-4" /> Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ),
                )}
                {busy && (
                  <div className="flex gap-3">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-brand-red text-white"><RiSparkling2Line className="h-4 w-4" /></span>
                    <div className="min-w-0 flex-1 space-y-2">
                      {live.plan && <PlanCard plan={live.plan} done={Math.max(0, live.steps.filter((x) => !x.running && x.tool !== "make_plan").length - 1)} live />}
                      <div className="rounded-2xl rounded-tl-md border border-black/5 bg-white px-4 py-3 text-sm text-muted">
                        <div className="flex items-center gap-2"><RiLoader4Line className="h-4 w-4 animate-spin text-brand-red" /> {live.steps.length ? "Kaam chal raha hai…" : "Soch raha hoon…"}</div>
                        {live.steps.length > 0 && (
                          <ul className="mt-2 space-y-1 text-xs">
                            {live.steps.map((st, si) => (
                              <li key={si} className="flex items-center gap-2">
                                {st.running ? <RiLoader4Line className="h-3.5 w-3.5 animate-spin text-brand-red" /> : st.ok ? <RiCheckLine className="h-3.5 w-3.5 text-green-600" /> : <RiCloseLine className="h-3.5 w-3.5 text-red-600" />}
                                {st.label}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <div className="border-t border-black/5 bg-white/90 backdrop-blur-md">
          <div className={`mx-auto w-full ${compact ? "px-3" : "max-w-3xl px-4 sm:px-6"} py-3`}>
            {authError && (
              <p className="mb-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
                {authError} <Link href="/admin/crm/login" className="font-medium underline">Log in →</Link>
              </p>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 rounded-2xl border border-black/10 bg-white p-2 focus-within:border-brand-red focus-within:ring-2 focus-within:ring-brand-red/15"
            >
              <textarea
                ref={boxRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder="Poochiye — quote banao, kisko call karun, market rate, deal karun?…"
                className="max-h-40 min-h-[2.5rem] flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white transition hover:bg-brand-red-dark disabled:opacity-40">
                <RiArrowUpLine className="h-5 w-5" />
              </button>
            </form>
            <p className="mt-1.5 px-1 text-[11px] text-muted">AI can make mistakes — check numbers before sending to a client. Changes always need your Confirm.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
