import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

export type ImageCard = { label: string; href: string; short?: string; image: string };

export default function ImageCardGrid({
  eyebrow,
  title,
  cards,
  bg = "bg-white",
}: {
  eyebrow?: string;
  title?: string;
  cards: ImageCard[];
  bg?: string;
}) {
  return (
    <section className={`${bg} py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && <SectionHeading eyebrow={eyebrow} title={title} />}
        <div className={`${title ? "mt-10" : ""} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
          {cards.map((c) => (
            <Link key={c.href} href={c.href} className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:bg-surface-warm">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image src={c.image} alt={c.label} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 items-start justify-between gap-4 p-5">
                <span>
                  <span className="block font-display text-lg font-medium text-foreground group-hover:text-brand-red">{c.label}</span>
                  {c.short && <span className="mt-1 block text-sm leading-relaxed text-muted">{c.short}</span>}
                </span>
                <span className="mt-1 shrink-0 text-brand-red transition group-hover:translate-x-1" aria-hidden>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
