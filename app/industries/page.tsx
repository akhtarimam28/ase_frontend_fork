import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import ImageCardGrid from "../components/ImageCardGrid";
import { INDUSTRIES_HERO, imageForHref } from "../lib/industry-images";
import CaseStudies from "../components/CaseStudies";
import Contact from "../components/Contact";
import { INDUSTRIES } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Industries We Serve – Residential, Commercial & Industrial Solar",
  description: "Solar solutions for homes, commercial buildings and industries across Ranchi and Jharkhand.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <PageShell>
      <PageHero image={INDUSTRIES_HERO}
        eyebrow="Industries"
        title="Solar Solutions for Every Sector"
        desc="Homes, hospitals, hotels, factories, mills and farms — we design solar around how each sector uses power."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />
      <ImageCardGrid
        eyebrow="Sectors"
        title="Choose your sector"
        cards={INDUSTRIES.map((i) => ({ label: i.label, href: i.href, short: i.short, image: imageForHref(i.href) }))}
      />
      {INDUSTRIES.filter((i) => i.subs.length).map((i, n) => (
        <ImageCardGrid
          key={i.slug}
          eyebrow={i.label}
          title={`${i.label} Sectors`}
          bg={n % 2 === 0 ? "bg-surface" : "bg-white"}
          cards={i.subs.map((s) => ({ ...s, image: imageForHref(s.href) }))}
        />
      ))}
      <CaseStudies />
      <Contact />
    </PageShell>
  );
}
