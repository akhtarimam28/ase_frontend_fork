"use client";

import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { CONTACT_INFO } from "../lib/site-structure";
import { formText, submitLead } from "../lib/submitLead";

const BILL_RANGES = ["Below ₹1,500", "₹1,500 – ₹3,000", "₹3,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000 – ₹50,000", "Above ₹50,000"];

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-red focus:outline-none";

export const whatsappFor = (service: string) =>
  `${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(`Hello Astral Solar, I am interested in ${service}.`)}`;

// Enquiry popup: posts to Formspree and mirrors the lead into the CRM.
export default function EnquiryModal({
  service,
  services,
  onClose,
  defaultMessage,
}: {
  service: string;
  services: string[];
  onClose: () => void;
  defaultMessage?: string;
}) {
  const [state, sendToFormspree] = useForm("mkoddvwb");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const form = new FormData(e.currentTarget);
    const chosen = formText(form, "service");
    const bill = formText(form, "monthlyBill");
    submitLead({
      name: formText(form, "name")!,
      phone: formText(form, "phone")!,
      email: formText(form, "email"),
      city: formText(form, "city"),
      message: [chosen && `Interested in: ${chosen}`, bill && `Monthly bill: ${bill}`, formText(form, "message")].filter(Boolean).join("\n"),
    }).catch(() => {});
    await sendToFormspree(e);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
          ✕
        </button>

        {state.succeeded ? (
          <div className="py-8 text-center">
            <div className="mb-4 text-4xl">✅</div>
            <h3 className="font-display text-2xl font-medium text-foreground">Thank you!</h3>
            <p className="mt-2 text-sm text-slate-600">We&rsquo;ll call you shortly about {service}.</p>
            <div className="mt-6 flex justify-center gap-3">
              <a href={CONTACT_INFO.tel} className="rounded-lg bg-brand-red px-5 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">Call now</a>
              <a href={whatsappFor(service)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#25D366] px-5 py-3 text-sm font-medium text-white">WhatsApp</a>
            </div>
          </div>
        ) : (
          <>
            <span className="text-sm font-bold text-brand-red">Free consultation</span>
            <h3 id="enquiry-title" className="mt-1 font-display text-2xl font-medium text-foreground">Enquire about {service}</h3>
            <p className="mt-1 text-xs text-slate-500">Response within 30 minutes · Free site visit · No spam</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input required name="name" placeholder="Full Name*" className={input} />
                <div>
                  <input required name="phone" type="tel" placeholder="Phone Number*" className={input} />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} className="mt-1 text-xs text-red-600" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <input name="email" type="email" placeholder="Email (optional)" className={input} />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 text-xs text-red-600" />
                </div>
                <input name="city" placeholder="City" className={input} />
              </div>
              <select name="service" defaultValue={service} className={input}>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <select name="monthlyBill" defaultValue="" className={input}>
                <option value="">Monthly electricity bill (optional)</option>
                {BILL_RANGES.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
              <textarea name="message" rows={3} placeholder="Message (optional)" defaultValue={defaultMessage} className={input} />
              <ValidationError errors={state.errors} className="text-sm text-red-600" />
              <button type="submit" disabled={state.submitting} className="w-full rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark disabled:opacity-60">
                {state.submitting ? "Submitting…" : "Submit Enquiry →"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
