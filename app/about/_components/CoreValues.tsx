import SectionHeading from "../../components/SectionHeading";

const VALUES = [
  { title: "Innovation with purpose", desc: "Smarter solar solutions built for real-world impact." },
  { title: "Transparency in every watt", desc: "Clear pricing, honest reporting and no hidden fine print." },
  { title: "Engineered for performance", desc: "Designed for long-term efficiency and reliability." },
  { title: "Sustainability beyond installation", desc: "Our commitment to clean energy outlasts the commissioning date." },
];

export default function CoreValues() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Values"
          title="The principles that power everything we build"
          aside="Our values shape how we engineer, execute and support every solar system we deliver."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <div key={v.title} className="bg-white p-6">
              <span className="text-xs text-muted">(0{i + 1})</span>
              <h3 className="mt-3 font-display text-lg font-medium text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
