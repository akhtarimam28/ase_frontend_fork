import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CardGrid, { type Card } from "../components/CardGrid";
import Overview from "../components/solution/Overview";
import SectorNeeds from "./SectorNeeds";
import ImageCardGrid from "../components/ImageCardGrid";
import { imageForHref } from "../lib/industry-images";
import CaseStudies from "../components/CaseStudies";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import { SERVICES } from "../lib/site-structure";
import type { IndustryContent } from "../lib/industries-data";

export default function IndustryView({
  content,
  crumbs,
  subs = [],
  image = "/stock/site-shed-roof.webp",
  secondImage,
}: {
  content: IndustryContent;
  crumbs: { label: string; href: string }[];
  subs?: Card[];
  image?: string;
  secondImage?: string;
}) {
  return (
    <PageShell>
      <PageHero image={image} eyebrow="Industries" title={content.title} desc={content.desc} crumbs={crumbs} />
      <Overview eyebrow="Why Solar" title={content.title} paragraphs={content.overview} />
      <SectorNeeds title={content.title} items={content.needs} image={secondImage} />
      <CardGrid
        eyebrow="Recommended"
        title="Solutions for This Sector"
        cards={SERVICES.filter((s) => content.services.includes(s.slug))}
      />
      {subs.length > 0 && (
        <ImageCardGrid eyebrow="Sectors" title="Sectors We Serve" cards={subs.map((s) => ({ ...s, image: imageForHref(s.href) }))} />
      )}
      <CaseStudies />
      <Testimonials />
      <Contact />
      <FAQ />
    </PageShell>
  );
}
