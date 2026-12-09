import Link from "next/link";
import HeroBackdrop from "./HeroBackdrop";
import HeroCallback from "./HeroCallback";
import { CONTACT_INFO } from "../lib/site-structure";

export default function Hero() {
  return (
    <section id="top" className="px-[var(--frame-gap)] pt-[var(--frame-gap)]">
      <div className="relative min-h-[40rem] w-full overflow-hidden rounded-3xl bg-[#0b0b0c] lg:min-h-[45rem]">
        <HeroBackdrop />
        {/* Cinematic overlays: dark from the left, vignette */}
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-black/5" />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[40rem] max-w-7xl items-center px-4 py-14 sm:px-6 lg:min-h-[45rem] lg:px-8 lg:py-16">
          <div className="hero-rise">
            <h1 className="max-w-2xl font-display text-[clamp(2.4rem,1.2rem+4.2vw,4.25rem)] font-light leading-[1.02] tracking-tight text-white">
              Power your home &amp; business with{" "}
              <span className="bg-linear-to-r from-[#ff8a5c] via-[#ffb36b] to-[#f5d08a] bg-clip-text font-medium text-transparent">solar energy</span>
            </h1>

            <span className="mt-8 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              We design and install residential, commercial and industrial solar systems across {CONTACT_INFO.city} and{" "}
              {CONTACT_INFO.region} — built to last, engineered to perform.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/get-quote"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white transition hover:bg-brand-red-dark"
              >
                Request a free audit
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/solar-calculator"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-foreground"
              >
                Calculate savings
              </Link>
            </div>

            <HeroCallback />
          </div>
        </div>
      </div>
    </section>
  );
}
