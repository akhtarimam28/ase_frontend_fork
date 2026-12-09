import Image from "next/image";
import SectionHeading from "../SectionHeading";

export default function IndustriesServed({ title, industries }: { title: string; industries: { name: string; image: string }[] }) {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Sectors" title={title} aside="Systems we design and install for these sites across Ranchi and Jharkhand." />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((ind) => (
            <div key={ind.name} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0b0b0c]">
              <Image src={ind.image} alt={ind.name} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute bottom-3 left-4 right-4 font-display text-base font-medium text-white sm:text-lg">{ind.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
