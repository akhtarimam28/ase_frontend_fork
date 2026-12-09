import SectionHeading from "../SectionHeading";

export default function Requirements({
  title,
  items,
}: {
  title: string;
  items: { title: string; desc: string; icon: string }[];
}) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Site assessment"
          title={title}
          aside="Every system starts with a free engineering survey — so it is sized, mounted and approved right the first time."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <div key={item.title} className="group flex flex-col rounded-2xl border border-black/5 bg-surface p-6 transition hover:bg-surface-warm">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-light text-[#e0a94a]">{String(i + 1).padStart(2, "0")}</span>
                <svg className="h-6 w-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
                </svg>
              </div>
              <span className="mt-5 block h-px w-10 bg-brand-red/40 transition group-hover:w-16 group-hover:bg-brand-red" aria-hidden />
              <h3 className="mt-5 font-display text-lg font-medium text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
