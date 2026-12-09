import Image from "next/image";
import { COMPANY } from "../../lib/company";

const STATS = [
  { value: COMPANY.years, label: "Years of experience" },
  { value: COMPANY.customers, label: "Happy customers" },
  { value: COMPANY.satisfaction, label: "Customer satisfaction" },
  { value: COMPANY.rating, label: `Google rating · ${COMPANY.reviewCount} reviews` },
];

export default function CompanyOverview() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-5xl font-display text-[clamp(2rem,1.1rem+3vw,3.6rem)] font-light leading-[1.08] tracking-tight text-foreground">
          We engineer solar that{" "}
          <span className="bg-linear-to-r from-[#ff5a36] via-[#ff8a3d] to-[#e0a94a] bg-clip-text font-medium text-transparent">performs</span>
          {" "}— from rooftops to utility grids.
        </h2>

        <div className="mt-10 grid gap-6 border-t border-black/10 pt-8 lg:grid-cols-12">
          <span className="text-sm text-muted lg:col-span-3">Company Overview</span>
          <p className="leading-relaxed text-muted lg:col-span-5">
            Complete solar projects for homes, factories, commercial buildings and utility grids — built from the ground
            up. No generic templates: every layout is mapped to the physical reality of your roof or land.
          </p>
          <p className="leading-relaxed text-muted lg:col-span-4">
            We partner directly with globally certified manufacturers, so every deployed watt delivers predictable,
            bankable returns.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl bg-[#0b0b0c]">
          <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image src="/stock/site-farm-aerial.webp" alt="Aerial view of a large solar farm" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
          </div>
          <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:inset-x-5 sm:bottom-5 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-black/30 p-4 sm:p-6">
                <div className="font-display text-2xl font-light text-white sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
