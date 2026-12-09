import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CardGrid from "../components/CardGrid";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import { CONTACT_INFO } from "../lib/site-structure";
import { COMPANY } from "../lib/company";

export const metadata: Metadata = {
  title: "Solar Service & Support in Ranchi",
  description: "Solar system service, repairs, AMC and technical support in Ranchi and Jharkhand. Call or WhatsApp our support team.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <PageShell>
      <PageHero image="/products/showcase/inverter.webp"
        eyebrow="Support"
        title="Solar service & support"
        desc="Inverter error, low generation, battery problem or cleaning due? Our Ranchi team is here to help — even for systems installed by other vendors."
        crumbs={[{ label: "Support", href: "/support" }]}
      />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { t: "Call us", v: CONTACT_INFO.phone, href: CONTACT_INFO.tel },
            { t: "WhatsApp", v: "Chat with support", href: CONTACT_INFO.whatsapp },
            { t: "Email", v: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
          ].map((c) => (
            <a key={c.t} href={c.href} className="rounded-2xl border border-black/5 bg-surface p-6 transition hover:border-brand-red">
              <span className="text-sm text-muted">{c.t}</span>
              <span className="mt-2 block font-display text-xl font-medium text-foreground">{c.v}</span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">Support hours: {COMPANY.hours}</p>
      </section>
      <CardGrid
        eyebrow="Services"
        title="Support services"
        cards={[
          { label: "AMC & Maintenance", href: "/services/amc-support-services", short: "Cleaning, health checks and priority repairs." },
          { label: "Hybrid Upgrade", href: "/services/hybrid-solar-systems", short: "Convert an on-grid or faulty system to hybrid with backup." },
          { label: "Battery Replacement", href: "/products/solar-batteries-energy-storage", short: "Lithium and tubular batteries for existing systems." },
        ]}
      />
      <Contact />
      <FAQ />
    </PageShell>
  );
}
