"use client";

import { useEffect, useRef, useState } from "react";
import EnquiryModal from "./EnquiryModal";
import { estimate, inr } from "../lib/solar-calc";

const MIN = 1000;
const MAX = 50000;
const SERVICES = ["On-Grid Solar System", "Hybrid Solar System", "Off-Grid Solar System", "Rooftop Solar System"];

// Animated number that eases towards its target.
function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      setV(a + (target - a) * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      from.current = target;
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return v;
}

// Bill slider → live savings, ending in a quote CTA.
export default function SavingsStrip() {
  const [bill, setBill] = useState(3000);
  const [open, setOpen] = useState(false);
  const { systemSize, monthlySavings, lifetimeSavings, subsidy } = estimate(bill);
  const kw = useCountUp(systemSize);
  const save = useCountUp(monthlySavings);
  const life = useCountUp(lifetimeSavings);
  const sub = useCountUp(subsidy);

  return (
    <div className="grid items-center gap-6 rounded-3xl border border-black/5 bg-white p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.3)] sm:p-8 lg:grid-cols-[1.1fr_1fr_auto]">
      <label className="block">
        <span className="text-sm font-bold text-brand-red">How much can you save?</span>
        <span className="mt-2 flex items-center justify-between text-sm">
          <span className="text-slate-600">Monthly electricity bill</span>
          <span className="font-display text-lg font-medium text-foreground">{inr(bill)}</span>
        </span>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={500}
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
          className="mt-3 w-full cursor-pointer accent-[var(--brand-red)]"
          aria-label="Monthly electricity bill"
        />
      </label>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
        <div className="col-span-2 rounded-2xl bg-surface-warm px-4 py-3 sm:col-span-1 lg:col-span-2">
          <div className="text-xs text-slate-500">You could save every month</div>
          <div className="font-display text-3xl font-light tracking-tight text-foreground">{inr(Math.round(save))}</div>
        </div>
        {[
          ["System size", `${kw.toFixed(1)} kW`],
          ["25-year savings", `₹${(life / 100000).toFixed(1)}L`],
          ["Subsidy*", sub > 0 ? inr(Math.round(sub)) : "—"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-surface px-4 py-3">
            <div className="text-[0.6875rem] text-slate-500">{k}</div>
            <div className="font-display text-lg font-medium text-foreground">{v}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-stretch gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
        >
          Get my free quote →
        </button>
        <p className="max-w-[14rem] text-center text-[0.6875rem] text-slate-500">*Indicative PM Surya Ghar subsidy for homes.</p>
      </div>

      {open && (
        <EnquiryModal
          service="On-Grid Solar System"
          services={SERVICES}
          onClose={() => setOpen(false)}
          defaultMessage={`Monthly bill ${inr(bill)} · suggested ${systemSize} kW system.`}
        />
      )}
    </div>
  );
}
