import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import ImageCardGrid from "../components/ImageCardGrid";
import Contact from "../components/Contact";
import BrandChips from "./_components/BrandChips";
import { BRANDS, PRODUCT_CATEGORIES, productHref, productItemImage } from "../lib/products-data";

export const metadata: Metadata = {
  title: "Solar Products – Panels, Inverters, Batteries & Pumps in Ranchi",
  description:
    "Solar panels, on-grid, off-grid and hybrid inverters, lithium batteries, solar pumps, street lights, water heaters and accessories from Adani, Tata, Waaree, UTL and more.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-cells.webp"
        eyebrow="Products"
        title="Solar Products & Brands"
        desc="Panels, inverters, batteries, pumps, lighting, and every brand we carry."
        crumbs={[{ label: "Products", href: "/products" }]}
      />
      <ImageCardGrid
        eyebrow="Categories"
        title="Shop by category"
        cards={PRODUCT_CATEGORIES.map((c) => ({
          label: c.label,
          href: productHref(c.slug),
          short: c.short,
          image: c.showcase ?? c.image ?? "/stock/site-farm.webp",
        }))}
      />
      {PRODUCT_CATEGORIES.filter((c) => c.items.length).map((c, n) => (
        <ImageCardGrid
          key={c.slug}
          eyebrow="Products"
          title={c.label}
          bg={n % 2 === 0 ? "bg-surface" : "bg-white"}
          cards={c.items.map((i) => ({ label: i.label, href: productHref(c.slug, i.slug), short: i.desc, image: productItemImage(i.slug) }))}
        />
      ))}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BrandChips slugs={BRANDS.map((b) => b.slug)} title="Brands we carry" />
        </div>
      </section>
      <Contact />
    </PageShell>
  );
}
