import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryView from "../IndustryView";
import { industryImage } from "../../lib/industry-images";
import { INDUSTRIES } from "../../lib/site-structure";
import { INDUSTRY_CONTENT } from "../../lib/industries-data";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ segment: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[segment]">): Promise<Metadata> {
  const { segment } = await params;
  const c = INDUSTRY_CONTENT[segment];
  return c ? { title: c.seoTitle, description: c.seoDesc, alternates: { canonical: `/industries/${segment}` } } : {};
}

export default async function IndustrySegmentPage({ params }: PageProps<"/industries/[segment]">) {
  const { segment } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === segment);
  const content = INDUSTRY_CONTENT[segment];
  if (!industry || !content) notFound();
  return (
    <IndustryView
      image={industryImage(segment).hero}
      secondImage={industryImage(segment).second}
      content={content}
      crumbs={[{ label: "Industries", href: "/industries" }, industry]}
      subs={industry.subs}
    />
  );
}
