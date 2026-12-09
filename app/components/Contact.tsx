"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
import {
  RiArrowDownSLine,
  RiArrowRightLine,
  RiCheckboxCircleFill,
  RiCheckLine,
  RiWhatsappFill,
} from "@remixicon/react";
import { CONTACT_INFO, MAPS_URL, SERVICES } from "../lib/site-structure";
import { formText, submitLead, type WebsiteLead } from "../lib/submitLead";

const PROPERTY_TYPES = ["Home / Villa", "Apartment / Society", "Shop / Office", "Hospital / Hotel / School", "Factory / Warehouse", "Farm / Irrigation", "Other"];

// Values are representative amounts (₹) sent to the CRM as monthlyBill.
const BILL_RANGES = [
  { label: "Below ₹1,500", value: 1000 },
  { label: "₹1,500 – ₹3,000", value: 2250 },
  { label: "₹3,000 – ₹5,000", value: 4000 },
  { label: "₹5,000 – ₹10,000", value: 7500 },
  { label: "₹10,000 – ₹50,000", value: 30000 },
  { label: "Above ₹50,000", value: 75000 },
];

const FIELD =
  "w-full rounded-xl border border-transparent bg-surface px-4 py-3.5 text-sm text-foreground placeholder:text-slate-400 transition focus:border-brand-red focus:bg-white focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-600">{label}</span>
      {children}
    </label>
  );
}

