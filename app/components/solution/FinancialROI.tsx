import Image from "next/image";
import SectionHeading from "../SectionHeading";

export default function FinancialROI({
  title,
  intro,
  points,
  image,
}: {
  title: string;
  intro: string;
  points: { label: string; value: string }[];
  image: string;
}) {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:px-8">
        <div>
          <SectionHeading eyebrow="Financial benefits" title={title} />
          <p className="mt-5 leading-relaxed text-muted">{intro}</p>
          <ul className="mt-8 border-t border-black/10">
            {points.map((p) => (
              <li key={p.label} className="grid gap-1 border-b border-black/10 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="font-display text-base font-medium text-foreground">{p.label}</span>
                <span className="text-sm leading-relaxed text-muted">{p.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-[#0b0b0c] lg:h-full">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:left-5 sm:right-auto sm:w-80">
            {[
              { v: "3–4 yrs", l: "Typical payback" },
              { v: "25 yrs", l: "System life" },
            ].map((x) => (
              <div key={x.l} className="bg-black/30 p-4">
                <div className="font-display text-2xl font-light text-white">{x.v}</div>
                <div className="mt-1 text-xs text-white/70">{x.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
