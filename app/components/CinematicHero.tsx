import Image from "next/image";
import type { ReactNode } from "react";

/** Dark rounded frame + slow-zoom photo + cinematic overlays — the home hero look, shared by every page banner. */
export default function CinematicHero({ image, children }: { image: string; children: ReactNode }) {
  return (
    <section className="px-[var(--frame-gap)] pt-[var(--frame-gap)]">
      <div className="relative w-full overflow-hidden rounded-3xl bg-[#0b0b0c]">
        <div className="absolute inset-0 overflow-hidden">
          <Image src={image} alt="" fill priority sizes="100vw" className="hero-zoom object-cover" />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-black/5" />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
        <div className="relative mx-auto flex min-h-[30rem] max-w-7xl items-center px-4 py-14 sm:px-6 lg:min-h-[34rem] lg:px-8 lg:py-16">
          <div className="hero-rise w-full">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Light display headline with the coral→gold gradient on the highlighted words (defaults to the last word). */
export function HeroTitle({ text, highlight, className = "" }: { text: string; highlight?: string; className?: string }) {
  let head = text;
  let hi = "";
  let tail = "";
  const at = highlight ? text.lastIndexOf(highlight) : -1;
  if (highlight && at >= 0) {
    head = text.slice(0, at);
    hi = highlight;
    tail = text.slice(at + highlight.length);
  } else {
    const m = text.match(/^(.*\s)?(\S+?)([.!?]?)$/);
    if (m) [head, hi, tail] = [m[1] ?? "", m[2], m[3]];
  }
  return (
    <h1 className={`max-w-3xl font-display text-[clamp(2.2rem,1.2rem+3.6vw,3.9rem)] font-light leading-[1.04] tracking-tight text-white ${className}`}>
      {head}
      <span className="bg-linear-to-r from-[#ff8a5c] via-[#ffb36b] to-[#f5d08a] bg-clip-text font-medium text-transparent">{hi}</span>
      {tail}
    </h1>
  );
}

export function HeroRule() {
  return <span className="mt-7 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />;
}

export const HERO_PRIMARY =
  "group inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white transition hover:bg-brand-red-dark";
export const HERO_GLASS =
  "inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-foreground";
export const HERO_FIELD =
  "w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:border-[#f5d08a]/70 focus:outline-none";
export const HERO_CARD = "rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur-md sm:p-8";
