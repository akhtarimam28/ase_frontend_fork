import Image from "next/image";
import {
  RiChat3Line,
  RiCheckDoubleLine,
  RiCustomerService2Line,
  RiDraftLine,
  RiFlashlightLine,
  RiMapPinLine,
  RiPencilRuler2Line,
  RiToolsLine,
} from "@remixicon/react";
import SectionHeading from "./SectionHeading";
import { PROCESS } from "../lib/home-data";

const ICONS = [RiChat3Line, RiMapPinLine, RiFlashlightLine, RiDraftLine, RiPencilRuler2Line, RiToolsLine, RiCheckDoubleLine, RiCustomerService2Line];

export default function Process() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Seamless Journey"
          title="From first audit to full power — a smarter solar rollout"
          aside="A streamlined, end-to-end process designed to minimise disruption, maximise generation and deliver long-term savings."
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => {
            const Icon = ICONS[i] ?? RiCheckDoubleLine;
            return (
              <li key={step.title} className="group relative flex flex-col rounded-2xl border border-black/5 bg-white p-6 transition hover:bg-surface-warm">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-light text-[#e0a94a]">{String(i + 1).padStart(2, "0")}</span>
                  <Icon size={24} className="text-brand-red" aria-hidden />
                </div>
                <span className="mt-5 block h-px w-10 bg-brand-red/40 transition group-hover:w-16 group-hover:bg-brand-red" aria-hidden />
                <h3 className="mt-5 font-display text-lg font-medium text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
              </li>
            );
          })}
        </ol>

        <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-3xl bg-[#0b0b0c] sm:aspect-[2/1] lg:aspect-[5/2]">
          <Image src="/stock/process.webp" alt="Solar farm at sunset" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/40 p-5 backdrop-blur-md sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:p-6">
            <span className="text-sm font-medium text-[#f5d08a]">Typical timeline</span>
            <p className="mt-1 font-display text-xl font-light text-white">From audit to handover in as little as 2–4 weeks</p>
          </div>
        </div>
      </div>
    </section>
  );
}
