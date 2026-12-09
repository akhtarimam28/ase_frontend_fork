import { RiBox3Line, RiChat3Line, RiEmotionHappyLine, RiRouteLine, RiShieldCheckLine, RiWallet3Line } from "@remixicon/react";
import SectionHeading from "../components/SectionHeading";

const ADVANTAGES = [
  { title: "Help at every step", desc: "From survey and design to subsidy and commissioning.", Icon: RiRouteLine },
  { title: "Free consultation", desc: "Honest sizing advice with no obligation.", Icon: RiChat3Line },
  { title: "100+ happy customers", desc: "Homes and businesses across Jharkhand.", Icon: RiEmotionHappyLine },
  { title: "3D rooftop design", desc: "See your layout and shading before installation.", Icon: RiBox3Line },
  { title: "25-yr warranty + 5-yr maintenance", desc: "Long-term protection for your investment.", Icon: RiShieldCheckLine },
  { title: "Zero-cost EMI", desc: "Go solar now and pay from your savings.", Icon: RiWallet3Line },
];

export default function Advantage() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Astral"
          title="The Astral Solar advantage"
          aside="Everything you need to go solar with confidence — under one roof."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map(({ title, desc, Icon }) => (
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
