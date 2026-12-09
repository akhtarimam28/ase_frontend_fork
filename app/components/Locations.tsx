"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { JH_DISTRICTS, JH_VIEWBOX } from "../lib/jharkhand-map";
import { districtHref } from "../lib/locations-data";

const OFFICES: Record<string, { label: string; city: string }> = {
  ranchi: { label: "Head office", city: "Ranchi" },
  "east-singhbhum": { label: "Branch", city: "Jamshedpur" },
  dhanbad: { label: "Branch", city: "Dhanbad" },
  bokaro: { label: "Branch", city: "Bokaro" },
};
const CHIPS = ["ranchi", "east-singhbhum", "dhanbad", "bokaro"];

export default function Locations({ bg = "bg-surface" }: { bg?: string } = {}) {
  const [active, setActive] = useState<string>("ranchi");
  const d = JH_DISTRICTS.find((x) => x.slug === active)!;
  const office = OFFICES[active];
  const ranchi = JH_DISTRICTS.find((x) => x.slug === "ranchi")!;

  return (
    <section id="locations" className={`${bg} py-20 sm:py-28`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Where We Work" title={<>Based in Ranchi,<br />serving all of Jharkhand</>} />
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Head office in Ranchi with branches in Jamshedpur, Dhanbad and Bokaro — survey, installation and service in
            all 24 districts. Hover the map to explore.
          </p>

          <div className="mt-8 rounded-2xl border border-black/5 bg-white p-6" aria-live="polite">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs ${
                office ? "bg-brand-red text-white" : "bg-surface text-muted"
              }`}
            >
              {office ? office.label : "Service area"}
            </span>
            <p className="mt-3 font-display text-2xl font-medium text-foreground">{d.name}</p>
            <p className="mt-1 text-sm text-muted">
              {office ? `Local team in ${office.city} for surveys, installation and AMC.` : "Covered by our nearest branch — free site survey available."}
            </p>
            <Link href={districtHref(active)} className="mt-4 inline-block text-sm font-medium text-brand-red hover:text-brand-red-dark">
              Solar in {d.name} →
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {CHIPS.map((s) => (
              <Link
                key={s}
                href={districtHref(s)}
                onMouseEnter={() => setActive(s)}
                onFocus={() => setActive(s)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active === s ? "bg-foreground text-white" : "border border-black/10 bg-white text-muted hover:text-foreground"
                }`}
              >
                {OFFICES[s].city}
                {s === "ranchi" && " (HO)"}
              </Link>
            ))}
            <Link href="/location" className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-brand-red hover:text-brand-red-dark">
              All locations →
            </Link>
          </div>
        </div>

        <div className="relative">
          <style>{`.jh-d{cursor:pointer;transition:fill .2s}.jh-d:hover{fill:#ff5a36!important}`}</style>
          <svg onMouseLeave={() => setActive("ranchi")} viewBox={JH_VIEWBOX} className="h-auto w-full" role="img" aria-label="Map of Jharkhand districts">
            {JH_DISTRICTS.map((x) => {
              const on = x.slug === active;
              return (
                <Link
                  key={x.slug}
                  href={districtHref(x.slug)}
                  aria-label={`Solar in ${x.name}`}
                  onMouseEnter={() => setActive(x.slug)}
                  onFocus={() => setActive(x.slug)}
                  className="outline-none"
                >
                  <path
                    d={x.d}
                    className="jh-d"
                    style={{ fill: on ? "#ff5a36" : "#e6e2d9" }}
                    stroke="#ffffff"
                    strokeWidth={1.2}
                    strokeLinejoin="round"
                  />
                </Link>
              );
            })}
            {/* Labels for the active district and the head office pin */}
            <g pointerEvents="none">
              <circle cx={ranchi.cx} cy={ranchi.cy} r="14" fill="#ff5a36" fillOpacity={0.3}>
                <animate attributeName="r" values="6;16;6" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0;0.8" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={ranchi.cx} cy={ranchi.cy} r="5" fill="#0b0b0c" stroke="#ffffff" strokeWidth={2} />
              <g transform={`translate(${d.cx} ${d.cy - 16})`}>
                <rect x={-(d.name.length * 3.8 + 12)} y="-13" width={d.name.length * 7.6 + 24} height="24" rx="12" fill="#0b0b0c" />
                <text textAnchor="middle" y="3.5" fill="#ffffff" fontSize="11" fontWeight="500">{d.name}</text>
              </g>
            </g>
          </svg>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-foreground" /> Head office</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: "#e6e2d9" }} /> Service area</span>
          </div>
        </div>
      </div>
    </section>
  );
}
