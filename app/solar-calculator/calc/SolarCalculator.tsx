"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { RiCheckboxCircleFill } from "@remixicon/react";
import SectionHeading from "../../components/SectionHeading";
import { SERVICES, defaultsFor, type Field, type Values } from "./engine";
import { explainResult } from "./ai";

const INPUT =
  "w-full rounded-full border border-black/10 bg-white px-5 py-3 text-sm text-foreground focus:border-brand-red focus:outline-none";
const DARK_INPUT =
  "w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-[#f5d08a]/70 focus:outline-none";

function FieldInput({ f, value, onChange }: { f: Field; value: Values[string]; onChange: (v: string | number) => void }) {
  if (f.options) {
    return (
      <div className="flex flex-wrap gap-2">
        {f.options.map((o) => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              String(value) === o.value ? "bg-foreground text-white" : "border border-black/10 bg-white text-muted hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="relative">
      <input
        type="number"
        inputMode="decimal"
        value={value}
        min={f.min}
        max={f.max}
        step={f.step}
        onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        className={`${INPUT} pr-20`}
      />
      {f.unit && <span className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-xs text-muted">{f.unit}</span>}
    </div>
  );
}

export default function SolarCalculator() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [advanced, setAdvanced] = useState(false);
  const service = SERVICES.find((s) => s.id === serviceId)!;
  const [values, setValues] = useState<Record<string, Values>>(() =>
    Object.fromEntries(SERVICES.map((s) => [s.id, defaultsFor(s)])),
  );
  const v = values[serviceId];
  const result = useMemo(() => service.compute(v, advanced), [service, v, advanced]);
  const [aiText, setAiText] = useState<string | null>(null);
  const [state, submit] = useForm("mkoddvwb");

  useEffect(() => {
    let live = true;
    explainResult(serviceId, v, result).then((t) => live && setAiText(t));
    return () => {
      live = false;
    };
  }, [serviceId, v, result]);

  const visible = service.fields.filter(
    (f) => (advanced ? !f.basicOnly : !f.advanced) && (!f.when || f.when.is.includes(String(v[f.when.key]))),
  );
  const set = (key: string, val: string | number) => setValues((all) => ({ ...all, [serviceId]: { ...all[serviceId], [key]: val } }));

  return (
    <section id="calculator" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Solar Calculator"
          title="Calculate your system, cost & savings"
          aside="Pick a service, choose Basic for a quick estimate or Advanced to fine-tune every input. Based on 1 kW ≈ 4–5 units per day."
        />

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setServiceId(s.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm transition ${
                  s.id === serviceId ? "bg-brand-red text-white" : "border border-black/10 bg-white text-muted hover:text-foreground"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="inline-flex w-fit shrink-0 rounded-full border border-black/10 bg-surface p-1" role="tablist" aria-label="Calculator mode">
            {(["Basic", "Advanced"] as const).map((m) => {
              const on = (m === "Advanced") === advanced;
              return (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setAdvanced(m === "Advanced")}
                  className={`rounded-full px-5 py-2 text-sm transition ${on ? "bg-foreground text-white" : "text-muted hover:text-foreground"}`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          {/* Inputs */}
          <div className="rounded-3xl border border-black/5 bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-medium text-foreground">{service.label}</h3>
            <p className="mt-1 text-sm text-muted">{service.short}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {visible.map((f) => (
                <label key={f.key} className={f.options ? "sm:col-span-2" : ""}>
                  <span className="mb-2 block text-xs text-muted">
                    {f.label}
                    {f.advanced && <span className="ml-2 rounded-full bg-brand-red/10 px-2 py-0.5 text-[10px] text-brand-red">Advanced</span>}
                  </span>
                  <FieldInput f={f} value={v[f.key]} onChange={(val) => set(f.key, val)} />
                </label>
              ))}
            </div>
            {!advanced && (
              <button type="button" onClick={() => setAdvanced(true)} className="mt-6 text-sm font-medium text-brand-red hover:text-brand-red-dark">
                Fine-tune with Advanced →
              </button>
            )}
          </div>

          {/* Result + lead */}
          <div className="overflow-hidden rounded-3xl bg-[#0b0b0c] p-6 text-white sm:p-8 lg:sticky lg:top-28">
            <span className="text-sm font-medium text-[#f5d08a]">{result.headline.label}</span>
            <div className="mt-2 bg-linear-to-r from-[#ff8a5c] via-[#ffb36b] to-[#f5d08a] bg-clip-text font-display text-[clamp(2.4rem,1.6rem+2.5vw,3.6rem)] font-medium leading-none text-transparent">
              {result.headline.value}
            </div>
            <span className="mt-6 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
              {result.stats.map((s) => (
                <div key={s.label} className="bg-[#0b0b0c] p-4">
                  <div className="text-xs text-white/55">{s.label}</div>
                  <div className={`mt-1 font-display text-lg font-light sm:text-xl ${s.accent ? "text-[#f5d08a]" : "text-white"}`}>{s.value}</div>
                </div>
              ))}
            </div>
            {result.notes.map((n) => (
              <p key={n} className="mt-4 text-xs leading-relaxed text-white/55">{n}</p>
            ))}
            {aiText && <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-white/80">{aiText}</p>}

            <div className="mt-6 border-t border-white/10 pt-6">
              {state.succeeded ? (
                <div className="flex items-start gap-3">
                  <RiCheckboxCircleFill className="mt-0.5 shrink-0 text-[#f5d08a]" size={22} aria-hidden />
                  <div>
                    <p className="font-medium">Thank you! Your report request is in.</p>
                    <p className="mt-1 text-sm text-white/65">Our solar expert will call you within 24 hours with a detailed quote.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-3">
                  <p className="font-display text-lg font-light">Get a detailed report &amp; free site survey</p>
                  <input type="hidden" name="_subject" value={`Solar calculator lead – ${service.label}`} />
                  <input type="hidden" name="service" value={service.label} />
                  <input type="hidden" name="mode" value={advanced ? "Advanced" : "Basic"} />
                  <input type="hidden" name="inputs" value={JSON.stringify(Object.fromEntries(visible.map((f) => [f.key, v[f.key]])))} />
                  <input type="hidden" name="result" value={JSON.stringify({ [result.headline.label]: result.headline.value, ...result.summary })} />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input required name="name" placeholder="Full name" className={DARK_INPUT} />
                    <input required name="phone" type="tel" placeholder="Mobile number" pattern="[0-9+ ]{10,14}" className={DARK_INPUT} />
                    <input name="email" type="email" placeholder="Email (optional)" className={DARK_INPUT} />
                    <input name="city" placeholder="City" className={DARK_INPUT} />
                  </div>
                  <ValidationError errors={state.errors} className="text-sm text-[#ff8a5c]" />
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white transition hover:bg-brand-red-dark disabled:opacity-60"
                  >
                    {state.submitting ? "Sending…" : "Get my free report"}
                    <span className="transition group-hover:translate-x-1">→</span>
                  </button>
                  <p className="text-center text-[11px] text-white/45">Estimates only. Final sizing after a free site survey.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
