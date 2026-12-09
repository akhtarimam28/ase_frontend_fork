import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Contact from "../components/Contact";
import BlogIndex from "./BlogIndex";
import { POSTS } from "../lib/blog";

export const metadata: Metadata = {
  title: "Solar Blog – Subsidy, Cost, Systems & Guides | Astral Solar Ranchi",
  description:
    "Practical solar guides for Jharkhand: PM Surya Ghar subsidy, rooftop solar cost in Ranchi, on-grid vs hybrid, solar pumps, business solar and maintenance.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        image="/stock/site-farm.webp"
        eyebrow="Blog"
        title="Solar Insights & Guides"
        highlight="Guides"
        desc="Honest, practical answers on subsidy, cost, system types and maintenance — written by our solar engineers in Ranchi."
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <BlogIndex posts={POSTS} />
      <Contact />
    </PageShell>
  );
}
