import type { Metadata } from "next";
import Image from "next/image";
import { RiMailFill } from "@remixicon/react";
import PageShell from "../components/PageShell";
import Contact from "../components/Contact";
import CaseStudies from "../components/CaseStudies";
import SectionHeading from "../components/SectionHeading";
import { CONTACT_INFO } from "../lib/site-structure";
import WhoWeAreHero from "./_components/WhoWeAreHero";
import CompanyOverview from "./_components/CompanyOverview";
import SolarApproach from "./_components/SolarApproach";
import MissionVisionValues from "./_components/MissionVisionValues";
import CoreValues from "./_components/CoreValues";
import WhyChooseUs from "./_components/WhyChooseUs";
import IndiaMartBadge from "./_components/IndiaMartBadge";

export const metadata: Metadata = {
  title: "About Astral Solar and Engineering | Solar Company in Ranchi, Jharkhand",
  description:
    "Astral Solar and Engineering is a solar EPC company in Ranchi, Jharkhand — our story, vision and mission, team and careers.",
  alternates: { canonical: "/about" },
};

const TEAMS = [
  { title: "Engineering & Design", desc: "Site surveys, system sizing, layouts and component selection for every project." },
  { title: "Installation", desc: "Certified technicians who install structures, panels, inverters and batteries safely." },
  { title: "Subsidy & Liaisoning", desc: "PM Surya Ghar, PM-KUSUM, DISCOM and net-metering paperwork handled end to end." },
  { title: "Service & Support", desc: "AMC, cleaning, troubleshooting and quick repairs from our Ranchi base." },
];

const CV_MAIL = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent("Job application – CV")}`;

export default function AboutPage() {
  return (
    <PageShell>
      <WhoWeAreHero />
      <CompanyOverview />
      <SolarApproach />
      <div id="vision-mission" className="scroll-mt-24">
        <MissionVisionValues />
        <CoreValues />
      </div>
      <WhyChooseUs />
      <IndiaMartBadge />

      <section id="team" className="scroll-mt-24 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="The team behind Astral Solar"
            aside="Engineers, installers and support staff working together to deliver reliable solar for Jharkhand."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-[1.1fr_2fr]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { src: "/products/showcase/inverter.webp", label: "Deye hybrid inverter" },
                { src: "/products/showcase/battery.webp", label: "Deye lithium battery" },
              ].map((m) => (
                <div key={m.src} className="relative min-h-[12rem] overflow-hidden rounded-3xl bg-[#0b0b0c]">
                  <Image src={m.src} alt={m.label} fill sizes="(min-width: 1024px) 35vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2">
              {TEAMS.map((t, i) => (
                <div key={t.title} className="bg-white p-6">
                  <span className="text-xs text-muted">(0{i + 1})</span>
                  <h3 className="mt-3 font-display text-lg font-medium text-foreground">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudies title="Moments that define our journey" />

      <section id="careers" className="scroll-mt-24 bg-white px-[var(--frame-gap)] pb-20 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#0b0b0c]">
          <Image src="/stock/site-shed-roof.webp" alt="" fill sizes="100vw" className="hero-zoom object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/20" />
          <div className="relative px-6 py-16 sm:px-12 sm:py-20">
            <span className="text-sm font-medium text-[#f5d08a]">Careers</span>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,1.2rem+2.6vw,3.2rem)] font-light leading-[1.08] tracking-tight text-white">
              Build India&rsquo;s{" "}
              <span className="bg-linear-to-r from-[#ff8a5c] via-[#ffb36b] to-[#f5d08a] bg-clip-text font-medium text-transparent">solar future</span>{" "}
              with us
            </h2>
            <span className="mt-7 block h-px w-12 bg-[#f5d08a]/70" aria-hidden />
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              Engineers, technicians and sales professionals who want to grow with the solar industry — send us your CV
              and we will get in touch when a role matches your profile.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CV_MAIL}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-medium text-white transition hover:bg-brand-red-dark"
              >
                <RiMailFill size={16} aria-hidden /> Email your CV
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <span className="text-sm text-white/70">{CONTACT_INFO.email}</span>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </PageShell>
  );
}
