import Link from "next/link";
import CinematicHero, { HeroRule, HeroTitle, HERO_GLASS, HERO_PRIMARY } from "./CinematicHero";
import { CONTACT_INFO } from "../lib/site-structure";
import { breadcrumbSchema, graph, JsonLd } from "../lib/schema";

export default function PageHero({
  eyebrow,
  title,
  desc,
  crumbs = [],
  image = "/stock/site-farm.webp",
  highlight,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  crumbs?: { label: string; href: string }[];
  image?: string;
  highlight?: string;
}) {
  return (
    <CinematicHero image={image}>
      {crumbs.length > 0 && <JsonLd data={graph(breadcrumbSchema(crumbs))} />}
      <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs text-white/75 backdrop-blur-md">
        <Link href="/" className="hover:text-white">Home</Link>
        {crumbs.map((c) => (
          <span key={c.href}>
            {" / "}
            <Link href={c.href} className="hover:text-white">{c.label}</Link>
          </span>
        ))}
      </nav>
      <span className="mt-6 block text-sm font-medium text-[#f5d08a]">{eyebrow}</span>
      <HeroTitle text={title} highlight={highlight} className="mt-3" />
      <HeroRule />
      {desc && <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{desc}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/get-quote" className={HERO_PRIMARY}>
          Request a free audit <span className="transition group-hover:translate-x-1">→</span>
        </Link>
        <a href={CONTACT_INFO.tel} className={HERO_GLASS}>Call {CONTACT_INFO.phone}</a>
      </div>
    </CinematicHero>
  );
}
