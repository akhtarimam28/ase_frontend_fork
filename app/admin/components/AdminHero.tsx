import Image from "next/image";

/** Compact version of the site's cinematic banner: rounded, inset, dark photo with a slow zoom. */
export default function AdminHero({
  eyebrow,
  title,
  subtitle,
  image = "/hero/plant-1.webp",
  actions,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  image?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="px-2 pt-2 print:hidden">
      <div className="relative overflow-hidden rounded-3xl bg-foreground">
        <Image src={image} alt="" fill priority sizes="100vw" className="hero-zoom object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="hero-rise relative mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            {eyebrow && <span className="w-fit rounded-full border border-white/40 px-3 py-1 text-xs text-white/85">{eyebrow}</span>}
            <h1 className="mt-4 font-display text-3xl font-medium leading-tight text-white sm:text-[2.6rem]">{title}</h1>
            {subtitle && <div className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{subtitle}</div>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
