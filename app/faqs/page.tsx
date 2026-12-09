import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import { FAQS } from "../lib/faq-data";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata: Metadata = {
  title: "Solar FAQs | Astral Solar and Engineering",
  description: "Answers to common questions about solar cost, subsidy, payback, warranty, maintenance and financing.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-dusk.webp" eyebrow="FAQs" title="Frequently Asked Questions" crumbs={[{ label: "FAQs", href: "/faqs" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <FAQ full />
      <Contact />
    </PageShell>
  );
}
