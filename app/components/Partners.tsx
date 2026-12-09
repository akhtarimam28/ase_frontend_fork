import Image from "next/image";
import Link from "next/link";
import { BRANDS, brandHref, type Brand } from "../lib/products-data";
import { COMPANY } from "../lib/company";

// Highlighted partners, shown first in a larger row.
const FEATURED = ["vikram-solar", "deye", "polycab", "utl", "growatt"];

function Logo({ b, box }: { b: Brand; box: string }) {
  return b.logo ? (
    <>
      {/* Fixed box + object-contain keeps every logo the same visual size */}
      <span className={`relative block ${box}`}>
        <Image src={b.logo} alt={`${b.label} logo`} fill sizes="176px" className="object-contain" unoptimized={b.logo.endsWith(".svg")} />
      </span>
      <span className="sr-only">{b.label}</span>
    </>
  ) : (
    <span className="font-display text-lg font-semibold tracking-tight text-foreground/80">{b.label}</span>
  );
}

export default function Partners({ bg = "bg-surface" }: { bg?: string } = {}) {
  const featured = FEATURED.map((s) => BRANDS.find((b) => b.slug === s)).filter((b): b is Brand => !!b);
  const rest = BRANDS.filter((b) => !FEATURED.includes(b.slug));
  return (
    <section className={`${bg} py-16`}>
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm text-muted">Brand Portfolio</p>
        <h2 className="mt-2 font-display text-3xl font-medium text-foreground sm:text-4xl">
          Genuine Tier-1 brands, trusted by {COMPANY.customers} customers
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {featured.map((b) => (
            <Link
              key={b.slug}
              href={brandHref(b.slug)}
              title={b.label}
              className="flex h-36 items-center justify-center rounded-2xl border border-black/5 bg-white px-6 transition hover:bg-surface-warm"
            >
              <Logo b={b} box="h-16 w-44" />
            </Link>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-4 lg:grid-cols-8">
          {rest.map((b) => (
            <Link
              key={b.slug}
              href={brandHref(b.slug)}
              title={b.label}
              className="flex h-28 items-center justify-center bg-white px-6 transition hover:bg-surface-warm"
            >
              <Logo b={b} box="h-12 w-36" />
            </Link>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">100% genuine products · Manufacturer-backed warranty · Lifetime technical support</p>
      </div>
    </section>
  );
}
