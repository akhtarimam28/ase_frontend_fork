export default function KeyBenefits({
  title,
  benefits,
}: {
  title: string;
  benefits: { value: string; label: string; desc: string }[];
}) {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-foreground">
            Key Benefits
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium text-foreground sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.label} className="text-center">
              <div className="font-display text-4xl font-medium text-brand-red sm:text-5xl">
                {b.value}
              </div>
              <div className="mt-3 text-sm font-semibold text-foreground">
                {b.label}
              </div>
              <p className="mt-2 text-xs text-slate-500">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
