import Image from "next/image";
import Link from "next/link";
import {
  RiBattery2ChargeLine,
  RiCheckboxCircleLine,
  RiDropLine,
  RiFlashlightLine,
  RiGovernmentLine,
  RiHome4Line,
  RiMoneyRupeeCircleLine,
} from "@remixicon/react";
import SectionHeading from "../components/SectionHeading";

const ICON_RULES: [RegExp, typeof RiCheckboxCircleLine][] = [
  [/bill|saving|cost|tariff|roi|return/i, RiMoneyRupeeCircleLine],
  [/backup|cut|outage|battery|uptime|reliab/i, RiBattery2ChargeLine],
  [/subsid|scheme|kusum|policy|depreciation|tax/i, RiGovernmentLine],
  [/water|heat|pump|irrigat/i, RiDropLine],
  [/roof|space|shed|area|land/i, RiHome4Line],
  [/load|demand|power|energy|daytime/i, RiFlashlightLine],
];
const iconFor = (t: string) => ICON_RULES.find(([re]) => re.test(t))?.[1] ?? RiCheckboxCircleLine;

function imageFor(title: string) {
  if (/home|housing|residential|villa|apartment/i.test(title)) return "/stock/on-grid.webp";
  if (/industr|factor|manufactur|warehouse|mill/i.test(title)) return "/stock/site-shed-roof.webp";
  if (/commercial|business|shop|office|hotel|school|hospital/i.test(title)) return "/stock/rooftop.webp";
  return "/stock/site-ground-mount.webp";
}

export default function SectorNeeds({ title, items, image }: { title: string; items: { title: string; desc: string }[]; image?: string }) {
  const sector = title.replace(/^solar for\s+/i, "");
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch lg:px-8">
        <div className="flex flex-col">
          <SectionHeading eyebrow="What this sector needs" title={title} />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Every sector uses power differently. Here is what matters most — and what we design every system around.
          </p>
          <div className="relative mt-8 min-h-[18rem] flex-1 overflow-hidden rounded-3xl bg-[#0b0b0c]">
            <Image src={image ?? imageFor(title)} alt={title} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-5 right-5 flex items-center gap-2 truncate text-sm font-medium text-white">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5d08a]" aria-hidden />
              <span className="truncate">Built for {sector.toLowerCase()}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid flex-1 gap-4 sm:grid-cols-2">
            {items.map((n, i) => {
              const Icon = iconFor(`${n.title} ${n.desc}`);
              return (
                <div key={n.title} className="group flex flex-col rounded-2xl border border-black/5 bg-surface p-6 transition hover:bg-surface-warm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-light text-[#e0a94a]">{String(i + 1).padStart(2, "0")}</span>
                    <Icon size={26} className="text-brand-red" aria-hidden />
                  </div>
                  <span className="mt-5 block h-px w-10 bg-brand-red/40 transition group-hover:w-16 group-hover:bg-brand-red" aria-hidden />
                  <h3 className="mt-5 font-display text-xl font-medium text-foreground">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{n.desc}</p>
                </div>
              );
            })}
          </div>
          <Link
            href="/get-quote"
            className="group flex items-center justify-between gap-4 rounded-full bg-[#0b0b0c] py-3 pl-6 pr-3 text-sm text-white transition hover:bg-foreground"
          >
            <span>Not sure what you need? Get a free site survey</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-red transition group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
