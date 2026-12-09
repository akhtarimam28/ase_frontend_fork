"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import SavingsStrip from "./SavingsStrip";
import dynamic from "next/dynamic";

// WebGL showcase is client-only and loaded on demand; the photo scene shows while it loads.
const Showcase3D = dynamic(() => import("./live3d/Showcase3D"), { ssr: false });
type TimeMode = "auto" | "sunrise" | "day" | "sunset" | "night";
import { SCENES } from "./live/scenes";
import EnquiryModal, { whatsappFor } from "./EnquiryModal";
import { CONTACT_INFO, SERVICES } from "../lib/site-structure";

const SLIDES = SCENES;

export default function SolarLiveSection() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<TimeMode>("auto");
  const [visible, setVisible] = useState(false);
  const [enquire, setEnquire] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const s = SLIDES[index];
  const href = SERVICES.find((x) => x.slug === s.slug)?.href ?? "/services";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((i: number) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
    setMode("auto");
  }, []);

  return (
    <section ref={ref} id="savings" className="bg-surface-warm py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold text-brand-red">See it live</span>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-foreground sm:text-[2.6rem]">See every solution in action</h2>
          <p className="mt-4 text-slate-600">Watch each system work through a full day — from sunrise to night.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* 3D showcase (photo scene underneath as loading / no-WebGL fallback) */}
          <div className="relative h-[22rem] overflow-hidden rounded-3xl bg-black shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] sm:h-[28rem] lg:h-[34rem]">
            {visible && <Showcase3D scene={s} mode={mode} active={visible} />}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
              <span className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur">
                {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")} · {s.title}
              </span>
              {(
                <div className="pointer-events-auto flex rounded-full bg-white/85 p-1 shadow-sm backdrop-blur" role="group" aria-label="Time of day">
                  {([["Auto", "auto", "Automatic day cycle"], ["🌅", "sunrise", "Sunrise"], ["☀", "day", "Day"], ["🌇", "sunset", "Sunset"], ["☾", "night", "Night"]] as const).map(([label, val, title]) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={mode === val}
                      title={title}
                      aria-label={title}
                      onClick={() => setMode(val)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${mode === val ? "bg-foreground text-white" : "text-foreground/70"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button type="button" aria-label="Previous solution" onClick={() => go(index - 1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white">
                ←
              </button>
              <button type="button" aria-label="Next solution" onClick={() => go(index + 1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow hover:bg-white">
                →
              </button>
            </div>
          </div>

          {/* Info + stepper */}
          <div className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.3)] sm:p-7">
            <span className="text-sm font-medium text-brand-red">{s.tag}</span>
            <h3 className="mt-1 font-display text-2xl font-medium text-foreground">{s.title}</h3>
            <ol className="mt-5 space-y-3">
              {s.steps.map((t, i) => (
                <li key={t} className="flex gap-3 text-sm text-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-medium text-white">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex gap-2">
              <a href={CONTACT_INFO.tel} className="flex-1 rounded-full bg-brand-red py-2.5 text-center text-sm font-medium text-white hover:bg-brand-red-dark">
                Call
              </a>
              <a href={whatsappFor(s.title)} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-[#25D366] py-2.5 text-center text-sm font-medium text-white hover:opacity-90">
                WhatsApp
              </a>
              <button type="button" onClick={() => setEnquire(s.title)} className="flex-1 rounded-full border border-black/10 py-2.5 text-sm font-medium text-foreground hover:border-foreground">
                Enquire
              </button>
            </div>
            <Link href={href} className="mt-3 text-xs font-medium text-slate-500 hover:text-foreground">
              Learn more about {s.title} →
            </Link>

            <div className="mt-6 border-t border-black/5 pt-5">
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 lg:grid-cols-3">
                {SLIDES.map((x, i) => (
                  <button
                    key={x.slug}
                    type="button"
                    onClick={() => go(i)}
                    className={`relative overflow-hidden rounded-lg px-2 py-2 text-left text-[0.6875rem] leading-tight transition ${i === index ? "bg-brand-red/10 font-medium text-brand-red ring-1 ring-brand-red/40" : "bg-surface text-foreground/70 hover:text-foreground"}`}
                  >
                    {x.title.replace(" System", "").replace("Solar ", "")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SavingsStrip />
        </div>
      </div>

      {enquire && <EnquiryModal service={enquire} services={SLIDES.map((x) => x.title)} onClose={() => setEnquire(null)} />}
    </section>
  );
}
