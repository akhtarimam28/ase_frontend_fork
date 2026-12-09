import { RiPhoneFill } from "@remixicon/react";
import CinematicHero, { HeroRule, HeroTitle, HERO_GLASS, HERO_PRIMARY } from "../CinematicHero";
import { CONTACT_INFO } from "../../lib/site-structure";

export default function SolutionHero({
  eyebrow,
  headline,
  desc,
  bullets,
  image,
}: {
  eyebrow: string;
  headline: string;
  desc: string;
  bullets: { label: string; desc: string }[];
  image?: string;
}) {
  return (
    <CinematicHero image={image ?? "/stock/site-farm.webp"}>
      <div className="max-w-3xl">
        <span className="text-sm font-medium text-[#f5d08a]">{eyebrow}</span>
        <HeroTitle text={headline} className="mt-3" />
        <HeroRule />
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{desc}</p>

        <ul className="mt-6 grid gap-x-8 gap-y-2.5 lg:grid-cols-2">
          {bullets.map((b) => (
            <li key={b.label} className="flex gap-3 text-sm text-white/75">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5d08a]" aria-hidden />
              <span><span className="font-medium text-white">{b.label}:</span> {b.desc}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className={HERO_PRIMARY}>
            Get free quote <span className="transition group-hover:translate-y-0.5">↓</span>
          </a>
          <a href={CONTACT_INFO.tel} className={HERO_GLASS}>
            <RiPhoneFill size={16} aria-hidden /> Call {CONTACT_INFO.phone}
          </a>
        </div>
      </div>
    </CinematicHero>
  );
}
