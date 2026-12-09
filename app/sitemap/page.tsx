import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import { DISTRICTS, districtHref } from "../lib/locations-data";
import { PRODUCT_LINKS, INDUSTRIES, LEGAL_LINKS, SERVICES, type LinkItem } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Sitemap | Astral Solar and Engineering",
  description: "All pages on the Astral Solar website.",
  alternates: { canonical: "/sitemap" },
};

const GROUPS: { title: string; links: LinkItem[] }[] = [
  { title: "Main", links: [{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: "Solar Calculator", href: "/solar-calculator" }, { label: "Blog", href: "/blog" }, { label: "FAQs", href: "/faqs" }, { label: "Contact", href: "/contact" }, { label: "Get Quote", href: "/get-quote" }] },
  { title: "About", links: [{ label: "About", href: "/about" }, { label: "Careers", href: "/about#careers" }] },
  { title: "Services", links: [{ label: "All Services", href: "/services" }, ...SERVICES] },
  { title: "Products", links: [{ label: "All Products", href: "/products" }, ...PRODUCT_LINKS, { label: "Brands", href: "/products/brands" }] },
  { title: "Industries", links: [{ label: "All Industries", href: "/industries" }, ...INDUSTRIES.flatMap((i) => [i, ...i.subs])] },
  { title: "Locations", links: [{ label: "All Locations", href: "/location" }, ...DISTRICTS.map((d) => ({ label: d.label, href: districtHref(d.slug) }))] },
  { title: "Legal", links: LEGAL_LINKS },
];

export default function SitemapPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Sitemap" title="Site Map" crumbs={[{ label: "Sitemap", href: "/sitemap" }]} />
      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-7 lg:px-8">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="font-display text-sm font-medium text-foreground">{g.title}</h2>
              <ul className="mt-4 space-y-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-slate-600 hover:text-brand-red">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
