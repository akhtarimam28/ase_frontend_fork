import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Contact from "../components/Contact";
import { CONTACT_INFO } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Downloads – Brochures & Datasheets",
  description: "Company brochure, product datasheets and subsidy guides from Astral Solar and Engineering.",
  alternates: { canonical: "/downloads" },
};

// TODO: add real files under /public/downloads and set `file` for each entry.
const DOCS: { title: string; desc: string; file?: string }[] = [
  { title: "Company Brochure", desc: "Overview of our services, process and projects." },
  { title: "PM Surya Ghar Subsidy Guide", desc: "Eligibility, documents and steps for the residential subsidy." },
  { title: "Product Datasheets", desc: "Panel, inverter and battery specifications for the brands we supply." },
  { title: "Warranty & AMC Terms", desc: "Coverage details for manufacturer warranty and our AMC plans." },
];

export default function DownloadsPage() {
  return (
    <PageShell>
      <PageHero image="/stock/site-cells.webp" eyebrow="Downloads" title="Brochures & datasheets" crumbs={[{ label: "Downloads", href: "/downloads" }]} />
      <section className="py-16">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 sm:px-6 lg:px-8">
          {DOCS.map((d) => (
            <div key={d.title} className="flex flex-col justify-between gap-4 rounded-2xl border border-black/5 bg-surface p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-medium text-foreground">{d.title}</h2>
                <p className="mt-1 text-sm text-muted">{d.desc}</p>
              </div>
              {d.file ? (
                <a href={d.file} download className="shrink-0 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark">
                  Download
                </a>
              ) : (
                <a
                  href={`${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(`Please share the ${d.title}`)}`}
                  className="shrink-0 rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium text-foreground hover:border-foreground"
                >
                  Request on WhatsApp
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </PageShell>
  );
}
