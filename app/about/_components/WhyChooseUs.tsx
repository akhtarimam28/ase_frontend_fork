import { RiEyeLine, RiLineChartLine, RiSettings3Line, RiShieldCheckLine, RiToolsLine } from "@remixicon/react";
import SectionHeading from "../../components/SectionHeading";

const REASONS = [
  { title: "Tailored for your energy needs", desc: "Designed around your site, consumption pattern and long-term goals — never one-size-fits-all.", Icon: RiSettings3Line },
  { title: "Execution without compromise", desc: "Trained Astral teams with full accountability and quality control at every stage.", Icon: RiToolsLine },
  { title: "Protection beyond installation", desc: "Monitoring, preventive maintenance and AMC support for long-term uptime.", Icon: RiShieldCheckLine },
  { title: "Visibility at every stage", desc: "Milestones, performance and output tracked and documented transparently.", Icon: RiEyeLine },
  { title: "Built for returns", desc: "Every design and component choice maximises lifecycle efficiency and ROI.", Icon: RiLineChartLine },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Astral"
          title="This is where Astral Solar changes the game"
          aside="Expert engineering, seamless execution and long-term performance assurance — for homes, businesses and industry."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map(({ title, desc, Icon }) => (
            <div key={title} className="bg-white p-6">
              <Icon size={26} className="text-brand-red" aria-hidden />
              <h3 className="mt-4 font-display text-lg font-medium text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
