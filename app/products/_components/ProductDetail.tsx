import Link from "next/link";
import SolarVisual from "../../components/SolarVisual";
import BrandChips from "./BrandChips";
import { SERVICES } from "../../lib/site-structure";

// Features + brands + related service block shared by category and item pages.
export default function ProductDetail({
  title,
  desc,
  features,
  brands,
  service,
  image,
}: {
  title: string;
  desc: string;
  features: string[];
  brands: string[];
  service: string;
  image?: string;
}) {
  const related = SERVICES.find((s) => s.slug === service);
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl">
          <SolarVisual variant="panels" src={image} alt={title} />
        </div>
        <div>
          <span className="text-sm text-muted">Overview</span>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-foreground sm:text-4xl">{title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{desc}</p>
          <ul className="mt-6 divide-y divide-black/5 border-y border-black/5">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 py-3 text-sm text-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-red text-[10px] text-white">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-quote" className="rounded-lg bg-brand-red px-5 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">
              Get price & quote
            </Link>
            {related && (
              <Link href={related.href} className="rounded-lg border border-black/10 px-5 py-3 text-sm font-medium text-foreground hover:border-foreground">
                {related.label} service →
              </Link>
            )}
          </div>
          <div className="mt-10">
            <BrandChips slugs={brands} />
          </div>
        </div>
      </div>
    </section>
  );
}
