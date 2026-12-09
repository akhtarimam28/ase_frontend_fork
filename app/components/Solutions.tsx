"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import EnquiryModal, { whatsappFor } from "./EnquiryModal";
import { CONTACT_INFO, SERVICES } from "../lib/site-structure";

const svc = (slug: string) => SERVICES.find((s) => s.slug === slug)!;

// The three core systems, compared side by side.
const CORE = [
  {
    slug: "on-grid-solar-systems",
    title: "On-Grid Solar System",
    tag: "Bill reduce",
    photo: "/stock/on-grid.webp",
    checks: [true, false, false],
    bestFor: "Homes & offices with steady grid supply",
  },
  {
    slug: "hybrid-solar-systems",
    title: "Hybrid Solar System",
    tag: "Bill reduce + battery backup",
    photo: "/stock/hybrid.webp",
    checks: [true, true, true],
    bestFor: "Homes & shops that face power cuts",
    popular: true,
  },
  {
    slug: "off-grid-solar-systems",
    title: "Off-Grid Solar System",
    tag: "Battery backup system",
    photo: "/stock/off-grid.webp",
    checks: [false, true, true],
    bestFor: "Farms & remote sites with weak or no grid",
  },
];
const CHECKS = ["Cuts electricity bill", "Backup in power cuts", "Stores solar power for night use"];

// Everything else, in a bento grid. `wide` spans two columns.
const MORE: { slug: string; title: string; tag: string; photo?: string; span?: string; focus?: string }[] = [
  { slug: "rooftop-solar-systems", title: "Rooftop Solar System", tag: "RCC, tin-shed & elevated roofs", photo: "/stock/rooftop.webp", span: "sm:col-span-2" },
  { slug: "solar-energy-storage-battery-systems", title: "Solar Energy Storage", tag: "Lithium battery storage", photo: "/products/showcase/battery.webp" },
  { slug: "solar-vfd-system", title: "Solar VFD System", tag: "Run existing pumps on solar", photo: "/stock/vfd.webp" },
  { slug: "solar-water-heater", title: "Solar Water Heater", tag: "Hot water from the sun", photo: "/solutions/water-heater.webp", span: "sm:col-span-2" },
  { slug: "solar-pumping-system", title: "Solar Pumping System", tag: "Solar water pumps · PM-KUSUM", photo: "/solutions/pumping.webp", span: "sm:col-span-2" },
  { slug: "solar-street-light", title: "Solar Street Light", tag: "Roads, campuses & societies", photo: "/solutions/street-light.webp", focus: "object-[70%_center]" },
];

const ALL_TITLES = [...CORE, ...MORE].map((c) => c.title);

const Icon = ({ d, className = "h-5 w-5" }: { d: string; className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
  </svg>
);

function Actions({ title, onEnquire, compact }: { title: string; onEnquire: () => void; compact?: boolean }) {
  const base = `flex-1 rounded-full text-center font-medium transition ${compact ? "py-2 text-xs" : "py-2.5 text-sm"}`;
  return (
    <div className="flex gap-2">
      <a href={CONTACT_INFO.tel} className={`${base} bg-brand-red text-white hover:bg-brand-red-dark`}>
        Call
      </a>
      <a href={whatsappFor(title)} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#25D366] text-white hover:opacity-90`}>
        WhatsApp
      </a>
      <button type="button" onClick={onEnquire} className={`${base} bg-white text-foreground hover:bg-foreground hover:text-white`}>
        Enquire
      </button>
    </div>
  );
}

export default function Solutions() {
  const [enquire, setEnquire] = useState<string | null>(null);

  return (
    <section id="solutions" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Solutions"
          title="Choose the right solar system"
          aside="Compare the three core systems at a glance, then call, WhatsApp or enquire straight from the card."
        />

        {/* Core trio */}
        <div className="mt-12 grid items-end gap-5 lg:grid-cols-3">
          {CORE.map((c) => {
            const s = svc(c.slug);
            return (
              <article
                key={c.slug}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl text-white transition hover:-translate-y-1 ${
                  c.popular ? "min-h-[36rem] ring-2 ring-brand-red ring-offset-4 ring-offset-white" : "min-h-[32rem]"
                }`}
              >
                <Image src={c.photo} alt={c.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-black/10" />

                <div className="absolute left-5 right-5 top-5 flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red">
                    <Icon d={s.icon} />
                  </span>
                  {c.popular && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-red">★ Most popular</span>}
                </div>

                <div className="relative p-6">
                  <span className="text-sm font-medium text-[#ffb36b]">{c.tag}</span>
                  <h3 className="mt-1 font-display text-2xl font-medium">{c.title}</h3>

                  <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm">
                    {CHECKS.map((label, i) => (
                      <li key={label} className={`flex items-center gap-2.5 ${c.checks[i] ? "text-white" : "text-white/45"}`}>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.6875rem] ${
                            c.checks[i] ? "bg-[#25D366] text-white" : "bg-white/10 text-white/50"
                          }`}
                          aria-hidden
                        >
                          {c.checks[i] ? "✓" : "✕"}
                        </span>
                        <span className={c.checks[i] ? "" : "line-through decoration-white/30"}>{label}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-white/70">
                    <span className="text-white/50">Best for:</span> {c.bestFor}
                  </p>

                  <div className="mt-5">
                    <Actions title={c.title} onEnquire={() => setEnquire(c.title)} />
                  </div>
                  <Link href={s.href} className="mt-3 inline-block text-xs font-medium text-white/80 hover:text-white">
                    Learn more →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* More solutions: bento */}
        <h3 className="mt-20 font-display text-2xl font-medium text-foreground">More solar solutions</h3>
        <div className="mt-6 grid auto-rows-[20rem] gap-5 sm:grid-cols-2 lg:auto-rows-[22rem] lg:grid-cols-3">
          {MORE.map((c) => {
            const s = svc(c.slug);
            return (
              <article
                key={c.slug}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-3xl text-white ${c.span ?? ""}`}
                style={c.photo ? undefined : { background: `linear-gradient(150deg, ${s.color} 0%, #0b0b0c 100%)` }}
              >
                {c.photo ? (
                  <>
                    <Image src={c.photo} alt={c.title} fill sizes="(min-width: 1024px) 66vw, 100vw" className={`object-cover ${c.focus ?? ""} transition duration-700 group-hover:scale-105`} />
                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
                  </>
                ) : (
                  <span className="absolute -right-6 -top-6 text-white/10 transition duration-700 group-hover:rotate-6 group-hover:scale-110" aria-hidden>
                    <Icon d={s.icon} className="h-48 w-48" />
                  </span>
                )}

                <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon d={s.icon} />
                </span>

                <div className="relative p-5">
                  <Link href={s.href} className="font-display text-xl font-medium hover:underline">
                    {c.title}
                  </Link>
                  <p className="mt-0.5 text-sm text-white/75">{c.tag}</p>
                  <div className="mt-3">
                    <Actions title={c.title} compact onEnquire={() => setEnquire(c.title)} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Not sure? */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-surface-warm p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-xl font-medium text-foreground">Not sure which one you need?</h3>
            <p className="mt-1 text-sm text-slate-600">Talk to a solar expert — free site survey and an honest recommendation.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={CONTACT_INFO.tel} className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-white hover:bg-brand-red">
              Call {CONTACT_INFO.phone}
            </a>
            <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white hover:opacity-90">
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      {enquire && <EnquiryModal service={enquire} services={ALL_TITLES} onClose={() => setEnquire(null)} />}
    </section>
  );
}
