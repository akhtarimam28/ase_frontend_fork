import type { Metadata } from "next";
import { abs } from "../../../lib/schema";
import { notFound } from "next/navigation";
import PageShell from "../../../components/PageShell";
import PageHero from "../../../components/PageHero";
import ImageCardGrid from "../../../components/ImageCardGrid";
import Contact from "../../../components/Contact";
import ProductDetail from "../../_components/ProductDetail";
import { PRODUCT_CATEGORIES, findBrand, findCategory, productHref, productItemImage } from "../../../lib/products-data";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.flatMap((c) => c.items.map((i) => ({ category: c.slug, item: i.slug })));
}

async function load(params: PageProps<"/products/[category]/[item]">["params"]) {
  const { category, item } = await params;
  const c = findCategory(category);
  const i = c?.items.find((x) => x.slug === item);
  return c && i ? { c, i } : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[item]">): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { c, i } = found;
  return {
    title: `${i.label} – Price & Dealer in Ranchi`,
    description: `${i.desc} Supply and installation across Ranchi and Jharkhand.`,
    alternates: { canonical: productHref(c.slug, i.slug) },
  };
}

export default async function ProductItemPage({ params }: PageProps<"/products/[category]/[item]">) {
  const found = await load(params);
  if (!found) notFound();
  const { c, i } = found;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: i.label,
    description: i.desc,
    category: c.label,
    url: abs(productHref(c.slug, i.slug)),
    image: abs(productItemImage(i.slug)),
    brand: i.brands.map((b) => findBrand(b)?.label).filter(Boolean).map((name) => ({ "@type": "Brand", name })),
    // No public prices, so no Offer (an Offer without price is a Search Console error).
    isRelatedTo: i.service ? { "@type": "Service", url: abs(`/services/${i.service}`) } : undefined,
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        image={productItemImage(i.slug)}
        eyebrow={c.label}
        title={i.label}
        desc={i.desc}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: c.label, href: productHref(c.slug) },
          { label: i.label, href: productHref(c.slug, i.slug) },
        ]}
      />
      <ProductDetail image={productItemImage(i.slug)} title={i.label} desc={i.desc} features={i.features} brands={i.brands} service={i.service} />
      <ImageCardGrid
        eyebrow={c.label}
        title="Related products"
        bg="bg-surface"
        cards={c.items.filter((x) => x.slug !== i.slug).map((x) => ({ label: x.label, href: productHref(c.slug, x.slug), short: x.desc, image: productItemImage(x.slug) }))}
      />
      <Contact />
    </PageShell>
  );
}
