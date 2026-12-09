import SectionHeading from "./SectionHeading";

// From the live solarastral.com "Why Choose Astral Solar & Engineering?" section.
const REASONS = [
  { title: "Experienced EPC Team", desc: "Qualified engineers with expertise in designing and executing residential, commercial and industrial solar projects." },
  { title: "Premium Tier-1 Brands", desc: "We work with trusted brands like Waaree, Tata Power Solar, Vikram Solar, Growatt, Deye, Polycab and more." },
  { title: "Customized Solar Design", desc: "Every project is engineered around your energy consumption, roof space and future expansion needs." },
  { title: "Complete EPC Solutions", desc: "Consultation, design, procurement, installation, testing, commissioning and after-sales support under one roof." },
  { title: "Quality Installation", desc: "Industry best practices, premium components and strict quality inspections for long-term reliability." },
  { title: "Reliable After-Sales Support", desc: "AMC, preventive maintenance, system monitoring, troubleshooting and technical assistance." },
  { title: "Transparent Pricing", desc: "No hidden costs — clear quotations, accurate estimates and honest recommendations." },
  { title: "Built for Long-Term Savings", desc: "High-efficiency systems designed for decades of performance and maximum return on investment." },
];

export default function WhyChoose() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Astral"
          title="Why choose Astral Solar & Engineering?"
          aside="Engineering-led solar for homes, businesses and industry — from first survey to lifetime support."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <div key={r.title} className="bg-white p-6">
              <span className="text-xs text-muted">(0{i + 1})</span>
              <h3 className="mt-3 font-display text-lg font-medium text-foreground">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
