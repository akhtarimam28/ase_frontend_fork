import type { QA } from "../lib/location-seo";

export default function LocalFAQ({ title, faqs }: { title: string; faqs: QA[] }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-sm text-muted">FAQ</span>
        <h2 className="mt-2 font-display text-3xl font-medium text-foreground">{title}</h2>
        <div className="mt-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-black/10 py-5">
              <summary className="cursor-pointer list-none text-sm font-medium text-foreground">{f.q}</summary>
              <p className="mt-3 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
