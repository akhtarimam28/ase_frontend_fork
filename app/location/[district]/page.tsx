import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import PageHero from "../../components/PageHero";
import CardGrid from "../../components/CardGrid";
import LinkChips from "../../components/LinkChips";
import Overview from "../../components/solution/Overview";
import Contact from "../../components/Contact";
import LocalFAQ from "../../components/LocalFAQ";
import { SERVICES } from "../../lib/site-structure";
import { PRODUCT_CATEGORIES, productHref } from "../../lib/products-data";
import { faqSchema, locationPageSchema, localFaqs } from "../../lib/location-seo";
import { abs, BUSINESS_ID, districtPlace, graph, JsonLd } from "../../lib/schema";
import { DISTRICTS, districtHref, findDistrict, localityHref } from "../../lib/locations-data";
import { DISTRICT_MAPS } from "../../lib/district-maps";
import DistrictMap from "../../components/DistrictMap";

export function generateStaticParams() {
  return DISTRICTS.map((d) => ({ district: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/location/[district]">): Promise<Metadata> {
  const { district } = await params;
  const d = findDistrict(district);
  if (!d) return {};
  return {
    title: `Solar Panel Installation in ${d.label}`,
    description: `Rooftop, hybrid, off-grid and industrial solar in ${d.label}, Jharkhand. Free site survey, subsidy support and service across ${d.localities.length} areas of ${d.city}.`,
    alternates: { canonical: districtHref(d.slug) },
  };
}

export default async function DistrictPage({ params }: PageProps<"/location/[district]">) {
  const { district } = await params;
  const d = findDistrict(district);
  if (!d) notFound();

  const href = districtHref(d.slug);
  const faqs = localFaqs(d);
  const schema = graph(
    locationPageSchema(d, href, `Solar Company in ${d.label}`),
    {
      "@type": "OfferCatalog",
      name: `Solar services in ${d.label}`,
      url: abs(href),
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        url: abs(`${href}/${s.slug}`),
        itemOffered: { "@type": "Service", name: `${s.label} in ${d.city}`, description: s.short, provider: { "@id": BUSINESS_ID }, areaServed: districtPlace(d) },
      })),
    },
    faqSchema(faqs),
  );

  return (
    <PageShell>
      <JsonLd data={schema} />
      <PageHero image="/stock/site-farm.webp"
        eyebrow={`Solar in ${d.city}`}
        title={`Solar Company in ${d.label}`}
        desc={`Survey, design, installation and after-sales service for homes, businesses and industries across ${d.city}.`}
        crumbs={[{ label: "Locations", href: "/location" }, { label: d.label, href: districtHref(d.slug) }]}
      />
      <Overview
        eyebrow={`Why Solar in ${d.city}`}
        title={`Solar Power for ${d.label}`}
        paragraphs={[
          d.intro,
          `Key sectors we serve here: ${d.industries.join(", ")}. We design on-grid systems for bill savings, hybrid systems with lithium batteries for backup, and solar pumps for farms — with PM Surya Ghar and PM-KUSUM subsidy support where eligible.`,
        ]}
      />
      <CardGrid
        eyebrow="Services & Solutions"
        title={`Solar Services in ${d.city}`}
        cards={SERVICES.map((s) => ({ ...s, label: `${s.label} in ${d.city}`, href: `${districtHref(d.slug)}/${s.slug}` }))}
      />
      <CardGrid
        eyebrow="Products"
        title={`Solar Products Available in ${d.city}`}
        cards={PRODUCT_CATEGORIES.map((c) => ({ label: c.label, href: productHref(c.slug), short: c.short, icon: c.icon }))}
      />
      {DISTRICT_MAPS[d.slug] && (
        <DistrictMap
          districtLabel={d.label}
          map={DISTRICT_MAPS[d.slug]}
          hrefFor={Object.fromEntries(d.localities.map((l) => [l.slug, localityHref(d.slug, l.slug)]))}
        />
      )}
      <LinkChips
        eyebrow="Areas We Cover"
        title={`Solar Installation Areas in ${d.label}`}
        links={d.localities.map((l) => ({ label: l.label, href: localityHref(d.slug, l.slug) }))}
      />
      <LinkChips
        eyebrow="Nearby"
        title="Other Districts We Serve"
        links={DISTRICTS.filter((x) => x.slug !== d.slug).map((x) => ({ label: x.label, href: districtHref(x.slug) }))}
      />
      <Contact />
      <LocalFAQ title={`Solar in ${d.city} — FAQs`} faqs={faqs} />
    </PageShell>
  );
}
