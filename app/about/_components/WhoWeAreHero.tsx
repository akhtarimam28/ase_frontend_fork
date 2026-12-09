import Link from "next/link";
import CinematicHero, { HeroRule, HeroTitle, HERO_GLASS, HERO_PRIMARY } from "../../components/CinematicHero";

export default function WhoWeAreHero() {
  return (
    <CinematicHero image="/stock/site-dusk.webp">
      <span className="text-sm font-medium text-[#f5d08a]">Who We Are</span>
      <HeroTitle text="Powering Tomorrow with the Infinite Energy of the Sun" highlight="Energy of the Sun" className="mt-3" />
      <HeroRule />
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
        We engineer high-performance energy installations that deliver clean, independent power across Ranchi and
        Jharkhand—find out more about Astral Solar.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/get-quote" className={HERO_PRIMARY}>
          Request a free audit <span className="transition group-hover:translate-x-1">→</span>
        </Link>
        <Link href="/projects" className={HERO_GLASS}>See our work</Link>
      </div>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        {["Tier-1 Brands", "Manufacturer Warranty", "25-Year Panel Warranty"].map((badge) => (
          <div key={badge} className="flex items-center gap-2 text-sm text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f5d08a]" aria-hidden />
            {badge}
          </div>
        ))}
      </div>
    </CinematicHero>
  );
}
