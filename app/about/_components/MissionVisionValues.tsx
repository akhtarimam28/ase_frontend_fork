import Image from "next/image";
import SectionHeading from "../../components/SectionHeading";

const PANELS = [
  {
    title: "Our Mission",
    quote: "Building clean energy for India’s future",
    body: "Power setups that handle real daily loads without cutting out — optimised to cut utility overheads immediately and stay efficient for their entire lifecycle.",
    image: "/stock/site-farm.webp",
  },
  {
    title: "Our Vision",
    quote: "India’s most trusted solar ecosystem",
    body: "The partner every business and homeowner thinks of first — known for lifetime accountability, transparent pricing and engineering that performs as promised.",
    image: "/stock/site-cells.webp",
  },
  {
    title: "What We Believe",
    quote: "Solar is a long-term responsibility",
    body: "Every rooftop becomes a 25-year commitment. Trust is earned through consistent performance, honest reporting and standing behind our work.",
    image: "/stock/impact-3.webp",
  },
];

export default function MissionVisionValues() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Vision & Mission"
          title="Clean energy for every roof"
          aside="What drives every survey, design and installation we deliver."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PANELS.map((p) => (
            <article key={p.title} className="group relative min-h-[26rem] overflow-hidden rounded-3xl bg-[#0b0b0c]">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/45 to-black/10" />
              <div className="relative flex h-full min-h-[26rem] flex-col justify-end p-7">
                <span className="text-sm font-medium text-[#f5d08a]">{p.title}</span>
                <h3 className="mt-2 font-display text-2xl font-light leading-snug text-white">{p.quote}</h3>
                <span className="mt-5 block h-px w-10 bg-[#f5d08a]/70" aria-hidden />
                <p className="mt-4 text-sm leading-relaxed text-white/75">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
