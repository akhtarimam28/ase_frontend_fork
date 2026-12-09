"use client";

import { useMemo, useState } from "react";
import { useForm } from "@formspree/react";
import { RiArrowLeftLine, RiCheckboxCircleFill, RiPhoneFill, RiWhatsappFill } from "@remixicon/react";
import { HERO_FIELD } from "../components/CinematicHero";
import { SERVICES, defaultsFor } from "../solar-calculator/calc/engine";
import { submitLead, type WebsiteLead } from "../lib/submitLead";
import { CONTACT_INFO } from "../lib/site-structure";

const PROPERTIES = [
  { id: "home", label: "Home", service: "residential", segment: "residential" },
  { id: "shop", label: "Shop / Office", service: "commercial", segment: "commercial" },
  { id: "factory", label: "Factory / Warehouse", service: "industrial", segment: "industrial" },
  { id: "institution", label: "School / Hospital / Hotel", service: "commercial", segment: "commercial" },
  { id: "farm", label: "Farm / Agriculture", service: "pump", segment: "commercial" },
] as const;
const NEEDS = ["Lower my bill", "Power-cut backup", "Solar water pump", "Solar water heater"];
const ROOFS = ["RCC roof", "Tin shed", "Ground / open land"];
const BILL_CHIPS = [1500, 3000, 5000, 10000, 25000, 50000];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const pill = (on: boolean) =>
  `rounded-full border px-4 py-2.5 text-sm transition ${
    on ? "border-brand-red bg-brand-red text-white" : "border-white/20 bg-white/5 text-white/80 hover:border-white/50 hover:text-white"
  }`;

