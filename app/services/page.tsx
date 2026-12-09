import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import ImageCardGrid from "../components/ImageCardGrid";
import { serviceCardImage } from "../lib/service-images";
import Contact from "../components/Contact";
import { SERVICES, SERVICE_GROUPS } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Solar System Installation Services in Ranchi, Jharkhand",
  description:
    "Residential, commercial and industrial solar; on-grid, off-grid and hybrid solar systems; rooftop, EPC, battery storage, solar pumps, water heaters and street lights.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-ground-mount.webp"
        eyebrow="Our Services"
        title="Complete Solar System Solutions in Ranchi & Jharkhand"
        desc="From a 1 kW home rooftop to multi-MW industrial plants — we design, install and maintain every type of solar system."
        crumbs={[{ label: "Services", href: "/services" }]}
      />
      {SERVICE_GROUPS.map((g, i) => (
        <ImageCardGrid
          key={g.group}
          eyebrow="Services"
          title={g.label}
          bg={i % 2 === 0 ? "bg-white" : "bg-surface"}
          cards={SERVICES.filter((s) => s.group === g.group).map((s) => ({
            label: s.label,
            href: s.href,
            short: s.short,
            image: serviceCardImage(s.slug),
          }))}
        />
      ))}
      <Contact />
    </PageShell>
  );
}
