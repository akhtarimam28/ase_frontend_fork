import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import PageHero from "../../components/PageHero";
import ImageCardGrid from "../../components/ImageCardGrid";
import Contact from "../../components/Contact";
import FAQ from "../../components/FAQ";
import ProductDetail from "../_components/ProductDetail";
import { PRODUCT_CATEGORIES, findCategory, productHref, productItemImage } from "../../lib/products-data";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">): Promise<Metadata> {
  const c = findCategory((await params).category);
  return c
    ? { title: `${c.label} in Ranchi, Jharkhand`, description: c.intro, alternates: { canonical: productHref(c.slug) } }
    : {};
}

export default async function ProductCategoryPage({ params }: PageProps<"/products/[category]">) {
  const c = findCategory((await params).category);
  if (!c) notFound();
  return (
    <PageShell>
      <PageHero
        image={c.image}
        eyebrow="Products"
        title={c.label}
        desc={c.intro}
        crumbs={[{ label: "Products", href: "/products" }, { label: c.label, href: productHref(c.slug) }]}
      />
      {c.items.length > 0 ? (
        <>
          <ImageCardGrid
            eyebrow="Range"
            title={`Our ${c.label}`}
            cards={c.items.map((i) => ({ label: i.label, href: productHref(c.slug, i.slug), short: i.desc, image: productItemImage(i.slug) }))}
          />
          <ProductDetail image={c.image} title={`Why buy ${c.label} from Astral Solar`} desc={c.intro} features={["Genuine products with manufacturer warranty", "Expert sizing and selection", "Professional installation and service", "Subsidy and financing support"]} brands={c.brands} service={c.service} />
        </>
      ) : (
        <ProductDetail image={c.image} title={c.label} desc={c.intro} features={c.features ?? []} brands={c.brands} service={c.service} />
      )}
      <ImageCardGrid
        eyebrow="Explore"
        title="Other categories"
        bg="bg-surface"
        cards={PRODUCT_CATEGORIES.filter((o) => o.slug !== c.slug).map((o) => ({
          label: o.label,
          href: productHref(o.slug),
          short: o.short,
          image: o.showcase ?? o.image ?? "/stock/site-farm.webp",
        }))}
      />
      <Contact />
      <FAQ />
    </PageShell>
  );
}