export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [property, setProperty] = useState<(typeof PROPERTIES)[number] | null>(null);
  const [bill, setBill] = useState(3000);
  const [need, setNeed] = useState(NEEDS[0]);
  const [roof, setRoof] = useState(ROOFS[0]);
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [, sendBackup] = useForm("mkoddvwb");

  const estimate = useMemo(() => {
    const svc = SERVICES.find((s) => s.id === (property?.service === "pump" ? "residential" : property?.service ?? "residential"))!;
    const r = svc.compute({ ...defaultsFor(svc), by: "bill", bill }, false);
    return { kw: r.summary.system_kw as number, saving: r.summary.monthly_savings as number, subsidy: (r.summary.subsidy as number) || 0 };
  }, [property, bill]);

  const TOTAL = 4;
  const next = () => setStep((s) => Math.min(TOTAL - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") || "").trim();
    const city = String(f.get("city") || "").trim();
    const summary = `Property: ${property?.label}; Bill: ${inr(bill)}/month; Need: ${need}; Roof: ${roof}; Estimate: ${estimate.kw} kW, saves ~${inr(estimate.saving)}/month${estimate.subsidy ? `, subsidy ${inr(estimate.subsidy)}` : ""}`;
    setSending(true);
    const lead: WebsiteLead = {
      name,
      phone,
      city: city || undefined,
      monthlyBill: bill,
      segment: (property?.segment ?? "residential") as WebsiteLead["segment"],
      message: `[Get Quote wizard] ${summary}`,
    };
    // CRM first; Formspree email is the backup so a lead is never lost.
    await Promise.allSettled([
      submitLead(lead),
      sendBackup({ _subject: `Quote request – ${property?.label ?? "Solar"} – ${name}`, name, phone, city, summary }),
    ]);
    setSending(false);
    setDone(true);
  }

  const card = "rounded-3xl bg-[#0b0b0c] p-6 sm:p-8";

  if (done) {
    return (
      <div className={card}>
        <RiCheckboxCircleFill size={36} className="text-[#f5d08a]" aria-hidden />
        <h3 className="mt-4 font-display text-2xl font-light text-white">Thank you{name ? `, ${name.split(" ")[0]}` : ""}!</h3>
        <p className="mt-2 text-sm text-white/70">Your quote request is in. Here&rsquo;s what happens next:</p>
        <ol className="mt-5 space-y-3 text-sm text-white/80">
          {["An engineer calls you within a few hours (working days).", "Free site survey at a time that suits you.", "Itemised proposal with subsidy within 48 hours."].map((t, i) => (
            <li key={t} className="flex gap-3">
              <span className="text-xs text-[#f5d08a]">(0{i + 1})</span>
              {t}
            </li>
          ))}
        </ol>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <a href={CONTACT_INFO.tel} className="flex items-center justify-center gap-2 rounded-full bg-brand-red px-4 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">
            <RiPhoneFill size={16} aria-hidden /> Call now
          </a>
          <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white hover:text-foreground">
            <RiWhatsappFill size={16} aria-hidden /> WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div id="quote" className={`${card} scroll-mt-28`}>
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>Step {step + 1} of {TOTAL}</span>
        {step > 0 && (
          <button type="button" onClick={back} className="flex items-center gap-1 hover:text-white">
            <RiArrowLeftLine size={14} aria-hidden /> Back
          </button>
        )}
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-linear-to-r from-[#ff8a5c] to-[#f5d08a] transition-all duration-500" style={{ width: `${((step + 1) / TOTAL) * 100}%` }} />
      </div>

      {step === 0 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-light text-white">Where do you want solar?</h3>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {PROPERTIES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProperty(p);
                  if (p.id === "farm") setNeed("Solar water pump");
                  next();
                }}
                className={`${pill(property?.id === p.id)} rounded-2xl px-5 py-4 text-left`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-light text-white">Your average monthly electricity bill?</h3>
          <div className="mt-6 font-display text-4xl font-light text-[#f5d08a]">{inr(bill)}</div>
          <input
            type="range"
            min={500}
            max={100000}
            step={500}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            aria-label="Monthly electricity bill"
            className="mt-4 w-full accent-[#ff5a36]"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {BILL_CHIPS.map((b) => (
              <button key={b} type="button" onClick={() => setBill(b)} className={pill(bill === b)}>
                {inr(b)}
              </button>
            ))}
          </div>
          <button type="button" onClick={next} className="mt-6 w-full rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white hover:bg-brand-red-dark">
            Continue →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6">
          <h3 className="font-display text-2xl font-light text-white">What do you need most?</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {NEEDS.map((n) => (
              <button key={n} type="button" onClick={() => setNeed(n)} className={pill(need === n)}>{n}</button>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/70">Where will it be installed?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ROOFS.map((r) => (
              <button key={r} type="button" onClick={() => setRoof(r)} className={pill(roof === r)}>{r}</button>
            ))}
          </div>
          <button type="button" onClick={next} className="mt-6 w-full rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white hover:bg-brand-red-dark">
            See my estimate →
          </button>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={submit} className="mt-6">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10">
            {[
              { l: "System", v: `${estimate.kw} kW` },
              { l: "Saves / month", v: inr(estimate.saving), gold: true },
              { l: "Subsidy", v: estimate.subsidy ? inr(estimate.subsidy) : "—" },
            ].map((x) => (
              <div key={x.l} className="bg-black/30 p-3 sm:p-4">
                <div className="text-[11px] text-white/55">{x.l}</div>
                <div className={`mt-1 font-display text-lg font-light sm:text-xl ${x.gold ? "text-[#f5d08a]" : "text-white"}`}>{x.v}</div>
              </div>
            ))}
          </div>
          <h3 className="mt-6 font-display text-xl font-light text-white">Where should we send your free quote?</h3>
          <div className="mt-4 space-y-3">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" className={HERO_FIELD} />
            <input required name="phone" type="tel" inputMode="tel" pattern="[0-9+ ]{10,14}" placeholder="Mobile number" autoComplete="tel" className={HERO_FIELD} />
            <input name="city" placeholder="City (e.g. Ranchi)" autoComplete="address-level2" className={HERO_FIELD} />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white transition hover:bg-brand-red-dark disabled:opacity-60"
          >
            {sending ? "Sending…" : "Get my free quote"} <span className="transition group-hover:translate-x-1">→</span>
          </button>
          <p className="mt-3 text-center text-[11px] text-white/45">No spam. Estimate only — final design after a free site survey.</p>
        </form>
      )}
    </div>
  );
}
