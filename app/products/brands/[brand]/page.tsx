import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../../components/PageShell";
import PageHero from "../../../components/PageHero";
import ImageCardGrid from "../../../components/ImageCardGrid";
import Image from "next/image";
import Contact from "../../../components/Contact";
import BrandChips from "../../_components/BrandChips";
import { BRANDS, brandCatalogue, brandHref, findBrand, productHref, productItemImage } from "../../../lib/products-data";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/brands/[brand]">): Promise<Metadata> {
  const b = findBrand((await params).brand);
  return b
    ? {
        title: `${b.label} Solar Dealer & Supplier in Ranchi, Jharkhand`,
        description: `${b.short} Buy genuine ${b.label} solar products with installation from Astral Solar in Ranchi.`,
        alternates: { canonical: brandHref(b.slug) },
      }
    : {};
}

export default async function BrandPage({ params }: PageProps<"/products/brands/[brand]">) {
  const b = findBrand((await params).brand);
  if (!b) notFound();
  const groups = brandCatalogue(b.slug);
  return (
    <PageShell>
      <PageHero image="/stock/site-cells-2.webp"
        eyebrow="Brand"
        title={`${b.label} Solar Products`}
        desc={`${b.short} Genuine products with manufacturer warranty, supplied and installed by Astral Solar.`}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: "Brands", href: "/products/brands" },
          { label: b.label, href: brandHref(b.slug) },
        ]}
      />
      {b.logo && (
        <div className="mx-auto -mt-8 flex max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="relative z-10 flex h-20 w-56 items-center justify-center rounded-2xl border border-black/5 bg-white px-6">
            <span className="relative block h-12 w-40">
              <Image src={b.logo} alt={`${b.label} logo`} fill sizes="160px" className="object-contain" unoptimized={b.logo.endsWith(".svg")} />
            </span>
          </span>
        </div>
      )}
      {groups.map(({ category, items }, n) => (
        <ImageCardGrid
          key={category.slug}
          eyebrow={`${b.label} · ${category.label}`}
          title={category.label}
          bg={n % 2 === 0 ? "bg-white" : "bg-surface"}
          cards={
            items.length
              ? items.map((i) => ({ label: i.label, href: productHref(category.slug, i.slug), short: i.desc, image: productItemImage(i.slug) }))
              : [{ label: category.label, href: productHref(category.slug), short: category.short, image: category.showcase ?? category.image ?? "/stock/site-farm.webp" }]
          }
        />
      ))}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BrandChips slugs={BRANDS.filter((x) => x.slug !== b.slug).map((x) => x.slug)} title="Other brands" />
        </div>
      </section>
      <Contact />
    </PageShell>
  );
}
