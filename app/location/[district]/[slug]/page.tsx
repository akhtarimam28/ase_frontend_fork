import type { Metadata } from "next";
import { serviceImages } from "../../../lib/service-images";
import { notFound } from "next/navigation";
import PageShell from "../../../components/PageShell";
import PageHero from "../../../components/PageHero";
import CardGrid from "../../../components/CardGrid";
import LinkChips from "../../../components/LinkChips";
import LocalFAQ from "../../../components/LocalFAQ";
import Overview from "../../../components/solution/Overview";
import SolutionHero from "../../../components/solution/SolutionHero";
import KeyBenefits from "../../../components/solution/KeyBenefits";
import Contact from "../../../components/Contact";
import { SERVICES } from "../../../lib/site-structure";
import { SERVICE_CONTENT } from "../../../lib/services-data";
import { PRODUCT_CATEGORIES, productHref } from "../../../lib/products-data";
import { faqSchema, locationPageSchema, localFaqs } from "../../../lib/location-seo";
import { abs, BUSINESS_ID, breadcrumbSchema, districtPlace, graph, JsonLd, placeSchema, webPageSchema } from "../../../lib/schema";
import {
  DISTRICTS,
  districtHref,
  findDistrict,
  isIndexedLocality,
  localityHref,
  placeName,
  type District,
} from "../../../lib/locations-data";

// One dynamic segment serves both /location/[district]/[service] and /location/[district]/[locality].
// Service pages carry district-specific copy and link to the full /services guide instead of
// duplicating it 24 times. Locality pages without real content are noindex.

export function generateStaticParams() {
  return DISTRICTS.flatMap((d) => [
    ...SERVICES.map((s) => ({ district: d.slug, slug: s.slug })),
    ...d.localities.map((l) => ({ district: d.slug, slug: l.slug })),
  ]);
}

function resolve(district: string, slug: string) {
  const d = findDistrict(district);
  if (!d) return null;
  const service = SERVICES.find((s) => s.slug === slug);
  if (service && SERVICE_CONTENT[slug]) return { d, service, content: SERVICE_CONTENT[slug] } as const;
  const locality = d.localities.find((l) => l.slug === slug);
  return locality ? ({ d, locality } as const) : null;
}

export async function generateMetadata({ params }: PageProps<"/location/[district]/[slug]">): Promise<Metadata> {
  const { district, slug } = await params;
  const r = resolve(district, slug);
  if (!r) return {};
  const canonical = `${districtHref(r.d.slug)}/${slug}`;
  if ("service" in r && r.service) {
    return {
      title: `${r.service.label} in ${placeName(r.d, r.d.city)}`,
      description: `${r.service.short} Installation, subsidy support and service in ${r.d.city} and across ${r.d.area}, Jharkhand.`,
      alternates: { canonical },
    };
  }
  const place = placeName(r.d, r.locality.label);
  return {
    title: `Solar Panel Installation in ${place}`,
    description: `Rooftop, hybrid and off-grid solar for homes, shops and businesses in ${place}. Free site survey, PM Surya Ghar subsidy help and local service.`,
    alternates: { canonical },
    robots: isIndexedLocality(r.locality) ? undefined : { index: false, follow: true },
  };
}

const crumbsFor = (d: District, label: string, href: string) => [
  { label: "Locations", href: "/location" },
  { label: d.label, href: districtHref(d.slug) },
  { label, href },
];

const productCards = PRODUCT_CATEGORIES.map((c) => ({ label: c.label, href: productHref(c.slug), short: c.short, icon: c.icon }));

