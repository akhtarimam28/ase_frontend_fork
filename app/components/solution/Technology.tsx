import Image from "next/image";
import SectionHeading from "../SectionHeading";

export default function Technology({
  title,
  items,
}: {
  title: string;
  items: { name: string; desc: string; image: string; brand?: string }[];
}) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Advanced solar infrastructure"
          title={title}
          aside="Vikram Solar panels, Deye inverters and Deye lithium batteries — Tier-1 components with manufacturer warranty."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.name} className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-warm">
                <Image src={item.image} alt={item.brand ? `${item.brand} ${item.name}` : item.name} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                {item.brand && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground">{item.brand}</span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-medium text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
