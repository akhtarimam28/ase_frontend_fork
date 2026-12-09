"use client";

import { useMemo, useState } from "react";

import { estimate } from "../lib/solar-calc";

export default function Calculator() {
  const [bill, setBill] = useState(2500);

  const { systemSize, monthlySavings } = useMemo(() => estimate(bill), [bill]);

  const percent = ((bill - 2500) / (50000 - 2500)) * 100;

  return (
    <section id="calculator" className="bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-brand-red/10 bg-surface-warm">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="font-display text-3xl font-medium text-foreground sm:text-4xl">
                Calculate Your
                <br />
                Solar Savings
              </h2>
              <p className="mt-4 text-sm text-slate-600">
                Enter your monthly electricity bill to see how much you could
                save with Astral Solar.
              </p>

              <div className="mt-10">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>
                    Monthly Electricity Bill{" "}
                    <span className="text-xs text-slate-500">(Unit Rate: ₹10)</span>
                  </span>
                  <span className="rounded border border-black/15 px-3 py-1 font-semibold text-foreground">
                    ₹{bill.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={2500}
                  max={50000}
                  step={500}
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="mt-4 w-full accent-brand-red"
                  style={{
                    background: `linear-gradient(to right, #e8382b ${percent}%, rgba(255,255,255,0.2) ${percent}%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>₹2,500</span>
                  <span>₹50,000</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-white p-8 sm:p-12">
              <h3 className="text-sm font-semibold text-slate-600">
                Your Estimated Savings
              </h3>
              <div className="mt-6 flex items-center justify-between border-b border-black/10 pb-4">
                <span className="text-sm text-slate-500">
                  Recommended System Size
                </span>
                <span className="font-display text-2xl font-medium text-foreground">
                  {systemSize} kW
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Approximate Monthly Savings
                </span>
                <span className="font-display text-2xl font-medium text-foreground">
                  ₹{monthlySavings.toLocaleString("en-IN")}
                </span>
              </div>

              <a
                href="/get-quote"
                className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
              >
                Get Detailed Quote
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
