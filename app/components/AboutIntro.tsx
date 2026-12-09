import SolarVisual from "./SolarVisual";
import { COMPANY } from "../lib/company";

export default function AboutIntro() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <span className="text-sm text-muted">Who we are</span>
            <h2 className="mt-3 max-w-sm font-display text-3xl font-medium leading-tight text-foreground sm:text-[2.6rem]">
              Built for every scale of solar
            </h2>
          </div>
          <p className="font-display text-xl leading-snug text-foreground sm:text-[1.65rem]">
            Astral Solar and Engineering designs complete solar systems for homes, businesses and industries.{" "}
            <span className="text-muted">
              Every system is sized for real energy demand — from a 3 kW home rooftop in Ranchi to large
              plants for factories and farms across Jharkhand.
            </span>
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <SolarVisual variant="panels" src="/stock/site-roof.webp" alt="Home rooftop with solar panels" />
            <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[0.6875rem] text-foreground backdrop-blur">
              ● Solar Installation
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 text-white">
              <span className="text-[0.6875rem] text-white/80">Happy customers</span>
              <div className="font-display text-3xl font-medium">{COMPANY.customers}</div>
            </div>
          </div>

          <div className="flex aspect-[4/5] flex-col justify-between rounded-2xl bg-brand-red p-5 text-white">
            <span className="text-sm">Years of<br />Experience</span>
            <div>
              <span className="text-[0.6875rem] text-white/80">Serving since {COMPANY.since}</span>
              <div className="font-display text-5xl font-medium">{COMPANY.years}</div>
            </div>
            <span className="w-fit rounded-full border border-white/50 px-2.5 py-1 text-[0.6875rem]">● Tier-1 Brands</span>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <SolarVisual variant="field" src="/stock/site-farm.webp" alt="Solar farm under a blue sky" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-4 text-white">
              <span className="text-[0.6875rem] text-white/80">Google rating · {COMPANY.reviewCount} reviews</span>
              <div className="font-display text-3xl font-medium">{COMPANY.rating}</div>
            </div>
          </div>

          <div className="flex aspect-[4/5] flex-col justify-between rounded-2xl bg-[#c9d8e6] p-5 text-foreground">
            <span className="text-[0.6875rem] text-foreground/70">Home & business installations</span>
            <div className="font-display text-2xl font-medium leading-tight sm:text-3xl">Up to 90% bill savings.</div>
            <div className="flex items-end justify-between text-[0.6875rem]">
              <span>Customer satisfaction<br /><b className="text-sm">{COMPANY.satisfaction}</b></span>
              <span className="font-display text-2xl">25 yr</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
