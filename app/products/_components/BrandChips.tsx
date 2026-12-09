import Link from "next/link";
import { brandHref, findBrand } from "../../lib/products-data";

export default function BrandChips({ slugs, title = "Brands we supply" }: { slugs: string[]; title?: string }) {
  const brands = [...new Set(slugs)].map(findBrand).filter((b) => b !== undefined);
  if (!brands.length) return null;
  return (
    <div>
      <h2 className="font-display text-2xl font-medium text-foreground">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {brands.map((b) => (
          <Link
            key={b.slug}
            href={brandHref(b.slug)}
            className="rounded-full border border-black/10 px-4 py-2 text-sm text-foreground transition hover:border-brand-red hover:text-brand-red"
          >
            {b.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