export default async function LocationSlugPage({ params }: PageProps<"/location/[district]/[slug]">) {
  const { district, slug } = await params;
  const r = resolve(district, slug);
  if (!r) notFound();
  const { d } = r;
  const href = `${districtHref(d.slug)}/${slug}`;

  if ("service" in r && r.service) {
    const { service, content: c } = r;
    const faqs = localFaqs(d, service);
    const name = `${service.label} in ${d.city}`;
    const schema = graph(
      webPageSchema(href, name, {
        mainEntity: {
          "@type": "Service",
          "@id": `${abs(href)}#service`,
          name,
          serviceType: service.label,
          description: service.short,
          url: abs(href),
          provider: { "@id": BUSINESS_ID },
          areaServed: [districtPlace(d), placeSchema(d)],
          isRelatedTo: { "@type": "Service", name: service.label, url: abs(`/services/${service.slug}`) },
        },
      }),
      faqSchema(faqs),
      breadcrumbSchema(crumbsFor(d, service.label, href)),
    );
    return (
      <PageShell>
        <JsonLd data={schema} />
        <SolutionHero image={serviceImages(service.slug).hero} eyebrow={`${service.label} · ${d.city}`} headline={`${service.label} in ${d.city}`} desc={service.short} bullets={c.bullets} />
        <Overview
          eyebrow={`${service.label} in ${d.area}`}
          title={`${service.label} for ${d.city}`}
          paragraphs={[
            `Astral Solar installs ${service.label.toLowerCase()} across ${d.area} — from ${d.localities
              .slice(0, 4)
              .map((l) => l.label)
              .join(", ")} to the rest of the district — with site survey, design, installation and after-sales service from our Ranchi team.`,
            `${d.intro} Here, ${service.label.toLowerCase()} is most relevant for ${d.industries.slice(0, 4).join(", ").toLowerCase()}.`,
          ]}
        />
        <KeyBenefits title={`Benefits of ${service.label} in ${d.city}`} benefits={c.benefits} />
        <CardGrid
          eyebrow="Full Guide"
          title={`Learn More About ${service.label}`}
          cards={[{ ...service, label: `${service.label} — how it works, capacity & ROI` }]}
        />
        <LocalFAQ title={`${service.label} in ${d.city} — FAQs`} faqs={faqs} />
        <CardGrid
          eyebrow="Explore More"
          title={`Other Solar Services in ${d.city}`}
          cards={SERVICES.filter((s) => s.slug !== service.slug).map((s) => ({ ...s, href: `${districtHref(d.slug)}/${s.slug}` }))}
        />
        <Contact />
      </PageShell>
    );
  }

  const { locality } = r;
  const place = placeName(d, locality.label);
  const idx = d.localities.findIndex((l) => l.slug === locality.slug);
  const nearby = [...d.localities.slice(idx + 1), ...d.localities.slice(0, idx)].slice(0, 24);

  return (
    <PageShell>
      <JsonLd data={graph(locationPageSchema(d, href, `Solar Panel Installation in ${place}`, locality.label))} />
      <PageHero image="/stock/site-farm.webp"
        eyebrow={`Solar in ${locality.label}`}
        title={`Solar Panel Installation in ${place}`}
        desc={`Rooftop, hybrid and off-grid solar for homes, shops, institutions and businesses in ${locality.label}.`}
        crumbs={crumbsFor(d, locality.label, href)}
      />
      <Overview
        eyebrow={`Solar Near ${locality.label}`}
        title={`Your Local Solar Partner in ${locality.label}`}
        paragraphs={
          locality.content ?? [
            `Astral Solar serves ${locality.label} with free site surveys, custom system design, installation and maintenance — on-grid for bill savings, hybrid with lithium backup for power cuts, and solar pumps for farms, including PM Surya Ghar subsidy and net-metering paperwork.`,
          ]
        }
      />
      <CardGrid
        eyebrow="Services & Solutions"
        title={`Solar Services in ${locality.label}`}
        cards={SERVICES.map((s) => ({ ...s, href: `${districtHref(d.slug)}/${s.slug}` }))}
      />
      <CardGrid eyebrow="Products" title={`Solar Products for ${locality.label}`} cards={productCards} />
      <LinkChips eyebrow="Nearby Areas" title={`Solar Near ${locality.label}`} links={nearby.map((l) => ({ label: l.label, href: localityHref(d.slug, l.slug) }))} />
      <Contact />
    </PageShell>
  );
}
