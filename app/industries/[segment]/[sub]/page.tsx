import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryView from "../../IndustryView";
import { industryImage } from "../../../lib/industry-images";
import { INDUSTRIES } from "../../../lib/site-structure";
import { INDUSTRY_CONTENT } from "../../../lib/industries-data";

export function generateStaticParams() {
  return INDUSTRIES.flatMap((i) => i.subs.map((s) => ({ segment: i.slug, sub: s.slug })));
}

function find(segment: string, sub: string) {
  const industry = INDUSTRIES.find((i) => i.slug === segment);
  const item = industry?.subs.find((s) => s.slug === sub);
  return industry && item && INDUSTRY_CONTENT[sub] ? { industry, item, content: INDUSTRY_CONTENT[sub] } : null;
}

export async function generateMetadata({ params }: PageProps<"/industries/[segment]/[sub]">): Promise<Metadata> {
  const { segment, sub } = await params;
  const found = find(segment, sub);
  return found
    ? { title: found.content.seoTitle, description: found.content.seoDesc, alternates: { canonical: found.item.href } }
    : {};
}

export default async function IndustrySubPage({ params }: PageProps<"/industries/[segment]/[sub]">) {
  const { segment, sub } = await params;
  const found = find(segment, sub);
  if (!found) notFound();
  const { industry, item, content } = found;
  return (
    <IndustryView
      image={industryImage(segment, sub).hero}
      secondImage={industryImage(segment, sub).second}
      content={content}
      crumbs={[{ label: "Industries", href: "/industries" }, industry, item]}
      subs={industry.subs.filter((s) => s.slug !== sub)}
    />
  );
}