// Custom dropdown with a rounded option menu. A hidden input carries the value so FormData works as before.
function Select({
  label,
  name,
  placeholder,
  options,
  required,
}: {
  label: string;
  name: string;
  placeholder: string;
  options: { label: string; value: string }[];
  required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <span className="mb-1.5 block text-xs font-medium text-slate-600">{label}</span>
      {/* Visually hidden but focusable so the browser can flag it when required and empty */}
      <input
        tabIndex={-1}
        aria-hidden
        name={name}
        value={value}
        required={required}
        onChange={() => {}}
        onInvalid={() => setOpen(true)}
        className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
      />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`${FIELD} flex items-center justify-between text-left ${open ? "border-brand-red bg-white" : ""}`}
      >
        <span className={`truncate ${current ? "" : "text-slate-400"}`}>{current?.label ?? placeholder}</span>
        <RiArrowDownSLine size={18} className={`shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-64 overflow-auto rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.25)]"
        >
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                role="option"
                aria-selected={o.value === value}
                onClick={() => {
                  setValue(o.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                  o.value === value ? "bg-brand-red/10 font-medium text-brand-red" : "text-foreground hover:bg-surface"
                }`}
              >
                {o.label}
                {o.value === value && <RiCheckLine size={16} aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const SEGMENT_BY_GROUP: Record<string, WebsiteLead["segment"]> = {
  "residential-solar-solutions": "residential",
  "commercial-solar-solutions": "commercial",
  "industrial-solar-solutions": "industrial",
  "epc-services": "industrial",
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [, sendBackup] = useForm("mkoddvwb");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const solution = formText(form, "solution") ?? "";
    const bill = Number(formText(form, "monthlyBill"));
    const property = formText(form, "property");
    const note = formText(form, "message");
    setSending(true);
    setError(null);
    try {
      const lead: WebsiteLead = {
        name: formText(form, "name")!,
        phone: formText(form, "phone")!,
        email: formText(form, "email"),
        city: formText(form, "city"),
        monthlyBill: bill > 0 ? bill : undefined,
        segment: SEGMENT_BY_GROUP[SERVICES.find((x) => x.label === solution)?.slug ?? ""],
        message:
          [solution && `Interested in: ${solution}`, property && `Property: ${property}`, note].filter(Boolean).join("\n") ||
          undefined,
      };
      // CRM first; Formspree email is the backup so a lead is never lost.
      const [crm, mail] = await Promise.allSettled([submitLead(lead), sendBackup({ _subject: `Contact form – ${lead.name}`, ...lead })]);
      if (crm.status === "rejected" && mail.status === "rejected") throw crm.reason;
      setSubmitted(true);
    } catch (err) {
      setError((err as Error).message);
    }
    setSending(false);
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: editorial contact panel */}
          <div className="flex flex-col justify-between gap-12 border-b border-black/[0.06] bg-surface-warm p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
            <div>
              <span className="text-sm font-bold text-brand-red">Get started today</span>
              <h2 className="mt-4 max-w-xs font-display text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl">
                Ready to switch to solar?
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
                Get a free site assessment and no-obligation proposal within 48 hours. Our team serves Ranchi and all of Jharkhand.
              </p>
            </div>

            <div>
              <dl className="text-sm">
                <div className="flex items-baseline gap-6 border-t border-black/[0.08] py-4">
                  <dt className="w-16 shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Call</dt>
                  <dd>
                    <a href={CONTACT_INFO.tel} className="whitespace-nowrap font-display text-2xl font-medium tracking-tight text-foreground transition hover:text-brand-red">
                      {CONTACT_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-t border-black/[0.08] py-4">
                  <dt className="w-16 shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Email</dt>
                  <dd className="min-w-0">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="break-all text-foreground underline decoration-transparent underline-offset-4 transition hover:decoration-brand-red">
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-t border-black/[0.08] py-4">
                  <dt className="w-16 shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Office</dt>
                  <dd>
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="leading-relaxed text-foreground underline decoration-transparent underline-offset-4 transition hover:decoration-brand-red">
                      {CONTACT_INFO.address}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline gap-6 border-y border-black/[0.08] py-4">
                  <dt className="w-16 shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500">Hours</dt>
                  <dd className="text-foreground">{CONTACT_INFO.hours}</dd>
                </div>
              </dl>
              <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                Prefer WhatsApp? <span className="text-[#128C7E] underline-offset-4 group-hover:underline">Message us</span>
                <RiArrowRightLine size={16} className="text-[#128C7E] transition group-hover:translate-x-1" aria-hidden />
              </a>
              <p className="mt-3 text-xs text-slate-500">Free site assessment · Proposal in 48 h · All of Jharkhand</p>
            </div>
          </div>

          {/* Right: form */}
          <div className="p-8 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
                  <RiCheckboxCircleFill size={34} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-foreground">Thank you!</h3>
                <p className="mt-2 text-sm text-slate-600">Our team will get back to you within 24 hours.</p>
                <a
                  href={CONTACT_INFO.whatsappHello}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#128C7E] hover:underline"
                >
                  <RiWhatsappFill size={16} /> Chat on WhatsApp meanwhile
                </a>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-medium text-foreground">Request a free consultation</h3>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  {["Response within 30 minutes", "Free site visit", "No spam"].map((t) => (
                    <span key={t} className="flex items-center gap-1">
                      <RiCheckLine size={14} className="text-brand-red" />
                      {t}
                    </span>
                  ))}
                </p>
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name *">
                      <input required name="name" type="text" placeholder="Your name" className={FIELD} />
                    </Field>
                    <Field label="Phone number *">
                      <input required name="phone" type="tel" placeholder="10-digit mobile" className={FIELD} />
                    </Field>
                    <Field label="Email">
                      <input name="email" type="email" placeholder="you@example.com" className={FIELD} />
                    </Field>
                    <Field label="City *">
                      <input required name="city" type="text" placeholder="e.g. Ranchi" className={FIELD} />
                    </Field>
                    <Select label="Property type *" name="property" placeholder="Select property" required options={PROPERTY_TYPES.map((x) => ({ label: x, value: x }))} />
                    <Select label="Interested in *" name="solution" placeholder="Select solution" required options={SERVICES.map((x) => ({ label: x.label, value: x.label }))} />
                  </div>
                  <Select label="Monthly electricity bill" name="monthlyBill" placeholder="Select range" options={BILL_RANGES.map((b) => ({ label: b.label, value: String(b.value) }))} />
                  <Field label="Message">
                    <textarea name="message" rows={2} placeholder="Anything we should know? (optional)" className={`${FIELD} resize-none`} />
                  </Field>
                  <label className="flex items-start gap-2.5 text-xs text-slate-600">
                    <input required defaultChecked type="checkbox" name="consent" className="mt-0.5 h-4 w-4 rounded accent-[var(--brand-red)]" />
                    <span>
                      I agree to the{" "}
                      <a href="/privacy-policy" className="underline hover:text-foreground">
                        Privacy Policy
                      </a>{" "}
                      and to be contacted about my enquiry.
                    </span>
                  </label>
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-red-dark disabled:cursor-wait disabled:opacity-70"
                  >
                    {sending ? "Submitting…" : "Submit your query"}
                    <RiArrowRightLine size={18} className="transition group-hover:translate-x-1" aria-hidden />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
