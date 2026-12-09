import type { Metadata } from "next";
import { RiPhoneFill, RiWhatsappFill } from "@remixicon/react";
import PageShell from "../components/PageShell";
import CinematicHero, { HeroRule, HeroTitle, HERO_GLASS, HERO_PRIMARY } from "../components/CinematicHero";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import Partners from "../components/Partners";
import FAQ from "../components/FAQ";
import SectionHeading from "../components/SectionHeading";
import QuoteWizard from "./QuoteWizard";
import { COMPANY } from "../lib/company";
import { CONTACT_INFO } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Get a Free Solar Quote in 2 Minutes | Astral Solar Ranchi",
  description:
    "Get a free solar quote for your home, business, factory or farm in Ranchi and Jharkhand. Instant estimate, free site survey, subsidy handled, proposal in 48 hours.",
  alternates: { canonical: "/get-quote" },
};

const BENEFITS = ["Free site survey & shadow analysis", "PM Surya Ghar subsidy paperwork handled", "Tier-1 brands — Vikram, Deye, Polycab", "Itemised proposal within 48 hours"];
const TRUST = [
  { v: COMPANY.years, l: "Years of solar experience" },
  { v: COMPANY.customers, l: "Happy customers in Jharkhand" },
  { v: COMPANY.rating, l: `Google rating · ${COMPANY.reviewCount} reviews` },
  { v: "₹78,000", l: "Max subsidy we help you claim" },
];

export default function GetQuotePage() {
  return (
    <PageShell>
      <CinematicHero image="/stock/site-roof.webp">
        <span className="text-sm font-medium text-[#f5d08a]">Free quote · takes 2 minutes</span>
        <HeroTitle text="Get your free solar quote" highlight="free solar quote" className="mt-3" />
        <HeroRule />
        <p className="mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
          Answer 4 quick questions, see your estimated system size and savings instantly, and our engineer will call you
          with a custom proposal.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#quote" className={HERO_PRIMARY}>
            Start my quote <span className="transition group-hover:translate-y-0.5">↓</span>
          </a>
          <a href={CONTACT_INFO.tel} className={HERO_GLASS}>
            <RiPhoneFill size={16} aria-hidden /> Call {CONTACT_INFO.phone}
          </a>
        </div>
      </CinematicHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <SectionHeading eyebrow="Free solar quote · 4 quick questions" title="What you get with every Astral quote" />
            <ol className="mt-8 border-t border-black/10">
              {BENEFITS.map((b, i) => (
                <li key={b} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-black/10 py-4">
                  <span className="text-xs text-muted">(0{i + 1})</span>
                  <span className="font-display text-lg font-medium text-foreground">{b}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5">
              {TRUST.map((t) => (
                <div key={t.l} className="bg-white p-5">
                  <div className="font-display text-2xl font-medium text-foreground sm:text-3xl">{t.v}</div>
                  <div className="mt-1 text-xs text-muted">{t.l}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">
              Prefer to talk?{" "}
              <a href={CONTACT_INFO.tel} className="font-medium text-foreground hover:text-brand-red">Call {CONTACT_INFO.phone}</a>
              {" · "}
              <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-brand-red">WhatsApp</a>
            </p>
          </div>
          <QuoteWizard />
        </div>
      </section>

      <Process />
      <Testimonials bg="bg-white" />
      <Partners />
      <FAQ bg="bg-white" />

      <section className="bg-surface px-[var(--frame-gap)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#0b0b0c] px-6 py-14 text-center sm:px-12 sm:py-16">
          <span className="text-sm font-medium text-[#f5d08a]">Still deciding?</span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-[clamp(2rem,1.2rem+2.6vw,3.2rem)] font-light leading-[1.08] tracking-tight text-white">
            Talk to a{" "}
            <span className="bg-linear-to-r from-[#ff8a5c] via-[#ffb36b] to-[#f5d08a] bg-clip-text font-medium text-transparent">solar engineer</span>{" "}
            today
          </h2>
          <span className="mx-auto mt-7 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={CONTACT_INFO.tel} className={HERO_PRIMARY}>
              <RiPhoneFill size={16} aria-hidden /> Call {CONTACT_INFO.phone}
            </a>
            <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className={HERO_GLASS}>
              <RiWhatsappFill size={16} aria-hidden /> WhatsApp us
            </a>
            <a href="#quote" className={HERO_GLASS}>Get my quote ↑</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
