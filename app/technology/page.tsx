import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CardGrid from "../components/CardGrid";
import Contact from "../components/Contact";
import { PRODUCT_CATEGORIES, productHref } from "../lib/products-data";

export const metadata: Metadata = {
  title: "Solar Technology We Use – Panels, Inverters & Batteries",
  description: "TOPCon and bifacial panels, hybrid inverters, lithium batteries and engineered structures used in Astral Solar installations.",
  alternates: { canonical: "/technology" },
};

const TECH = [
  { label: "TOPCon & Bifacial Panels", href: "/products/solar-panels/topcon-solar-panels", short: "N-type high-efficiency modules with low degradation." },
  { label: "Hybrid Inverters", href: "/products/solar-inverters/hybrid-solar-inverters", short: "Manage solar, battery and grid with automatic backup." },
  { label: "Lithium (LiFePO4) Batteries", href: "/products/solar-batteries-energy-storage", short: "Long-life, maintenance-free storage with smart BMS." },
  { label: "Engineered Structures", href: "/products/mounting-structures-accessories/solar-panel-mounting-structures", short: "Hot-dip galvanised structures designed for wind load." },
  { label: "Protection & Earthing", href: "/products/mounting-structures-accessories/acdb-dcdb-accessories", short: "ACDB/DCDB, surge protection and lightning arrestors." },
  { label: "Remote Monitoring", href: "/services/amc-support-services", short: "App-based generation tracking and alerts." },
];

export default function TechnologyPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-cells-2.webp"
        eyebrow="Technology"
        title="The technology inside every Astral system"
        desc="We choose proven, Tier-1 components and engineer each system for 25 years of reliable generation."
        crumbs={[{ label: "Technology", href: "/technology" }]}
      />
      <CardGrid eyebrow="Components" title="What we use" cards={TECH} />
      <CardGrid
        eyebrow="Products"
        title="Explore products"
        cards={PRODUCT_CATEGORIES.map((c) => ({ label: c.label, href: productHref(c.slug), short: c.short }))}
      />
      <Contact />
    </PageShell>
  );
}
