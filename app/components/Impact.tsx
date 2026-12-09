"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { IMPACT } from "../lib/home-data";

export default function Impact() {
  const [open, setOpen] = useState(1);
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={<>Driving measurable impact<br />through clean energy</>}
          aside="See how solar transforms homes and businesses — reducing costs and building a sustainable future."
        />
        <div className="mt-12 border-t border-black/10">
          {IMPACT.map((item, i) => (
            <div key={item.title} className="border-b border-black/10 py-7" onMouseEnter={() => setOpen(i)}>
              <div className="grid grid-cols-[48px_1fr_auto] items-start gap-4 md:grid-cols-[1fr_2fr_auto]">
                <span className="text-xs text-muted">(0{i + 1})</span>
                <div>
                  <span className="text-xs text-muted">{item.tag}</span>
                  <h3 className="mt-1 font-display text-xl font-medium text-foreground sm:text-2xl">{item.title}</h3>
                </div>
                <Link
                  href="/get-quote"
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                    open === i ? "border-brand-red bg-brand-red text-white" : "border-black/15 text-foreground"
                  }`}
                >
                  Get free quote →
                </Link>
              </div>
              {open === i && (
                <div className="mt-6 grid gap-6 md:grid-cols-[1fr_2fr]">
                  <div className="relative hidden aspect-[4/3] max-w-[17rem] overflow-hidden rounded-xl md:block">
                    <Image src={item.img} alt={item.alt} fill sizes="272px" className="object-cover" />
                  </div>
                  <div className="pl-16 md:pl-0">
                    <div className="font-display text-6xl font-medium text-foreground sm:text-7xl">{item.value}</div>
                    <p className="mt-3 max-w-md text-sm text-muted">{item.desc}</p>
                    <Link href={item.link} className="mt-4 inline-block text-sm font-medium text-foreground underline decoration-black/20 underline-offset-4 hover:decoration-brand-red">
                      {item.linkLabel} →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
