import SectionHeading from "../SectionHeading";

export default function ProcessSteps({ title, steps }: { title: string; steps: { title: string; desc: string; icon: string }[] }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our process" title={title} aside="One team from survey to handover — with subsidy and net-metering handled for you." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="group relative flex flex-col rounded-2xl border border-black/5 bg-surface p-6 transition hover:bg-surface-warm">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b0b0c] font-display text-sm text-[#f5d08a]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-black/10" aria-hidden />
                <svg className="h-6 w-6 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={step.icon} />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-lg font-medium text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
