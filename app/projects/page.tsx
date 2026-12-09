import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import CaseStudies from "../components/CaseStudies";
import SectionHeading from "../components/SectionHeading";
import Contact from "../components/Contact";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.solarastral.com";

export const metadata: Metadata = {
  title: "Solar Projects in Ranchi & Jharkhand — Residential, Commercial, Industrial",
  description:
    "See rooftop, commercial, industrial, solar pumping and government solar projects installed by Astral Solar and Engineering across Ranchi and Jharkhand.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Solar Projects in Ranchi & Jharkhand",
    description: "Real solar installations by Astral Solar — homes, businesses, factories, farms and public projects.",
    url: "/projects",
    images: ["/stock/site-farm-aerial.webp"],
  },
};

const SECTORS = [
  {
    id: "residential",
    image: "/stock/on-grid.webp",
    title: "Residential rooftop solar projects in Ranchi",
    desc: "1–10 kW on-grid and hybrid rooftop systems for homes across Ranchi and Jharkhand, with PM Surya Ghar subsidy paperwork and net-metering handled end to end.",
    href: "/services/residential-solar-solutions",
    cta: "Explore residential solar",
  },
  {
    id: "commercial",
    image: "/stock/rooftop.webp",
    title: "Commercial solar for shops, offices & institutions",
    desc: "10–100 kW systems for hotels, hospitals, schools and showrooms that cut daytime grid bills and pay back in 3–4 years.",
    href: "/services/commercial-solar-solutions",
    cta: "Explore commercial solar",
  },
  {
    id: "industrial",
    image: "/stock/site-shed-roof.webp",
    title: "Industrial solar plants for factories & warehouses",
    desc: "100 kW to multi-MW rooftop and ground-mounted plants on RCC and tin-shed roofs, engineered for heavy daytime loads.",
    href: "/services/industrial-solar-solutions",
    cta: "Explore industrial solar",
  },
  {
    id: "solar-pumping",
    image: "/solutions/pumping.webp",
    title: "Solar pumping & VFD projects for farms",
    desc: "Submersible and surface solar pumps, and VFD retrofits for existing motors, with PM-KUSUM subsidy support for farmers.",
    href: "/services/solar-pumping-system",
    cta: "Explore solar pumping",
  },
  {
    id: "government",
    image: "/solutions/street-light.webp",
    title: "Government & public solar projects",
    desc: "Solar street lights, rooftop systems for public buildings and EPC work delivered to tender specifications.",
    href: "/services/epc-services",
    cta: "Explore EPC services",
  },
];

const FAQS = [
  { q: "How long does a solar installation take?", a: "Most home rooftop systems are installed in 1–3 days after the site survey. Commercial and industrial plants usually take 2–8 weeks depending on size." },
  { q: "Do you handle the subsidy and net-metering paperwork?", a: "Yes. We manage PM Surya Ghar and PM-KUSUM applications, DISCOM approvals and net-meter installation for you." },
  { q: "Which areas do you install in?", a: "We install across Ranchi and all of Jharkhand, including Jamshedpur, Dhanbad, Bokaro, Hazaribagh and Deoghar." },
  { q: "Can I see a project near me?", a: "Yes — call or WhatsApp us and we can arrange a visit to a working installation close to your location." },
];

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Solar Projects by Astral Solar and Engineering",
    url: `${BASE}/projects`,
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": `${BASE}/#business` },
    mentions: SECTORS.map((s) => ({ "@type": "Thing", name: s.title })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function ProjectsPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PageHero image="/stock/site-farm-aerial.webp"
        eyebrow="Projects"
        title="Our Solar Projects"
        highlight="Solar Projects"
        desc="Homes, businesses, factories, farms and public projects powered by Astral Solar across Ranchi and Jharkhand."
        crumbs={[{ label: "Projects", href: "/projects" }]}
      />
      <CaseStudies />

      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Projects by sector"
            title="Solar for every kind of site"
            aside="From a 3 kW home rooftop to multi-MW industrial plants — engineered, installed and supported by our own teams."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s, i) => (
              <article key={s.id} id={s.id} className="group flex scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-black/5 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                <span className="text-xs text-muted">(0{i + 1})</span>
                <h2 className="mt-3 font-display text-xl font-medium leading-snug text-foreground">{s.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                <Link href={s.href} className="mt-6 text-sm font-medium text-brand-red hover:text-brand-red-dark">
                  {s.cta} →
                </Link>
                </div>
              </article>
            ))}
            <div className="relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl bg-[#0b0b0c] p-7">
              <Image src="/stock/site-dusk.webp" alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="hero-zoom object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/20" />
              <div className="relative">
                <span className="text-sm font-medium text-[#f5d08a]">Free site survey</span>
                <p className="mt-3 font-display text-2xl font-light leading-snug text-white">Planning a solar project? Get a free site survey.</p>
                <span className="mt-5 block h-px w-10 bg-[#f5d08a]/70" aria-hidden />
              </div>
              <Link href="/get-quote" className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-medium text-white hover:bg-brand-red-dark">
                Request a free audit →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions about our projects" />
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-foreground">
                  {f.q}
                  <span className="text-xl text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </PageShell>
  );
}
