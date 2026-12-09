import Link from "next/link";

export type Card = { label: string; href: string; short?: string; icon?: string; color?: string };

export default function CardGrid({ title, eyebrow, cards }: { title?: string; eyebrow?: string; cards: Card[] }) {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && <span className="text-sm text-muted">{eyebrow}</span>}
        {title && <h2 className="mt-2 font-display text-3xl font-medium text-foreground sm:text-4xl">{title}</h2>}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex gap-4 rounded-2xl border border-black/5 bg-surface p-5 transition hover:border-brand-red hover:bg-white hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)]"
            >
              {c.icon && (
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ background: "var(--brand-red)" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={c.icon} />
                  </svg>
                </span>
              )}
              <span>
                <span className="block font-display text-lg font-medium text-foreground">
                  {c.label}
                </span>
                {c.short && <span className="mt-1 block text-sm text-slate-600">{c.short}</span>}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
