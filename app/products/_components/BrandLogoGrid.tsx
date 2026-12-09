import Image from "next/image";
import Link from "next/link";
import { brandHref, type Brand } from "../../lib/products-data";

export default function BrandLogoGrid({ brands }: { brands: Brand[] }) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {brands.map((b) => (
          <Link key={b.slug} href={brandHref(b.slug)} className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:bg-surface-warm">
            <div className="flex h-36 items-center justify-center border-b border-black/5 bg-surface px-8">
              {b.logo ? (
                <span className="relative block h-16 w-44">
                  <Image src={b.logo} alt={`${b.label} logo`} fill sizes="176px" className="object-contain" unoptimized={b.logo.endsWith(".svg")} />
                </span>
              ) : (
                <span className="font-display text-2xl font-medium text-foreground">{b.label}</span>
              )}
            </div>
            <div className="flex flex-1 items-start justify-between gap-4 p-5">
              <span>
                <span className="block font-display text-lg font-medium text-foreground group-hover:text-brand-red">{b.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{b.short}</span>
              </span>
              <span className="mt-1 shrink-0 text-brand-red transition group-hover:translate-x-1" aria-hidden>→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
