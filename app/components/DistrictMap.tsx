"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import SectionHeading from "./SectionHeading";
import type { DistrictMapData, MapPoint, Tier } from "../lib/district-maps";

const TIERS: { id: Tier; label: string; hint: string }[] = [
  { id: "core", label: "City areas", hint: "under 10 km" },
  { id: "town", label: "Nearby towns", hint: "10–35 km" },
  { id: "outer", label: "Outer blocks", hint: "35 km+" },
];
// Leaflet touches `window`, so the map only renders in the browser.
const LeafletMap = dynamic(() => import("./DistrictLeaflet"), {
  ssr: false,
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-2xl bg-[#e6e2d9] sm:h-[480px]" />,
});

const fmtTime = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

export default function DistrictMap({
  districtLabel,
  map,
  hrefFor,
}: {
  districtLabel: string;
  map: DistrictMapData;
  hrefFor: Record<string, string>;
}) {
  const [active, setActive] = useState<MapPoint | null>(null);
  const [tier, setTier] = useState<Tier | "all">("all");
  const { hq, points } = map;
  const shown = points.filter((p) => tier === "all" || p.tier === tier);
  const farthest = points[points.length - 1];

  return (
    <section id="district-map" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Free Site Visit" title={<>Site visits across<br />{districtLabel}</>} />
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Book a free solar site visit anywhere in {districtLabel}. Our engineers reach {points.length}+ areas from {hq.label} — city neighbourhoods the same day, outer blocks
            {farthest ? ` up to ~${farthest.km} km away` : ""} on scheduled survey days. Hover any pin to see how far our team travels for your site visit.
          </p>

          <div className="mt-8 rounded-2xl border border-black/5 bg-white p-6" aria-live="polite">
            <span className={`inline-block rounded-full px-3 py-1 text-xs ${active ? "bg-brand-red text-white" : "bg-foreground text-white"}`}>
              {active ? TIERS.find((t) => t.id === active.tier)!.label : "District HQ"}
            </span>
            <p className="mt-3 font-display text-2xl font-medium text-foreground">{active ? active.label : hq.label}</p>
            <p className="mt-1 text-sm text-muted">
              {active
                ? active.km < 2
                  ? `In central ${hq.label} — survey usually same day.`
                  : `~${active.km} km from ${hq.label} · about ${fmtTime(active.min)} by road.`
                : `Starting point for every site visit in ${districtLabel}.`}
            </p>
            {active && (
              <Link href={hrefFor[active.slug]} className="mt-4 inline-block text-sm font-medium text-brand-red hover:text-brand-red-dark">
                Solar in {active.label} →
              </Link>
            )}
            {!active && (
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {points.filter((p) => p.km >= 2).slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <Link href={hrefFor[p.slug]} className="text-muted hover:text-brand-red">
                      {p.label} <span className="text-xs">· {p.km} km</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {[{ id: "all" as const, label: "All areas", hint: "" }, ...TIERS].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTier(t.id)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  tier === t.id ? "bg-foreground text-white" : "border border-black/10 bg-white text-muted hover:text-foreground"
                }`}
              >
                {t.label}
                {t.hint && <span className="ml-1 text-xs opacity-70">({t.hint})</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <LeafletMap map={map} shown={shown} active={active} onActive={setActive} hrefFor={hrefFor} />
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-brand-red" /> {hq.label} (HQ)</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full border border-foreground bg-white" /> City area / town</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-foreground" /> Outer block</span>
            <span>Distances are approximate road estimates.</span>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Map data © OpenStreetMap</a>
          </div>
        </div>
      </div>
    </section>
  );
}
