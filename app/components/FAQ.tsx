"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQ_CATEGORIES, FAQS, type FaqCategory } from "../lib/faq-data";
import { CONTACT_INFO } from "../lib/site-structure";

// `full` shows every question with category filters (the /faqs page); otherwise a short preview.
export default function FAQ({ full = false, bg = "bg-surface" }: { full?: boolean; bg?: string }) {
  const [cat, setCat] = useState<FaqCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const list = (cat === "All" ? FAQS : FAQS.filter((f) => f.cat === cat)).slice(0, full ? undefined : 6);

  return (
    <section className={`${bg} py-20 sm:py-28`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[20rem_1fr] [&>*]:min-w-0">
          <div>
            <span className="text-sm text-muted">FAQ</span>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-foreground">
              Quick answers to questions you may have
            </h2>
            <p className="mt-6 text-sm text-muted">Can&rsquo;t find what you&rsquo;re looking for?</p>
            <a href={`mailto:${CONTACT_INFO.email}`} className="mt-1 inline-block text-sm font-medium text-brand-red">
              {CONTACT_INFO.email}
            </a>
            {!full && (
              <Link href="/faqs" className="mt-6 block w-fit rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium text-foreground hover:border-foreground">
                View all {FAQS.length} FAQs →
              </Link>
            )}
          </div>

          <div>
            <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {(["All", ...FAQ_CATEGORIES] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c);
                    setOpenIndex(0);
                  }}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition ${
                    cat === c ? "border-foreground bg-foreground text-white" : "border-black/10 text-foreground/70 hover:border-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            {list.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={faq.q} className="border-b border-black/10">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between py-5 text-left text-sm font-medium text-foreground"
                  >
                    {faq.q}
                    <span className="ml-4 text-xl text-brand-red">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && <div className="pb-5 text-sm leading-relaxed text-muted">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
