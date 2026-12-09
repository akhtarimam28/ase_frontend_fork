import Image from "next/image";
import SectionHeading from "../../components/SectionHeading";

const STEPS = [
  { title: "Site & shadow analysis", desc: "Drone and on-site surveys map shading and local irradiance through the year." },
  { title: "Structural load study", desc: "Roof and ground loads checked so the structure lasts 25+ years." },
  { title: "Tier-1 component selection", desc: "Technology-agnostic choice of modules and inverters for your exact geometry." },
  { title: "Precision install & monitoring", desc: "Clean, certified installation with performance tracked after commissioning." },
];

export default function SolarApproach() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:px-8">
        <div>
          <SectionHeading eyebrow="Our Solar Approach" title="Engineered from the ground up, optimised for every watt" />
          <ol className="mt-10 border-t border-black/10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-black/10 py-5">
                <span className="text-xs text-muted">(0{i + 1})</span>
                <div>
                  <h3 className="font-display text-lg font-medium text-foreground">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative min-h-[28rem] overflow-hidden rounded-3xl bg-[#0b0b0c] lg:h-full">
          <Image src="/stock/site-ground-mount.webp" alt="Rows of ground-mounted solar panels" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
            {[
              { v: "40+", l: "Tier-1 manufacturers" },
              { v: "25 yr", l: "Design life" },
            ].map((x) => (
              <div key={x.l} className="bg-black/30 p-4 sm:p-6">
                <div className="font-display text-2xl font-light text-white sm:text-4xl">{x.v}</div>
                <div className="mt-1 text-xs text-white/70">{x.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
