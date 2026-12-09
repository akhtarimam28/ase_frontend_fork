"use client";

import { useState } from "react";
import AdminHero from "../../components/AdminHero";
import {
  INDUSTRY_LABELS,
  SCRIPTS,
  SERVICE_LABELS,
  SUB_SECTOR_SCRIPTS,
  type Industry,
  type ScriptSection,
  type SystemType,
} from "./data";

const SERVICE_TYPES = Object.keys(SERVICE_LABELS) as SystemType[];
const INDUSTRIES = Object.keys(INDUSTRY_LABELS) as Industry[];

type ScriptBodyProps = {
  whoToTarget: string;
  keyIdea: string;
  sections: ScriptSection[];
  objections: { objection: string; response: string }[];
  qualifyingQuestions: string[];
};

function ScriptBody({ whoToTarget, keyIdea, sections, objections, qualifyingQuestions }: ScriptBodyProps) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-surface p-4">
          <h3 className="font-display text-xl font-medium text-muted">
            Kisko target karna hai
          </h3>
          <p className="mt-2 text-sm text-foreground/80">{whoToTarget}</p>
        </div>
        <div className="rounded-lg bg-surface-warm p-4">
          <h3 className="font-display text-xl font-medium text-brand-red">Key Idea</h3>
          <p className="mt-2 text-sm text-foreground/80">{keyIdea}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6">
        {sections.map((section) => (
          <div
            key={section.heading}
            className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
          >
            <h3 className="font-display text-xl font-medium text-foreground">
              {section.heading}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {section.lines.map((line, idx) => (
                <li key={idx} className="flex gap-2.5 text-sm text-foreground/80">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <h3 className="font-display text-xl font-medium text-foreground">
          Qualifying Questions
        </h3>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {qualifyingQuestions.map((q, idx) => (
            <li
              key={idx}
              className="flex gap-2.5 rounded-lg bg-surface px-3 py-2.5 text-sm text-foreground/80"
            >
              <span className="font-semibold text-brand-red">{idx + 1}.</span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <h3 className="font-display text-xl font-medium text-foreground">
          Common Objections &amp; Responses
        </h3>
        <div className="mt-4 grid gap-4">
          {objections.map((item, idx) => (
            <div key={idx} className="rounded-lg border border-black/5 p-4">
              <p className="text-sm font-semibold text-brand-red">
                Lead: &ldquo;{item.objection}&rdquo;
              </p>
              <p className="mt-2 text-sm text-foreground/80">
                <span className="font-semibold text-foreground">Response: </span>
                {item.response}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function CallingScriptAdmin() {
  const [activeService, setActiveService] = useState<SystemType>("ongrid");
  const [activeIndustry, setActiveIndustry] = useState<Industry>("residential");

  const [subSectorIndustry, setSubSectorIndustry] = useState<Industry>("residential");
  const subSectorsForIndustry = SUB_SECTOR_SCRIPTS.filter((s) => s.industry === subSectorIndustry);
  const [activeSubSector, setActiveSubSector] = useState<string>(subSectorsForIndustry[0]?.sector ?? "");

  const active = SCRIPTS.find(
    (s) => s.type === activeService && s.industry === activeIndustry,
  )!;

  const activeSub = subSectorsForIndustry.find((s) => s.sector === activeSubSector);

  function handleSubSectorIndustryChange(industry: Industry) {
    setSubSectorIndustry(industry);
    const first = SUB_SECTOR_SCRIPTS.find((s) => s.industry === industry);
    setActiveSubSector(first?.sector ?? "");
  }

  return (
    <div className="min-h-screen bg-surface">
      <AdminHero
        eyebrow="Admin panel · Training"
        title="Calling script — service × industry"
        image="/services/commercial-solar-solutions.webp"
        subtitle="Har service ko Residential, Commercial aur Industrial lead ke hisaab se alag script — sales/telecalling team training ke liye. Pehle service select karo, fir industry."
      />

      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap gap-3">
          {SERVICE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveService(type)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeService === type
                  ? "bg-brand-red text-white"
                  : "border border-black/10 text-muted hover:border-brand-red"
              }`}
            >
              {SERVICE_LABELS[type]}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry}
              type="button"
              onClick={() => setActiveIndustry(industry)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition ${
                activeIndustry === industry
                  ? "bg-foreground text-white"
                  : "border border-black/5 text-muted hover:border-black/10"
              }`}
            >
              {INDUSTRY_LABELS[industry]}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-medium text-foreground">
            {active.label} — {active.industryLabel}
          </h2>
          <p className="mt-1 text-sm text-muted">{active.subtitle}</p>
        </div>

        <div className="mt-6">
          <ScriptBody
            whoToTarget={active.whoToTarget}
            keyIdea={active.keyIdea}
            sections={active.sections}
            objections={active.objections}
            qualifyingQuestions={active.qualifyingQuestions}
          />
        </div>

        {/* ───────────────────────── Sub-Sector Scripts ───────────────────────── */}
        <div className="mt-14 border-t border-black/5 pt-10">
          <h2 className="font-display text-xl font-medium text-brand-red">
            Sub-Sector Scripts
          </h2>
          <p className="mt-2 text-sm text-muted">
            Har industry ke specific sub-sector (jaise Villa, Housing Society, Farmhouse) ke liye
            generic calling script — service-specific nahi, us sector ke typical pain points aur
            pitch pe based.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry}
                type="button"
                onClick={() => handleSubSectorIndustryChange(industry)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.12em] transition ${
                  subSectorIndustry === industry
                    ? "bg-foreground text-white"
                    : "border border-black/5 text-muted hover:border-black/10"
                }`}
              >
                {INDUSTRY_LABELS[industry]}
              </button>
            ))}
          </div>

          {subSectorsForIndustry.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {subSectorsForIndustry.map((s) => (
                <button
                  key={s.sector}
                  type="button"
                  onClick={() => setActiveSubSector(s.sector)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeSubSector === s.sector
                      ? "bg-brand-red text-white"
                      : "border border-black/10 text-muted hover:border-brand-red"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-black/10 bg-white p-6 text-sm text-muted">
              {INDUSTRY_LABELS[subSectorIndustry]} sub-sector scripts coming soon.
            </div>
          )}

          {activeSub && (
            <>
              <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl font-medium text-foreground">
                  {activeSub.label}
                </h3>
                <p className="mt-1 text-sm text-muted">{activeSub.subtitle}</p>
              </div>

              <div className="mt-6">
                <ScriptBody
                  whoToTarget={activeSub.whoToTarget}
                  keyIdea={activeSub.keyIdea}
                  sections={activeSub.sections}
                  objections={activeSub.objections}
                  qualifyingQuestions={activeSub.qualifyingQuestions}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
