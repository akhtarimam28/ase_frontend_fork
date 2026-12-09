import type { Metadata } from "next";
import { abs, breadcrumbSchema, BUSINESS_ID, districtPlace, graph, JsonLd } from "../../lib/schema";
import { DISTRICTS } from "../../lib/locations-data";
import { serviceCardImage, serviceImages } from "../../lib/service-images";
import { componentImage, servedImage } from "../../lib/served-images";
import ImageCardGrid from "../../components/ImageCardGrid";
import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import Contact from "../../components/Contact";
import FAQ from "../../components/FAQ";
import SolutionHero from "../../components/solution/SolutionHero";
import KeyBenefits from "../../components/solution/KeyBenefits";
import Overview from "../../components/solution/Overview";
import Requirements from "../../components/solution/Requirements";
import IndustriesServed from "../../components/solution/IndustriesServed";
import HowItWorks from "../../components/solution/HowItWorks";
import CapacityTable from "../../components/solution/CapacityTable";
import Technology from "../../components/solution/Technology";
import FinancialROI from "../../components/solution/FinancialROI";
import ProcessSteps from "../../components/solution/ProcessSteps";
import { SERVICES } from "../../lib/site-structure";
import { DEFAULT_PROCESS, DEFAULT_REQUIREMENTS, SERVICE_CONTENT } from "../../lib/services-data";


export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = SERVICE_CONTENT[slug];
  if (!c) return {};
  return { title: c.seoTitle, description: c.seoDesc, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const c = SERVICE_CONTENT[slug];
  const service = SERVICES.find((s) => s.slug === slug);
  if (!c || !service) notFound();

  const related = SERVICES.filter((s) => s.slug !== slug && s.group === service.group).concat(
    SERVICES.filter((s) => s.group !== service.group).slice(0, 3),
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.label,
    description: c.seoDesc,
    serviceType: service.label,
    url: abs(`/services/${service.slug}`),
    image: abs(serviceImages(service.slug).hero),
    provider: { "@id": BUSINESS_ID },
    areaServed: [{ "@type": "State", name: "Jharkhand" }, ...DISTRICTS.map(districtPlace)],
  };
  const crumbs = graph(breadcrumbSchema([{ label: "Services", href: "/services" }, { label: service.label, href: `/services/${service.slug}` }]));

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <JsonLd data={crumbs} />
      <SolutionHero image={serviceImages(service.slug).hero} eyebrow={c.eyebrow} headline={c.headline} desc={c.desc} bullets={c.bullets} />
      <KeyBenefits title={`Key Benefits of ${service.label}`} benefits={c.benefits} />
      <Overview eyebrow={`${service.label} in Ranchi & Jharkhand`} title={c.headline} paragraphs={c.overview} />
      <Requirements title="What We Assess Before Installing" items={c.requirements ?? DEFAULT_REQUIREMENTS} />
      <IndustriesServed
        title="Who It's For"
        industries={c.served.map((name) => ({ name, image: servedImage(name, serviceCardImage(service.slug)) }))}
      />
      <HowItWorks image={serviceImages(service.slug).how} title={`How Does a ${service.label} Work?`} steps={c.steps} configs={c.configs} />
      {c.capacity && (
        <CapacityTable title="Choose the Right Capacity" note={c.capacityNote ?? ""} rows={c.capacity} />
      )}
      <Technology
        title="Components We Use"
        items={c.tech.map((t, i) => { const m = componentImage(t.name, i); return { ...t, image: m.src, brand: m.brand }; })}
      />
      <FinancialROI title={`${service.label} Cost, Savings & ROI`} intro={c.roiIntro} points={c.roi} image={serviceCardImage(service.slug)} />
      <ProcessSteps title="Step-by-Step Process" steps={c.process ?? DEFAULT_PROCESS} />
      <ImageCardGrid eyebrow="Explore more" title="Related Services" bg="bg-surface" cards={related.map((r) => ({ label: r.label, href: r.href, short: r.short, image: serviceCardImage(r.slug) }))} />
      <Contact />
      <FAQ />
    </PageShell>
  );
}
