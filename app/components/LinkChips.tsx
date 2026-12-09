import Link from "next/link";
import type { LinkItem } from "../lib/site-structure";

export default function LinkChips({ title, eyebrow, links }: { title?: string; eyebrow?: string; links: LinkItem[] }) {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && <span className="text-sm text-muted">{eyebrow}</span>}
        {title && <h2 className="mt-2 font-display text-3xl font-medium text-foreground sm:text-4xl">{title}</h2>}
        <ul className="mt-8 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block rounded-lg border border-black/10 bg-surface px-4 py-2 text-sm text-foreground transition hover:border-brand-red hover:text-brand-red"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
