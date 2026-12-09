"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SolarVisual from "./SolarVisual";
import SectionHeading from "./SectionHeading";
import EnquiryModal, { whatsappFor } from "./EnquiryModal";
import { CONTACT_INFO } from "../lib/site-structure";
import { PRODUCT_CATEGORIES, findBrand, productHref, type ProductCategory } from "../lib/products-data";

// Category order and short names for the home page.
const ORDER: [slug: string, name: string][] = [
  ["solar-panels", "Solar Panels"],
  ["solar-inverters", "Solar Inverters"],
  ["solar-batteries-energy-storage", "Solar Batteries"],
  ["solar-charge-controllers", "Charge Controllers"],
  ["solar-lighting", "Solar Street Lights"],
  ["solar-water-heaters", "Solar Water Heaters"],
  ["solar-pumps", "Solar Pumps"],
];

const CATS = ORDER.map(([slug, name]) => ({ name, cat: PRODUCT_CATEGORIES.find((c) => c.slug === slug)! })).filter((x) => x.cat);
const VISUALS = ["panels", "sky", "dusk", "field"] as const;

const Icon = ({ d, className = "h-5 w-5" }: { d: string; className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={d} />
  </svg>
);

function Detail({ cat, index, onEnquire }: { cat: ProductCategory; index: number; onEnquire: () => void }) {
  return (
    <div className="hero-rise">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#ece9e3] sm:aspect-[2/1] lg:aspect-[5/2]">
        {cat.showcase ? (
          // 5:2 product hero, fills the box edge to edge
          <Image src={cat.showcase} alt={cat.label} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        ) : (
          <SolarVisual variant={VISUALS[index % VISUALS.length]} src={cat.image} alt={cat.label} />
        )}
        <div className={`absolute inset-0 bg-linear-to-t ${cat.showcase ? "from-black/45 via-transparent" : "from-black/55"} to-transparent`} />
        <div className="absolute bottom-4 left-5 flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red">
            <Icon d={cat.icon} />
          </span>
          <h3 className="font-display text-2xl font-medium">{cat.label}</h3>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">{cat.intro}</p>

      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {cat.items.map((it) => (
          <li key={it.slug}>
            <Link
              href={productHref(cat.slug, it.slug)}
              className="group flex h-full items-center justify-between gap-3 rounded-xl border border-black/5 bg-white px-4 py-3 text-sm font-medium text-foreground transition hover:border-brand-red"
            >
              {it.label}
              <span className="text-foreground/30 transition group-hover:translate-x-0.5 group-hover:text-brand-red">→</span>
            </Link>
          </li>
        ))}
      </ul>

      {cat.brands.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-slate-500">Brands:</span>
          {cat.brands.slice(0, 6).map((b) => (
            <span key={b} className="rounded-full bg-white px-2.5 py-1 text-xs text-foreground/70 ring-1 ring-black/5">
              {findBrand(b)?.label ?? b}
            </span>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onEnquire} className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">
          Enquire now
        </button>
        <a href={CONTACT_INFO.tel} className="rounded-lg border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground">
          Call
        </a>
        <a
          href={whatsappFor(cat.label)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
        >
          WhatsApp
        </a>
        <Link href={productHref(cat.slug)} className="rounded-lg border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground">
          View all
        </Link>
      </div>
    </div>
  );
}

export default function ProductsShowcase() {
  const [active, setActive] = useState(0);
  const [enquire, setEnquire] = useState<string | null>(null);
  const { cat } = CATS[Math.max(active, 0)]; // -1 = all collapsed on mobile

  return (
    <section id="products" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Products"
          title="Quality solar products from trusted brands"
          aside="Tier-1 panels, inverters, batteries and accessories — supplied, installed and serviced by our team."
        />

        {/* Desktop: sidebar + detail panel */}
        <div className="mt-12 hidden gap-6 rounded-3xl border border-black/5 bg-surface p-3 lg:grid lg:grid-cols-[18rem_1fr]">
          <nav aria-label="Product categories" className="flex flex-col gap-1">
            {CATS.map(({ name, cat: c }, i) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active}
                className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                  i === active ? "bg-white font-medium text-foreground shadow-sm" : "text-foreground/65 hover:bg-white/60 hover:text-foreground"
                }`}
              >
                {i === active && <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-brand-red" aria-hidden />}
                <span className={i === active ? "text-brand-red" : "text-foreground/40"}>
                  <Icon d={c.icon} />
                </span>
                <span className="flex-1">{name}</span>
                <span className="text-xs text-slate-400">{c.items.length}</span>
              </button>
            ))}
          </nav>
          <div key={cat.slug} className="rounded-2xl bg-surface p-4">
            <Detail cat={cat} index={active} onEnquire={() => setEnquire(cat.label)} />
          </div>
        </div>

        {/* Mobile / tablet: accordion */}
        <div className="mt-10 space-y-2 lg:hidden">
          {CATS.map(({ name, cat: c }, i) => {
            const open = i === active;
            return (
              <div key={c.slug} className="overflow-hidden rounded-2xl border border-black/5 bg-surface">
                <button
                  type="button"
                  onClick={() => setActive(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-4 text-left text-sm font-medium text-foreground"
                >
                  <span className="text-brand-red">
                    <Icon d={c.icon} />
                  </span>
                  <span className="flex-1">{name}</span>
                  <span className={`text-foreground/40 transition ${open ? "rotate-45" : ""}`}>+</span>
                </button>
                {open && (
                  <div className="px-4 pb-5">
                    <Detail cat={c} index={i} onEnquire={() => setEnquire(c.label)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link href="/products" className="text-sm font-medium text-foreground hover:text-brand-red">
            Browse all products →
          </Link>
        </div>
      </div>

      {enquire && <EnquiryModal service={enquire} services={CATS.map((c) => c.cat.label)} onClose={() => setEnquire(null)} />}
    </section>
  );
}
