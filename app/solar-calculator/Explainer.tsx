import Image from "next/image";
import { RiFlashlightLine, RiGovernmentLine, RiHome4Line, RiSettings3Line, RiSunLine } from "@remixicon/react";
import SectionHeading from "../components/SectionHeading";

const TYPES = [
  { title: "Solar rooftop calculator", desc: "How many panels fit on your roof and what they can produce." },
  { title: "Solar panel cost calculator", desc: "Estimated system cost after subsidy for your size." },
  { title: "Solar panels kWh calculator", desc: "Expected daily, monthly and yearly generation." },
  { title: "Solar calculator for home", desc: "The right on-grid or hybrid size for your household load." },
];

const FACTORS = [
  { label: "Electricity usage", Icon: RiFlashlightLine },
  { label: "Roof size & shade", Icon: RiHome4Line },
  { label: "Panel efficiency", Icon: RiSunLine },
  { label: "System type", Icon: RiSettings3Line },
  { label: "Government subsidy", Icon: RiGovernmentLine },
];

export default function Explainer() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="What is a solar calculator?"
          aside="It estimates your ideal system size, roof space and monthly savings from your current electricity usage — before you commit to anything."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-[20rem] overflow-hidden rounded-3xl bg-surface">
            <Image src="/stock/on-grid.webp" alt="Home with a rooftop solar system" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2">
            {TYPES.map((t, i) => (
              <div key={t.title} className="bg-white p-6">
                <span className="text-xs text-muted">(0{i + 1})</span>
                <h3 className="mt-3 font-display text-lg font-medium text-foreground">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mt-16 font-display text-2xl font-medium text-foreground">Factors that affect your calculation</h3>
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-3 lg:grid-cols-5">
          {FACTORS.map(({ label, Icon }) => (
            <div key={label} className="bg-white p-6">
              <Icon size={24} className="text-brand-red" aria-hidden />
              <div className="mt-4 text-sm font-medium text-foreground">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
