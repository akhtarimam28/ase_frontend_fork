"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
import { RiChat3Fill, RiCloseLine, RiPhoneFill, RiSendPlane2Fill, RiWhatsappFill } from "@remixicon/react";
import { submitLead } from "../lib/submitLead";
import { CONTACT_INFO } from "../lib/site-structure";

type Msg = { role: "user" | "assistant"; content: string };

const STORE = "astral-chat-v1";
const GREETING: Msg = {
  role: "assistant",
  content: "Namaste! 👋 I'm the Astral Solar assistant. Ask me about solar cost, PM Surya Ghar subsidy, system size or anything solar in Jharkhand.",
};
const QUICK = ["How much subsidy can I get?", "Cost of a 3 kW system?", "Hybrid vs on-grid?", "Book a free site survey"];
const PHONE = /(?:\+?91[\s-]?)?([6-9]\d{9})\b/;

/** Renders the small subset of markdown models emit: **bold** and leading "- " bullets. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.replace(/^\s*[-*]\s+/gm, "• ").split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong> : part,
      )}
    </>
  );
}

function load(): { msgs: Msg[]; leadSent: boolean } {
  try {
    const raw = sessionStorage.getItem(STORE);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { msgs: [GREETING], leadSent: false };
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [leadSent, setLeadSent] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tip, setTip] = useState(false);
  const [, sendBackup] = useForm("mkoddvwb");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("astral-chat-tip") === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const el = document.documentElement;
    if (open) el.dataset.chat = "open";
    else delete el.dataset.chat;
    return () => {
      delete el.dataset.chat;
    };
  }, [open]);
  function dismissTip() {
    setTip(false);
    try {
      sessionStorage.setItem("astral-chat-tip", "1");
    } catch {}
  }
  useEffect(() => {
    const s = load();
    setMsgs(s.msgs);
    setLeadSent(s.leadSent);
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ msgs, leadSent }));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, leadSent, busy]);

  async function captureLead(all: Msg[], phone: string) {
    const userText = all.filter((m) => m.role === "user").map((m) => m.content);
    const nameMatch = userText.join(" ").match(/(?:my name is|i am|i'm|mera naam|main)\s+([A-Za-z][A-Za-z ]{1,30}?)(?=[,.\d]|\s+(?:from|and|hai|my|phone|mobile|number)|$)/i);
    const name = nameMatch?.[1]?.trim() || "Chatbot visitor";
    const transcript = all.map((m) => `${m.role === "user" ? "Visitor" : "Bot"}: ${m.content}`).join("\n").slice(-3500);
    setLeadSent(true);
    await Promise.allSettled([
      submitLead({ name, phone, message: `[Website chatbot]\n${transcript}` }),
      sendBackup({ _subject: `Chatbot lead – ${name} – ${phone}`, name, phone, transcript }),
    ]);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...msgs, { role: "user" as const, content }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    setFailed(false);
    const phone = content.replace(/[\s-]/g, "").match(PHONE)?.[1];
    if (phone && !leadSent) void captureLead(next, phone);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) throw new Error(data.error);
      setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setFailed(true);
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content: phone
            ? "Thank you! Our engineer will call you shortly. You can also reach us directly below."
            : "Sorry, I'm having trouble right now. Please call or WhatsApp us — we reply fast.",
        },
      ]);
    }
    setBusy(false);
  }

  return (
    <>
      <style>{`
        .cb-launch{position:fixed;z-index:45;right:16px;bottom:calc(5.25rem + env(safe-area-inset-bottom))}
        .cb-panel{position:fixed;z-index:50;left:12px;right:12px;bottom:calc(9.25rem + env(safe-area-inset-bottom));max-height:min(36rem,calc(100svh - 12rem))}
        .cb-tip{display:none}
        .fc-tab{transition:transform .3s ease,opacity .3s ease}
        html[data-chat="open"] .fc-tab{opacity:0;pointer-events:none;transform:translate(100%,-50%)}
        @media (min-width:1024px){
          .cb-launch{right:24px;bottom:24px}
          .cb-panel{left:auto;right:24px;bottom:96px;width:24rem;max-height:min(38rem,calc(100svh - 8rem))}
          .cb-tip{display:flex}
        }
      `}</style>

      <div className="cb-launch flex items-center gap-3">
        {!open && tip && (
          <div className="cb-tip items-center gap-2 rounded-2xl rounded-br-md bg-[#0b0b0c] py-2.5 pl-4 pr-2 text-sm text-white">
            <button type="button" onClick={() => setOpen(true)} className="text-left">Ask our solar expert 👋</button>
            <button type="button" onClick={dismissTip} aria-label="Dismiss" className="rounded-full p-1 text-white/60 hover:text-white">
              <RiCloseLine size={14} aria-hidden />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            dismissTip();
          }}
          aria-label={open ? "Close chat" : "Chat with Astral Solar assistant"}
          aria-expanded={open}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white transition hover:bg-brand-red-dark"
        >
          {open ? <RiCloseLine size={24} aria-hidden /> : <RiChat3Fill size={24} aria-hidden />}
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Astral Solar chat"
          className="cb-panel flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white"
        >
          <div className="flex items-center gap-3 bg-[#0b0b0c] px-5 py-4 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red">
              <RiChat3Fill size={18} aria-hidden />
            </span>
            <div className="flex-1">
              <p className="font-display text-base font-medium leading-tight">Astral Solar Assistant</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25d366]" aria-hidden /> Online · replies instantly
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Minimise chat" className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white">
              <RiCloseLine size={20} aria-hidden />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-surface px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "rounded-br-md bg-brand-red text-white" : "rounded-bl-md bg-white text-foreground"
                  }`}
                >
                  <Rich text={m.content} />
                </p>
              </div>
            ))}
            {busy && (
              <div className="flex">
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </span>
              </div>
            )}
            {msgs.length <= 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs text-foreground hover:border-brand-red hover:text-brand-red">
                    {q}
                  </button>
                ))}
              </div>
            )}
            {(failed || leadSent) && (
              <div className="flex gap-2 pt-1">
                <a href={CONTACT_INFO.tel} className="flex items-center gap-1.5 rounded-full bg-brand-red px-3 py-1.5 text-xs font-medium text-white">
                  <RiPhoneFill size={13} aria-hidden /> Call
                </a>
                <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#25d366] px-3 py-1.5 text-xs font-medium text-white">
                  <RiWhatsappFill size={13} aria-hidden /> WhatsApp
                </a>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-black/5 bg-white px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              maxLength={1500}
              aria-label="Message"
              className="flex-1 rounded-full border border-black/10 bg-surface px-4 py-2.5 text-sm text-foreground focus:border-brand-red focus:outline-none"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white disabled:opacity-40">
              <RiSendPlane2Fill size={16} aria-hidden />
            </button>
          </form>
          <p className="bg-white pb-2.5 text-center text-[11px] text-muted">
            AI assistant · made by{" "}
            <a href="https://quadrexlabs.com" target="_blank" rel="noopener" className="font-medium text-foreground hover:text-brand-red">
              quadrexlabs.com
            </a>
          </p>
        </div>
      )}
    </>
  );
}
