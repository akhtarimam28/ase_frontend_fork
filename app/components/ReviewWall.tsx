"use client";

import { useState } from "react";
import GoogleG from "./GoogleG";
import { TESTIMONIALS } from "../lib/home-data";

const INITIAL = 6;

export default function ReviewWall() {
  const [all, setAll] = useState(false);
  const shown = all ? TESTIMONIALS : TESTIMONIALS.slice(0, INITIAL);

  return (
    <>
      <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
        {shown.map((t) => (
          <figure key={t.name} className="mb-5 break-inside-avoid rounded-2xl border border-black/[0.07] bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="tracking-[0.15em] text-[#fbbc04]" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <GoogleG className="h-4 w-4" />
            </div>
            <blockquote className="mt-4 text-[0.95rem] leading-relaxed text-foreground/90">“{t.quote}”</blockquote>
            <figcaption className="mt-5 border-t border-black/[0.06] pt-4">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{t.name}</span>
                {t.detail && <span className="rounded-full bg-surface px-2.5 py-0.5 text-[0.6875rem] text-slate-600">{t.detail}</span>}
              </span>
              <span className="mt-0.5 block text-xs text-muted">Google review</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {TESTIMONIALS.length > INITIAL && (
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-foreground"
          >
            {all ? "Show fewer reviews" : `Show all ${TESTIMONIALS.length} reviews`}
          </button>
        </div>
      )}
    </>
  );
}
