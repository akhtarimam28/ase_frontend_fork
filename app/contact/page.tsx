import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import FAQ from "../components/FAQ";
import Locations from "../components/Locations";
import Contact from "../components/Contact";
import Testimonials from "../components/Testimonials";
import ContactHero, { ContactChannels } from "./ContactHero";
import { COMPANY } from "../lib/company";
import { CONTACT_INFO, MAPS_EMBED_URL, MAPS_URL } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Contact Astral Solar | Solar Company in Ranchi, Jharkhand",
  description: "Call, email or visit Astral Solar and Engineering in Ranchi for solar installation, service and quotations across Jharkhand.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactHero />
      <Contact />
      <ContactChannels />
      <Testimonials bg="bg-white" />
      <Locations />
      <section className="bg-white px-[var(--frame-gap)] py-20 sm:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-black/5 bg-surface">
          <iframe
            title="Astral Solar and Engineering on Google Maps"
            src={MAPS_EMBED_URL}
            className="block h-[clamp(24rem,60svh,34rem)] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute inset-x-3 bottom-3 max-w-md rounded-2xl bg-[#0b0b0c]/85 p-5 text-white backdrop-blur-md sm:inset-x-auto sm:bottom-5 sm:left-5 sm:p-6">
            <span className="text-sm font-medium text-[#f5d08a]">Head office</span>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{CONTACT_INFO.fullAddress}</p>
            <p className="mt-2 text-xs text-white/55">{COMPANY.amenities.join(" · ")}</p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
      <FAQ />
    </PageShell>
  );
}
