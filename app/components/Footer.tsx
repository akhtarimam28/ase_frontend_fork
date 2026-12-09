import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiFacebookFill,
  RiInstagramLine,
  RiLinkedinFill,
  RiMailFill,
  RiMapPin2Fill,
  RiPhoneFill,
  RiShieldCheckFill,
  RiStore2Fill,
  RiTwitterXFill,
  RiWhatsappFill,
  RiYoutubeFill,
  type RemixiconComponentType,
} from "@remixicon/react";
import CurrentYear from "./CurrentYear";
import { CONTACT_INFO, LEGAL_LINKS, MAPS_URL } from "../lib/site-structure";

// Only links the navbar doesn't already carry.
const LINKS = [{ label: "FAQs", href: "/faqs" }, ...LEGAL_LINKS];

const CHANNELS = [
  {
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    Icon: RiMailFill,
  },
  {
    label: "Visit us",
    value: CONTACT_INFO.fullAddress,
    href: MAPS_URL,
    ext: true,
    Icon: RiMapPin2Fill,
  },
  {
    label: "WhatsApp",
    value: "Chat with a solar expert",
    href: CONTACT_INFO.whatsappHello,
    ext: true,
    Icon: RiWhatsappFill,
  },
];

const SOCIAL_ICONS: Record<string, RemixiconComponentType> = {
  Facebook: RiFacebookFill,
  Instagram: RiInstagramLine,
  X: RiTwitterXFill,
  YouTube: RiYoutubeFill,
  LinkedIn: RiLinkedinFill,
  IndiaMART: RiStore2Fill,
};

const TILE =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-brand-red ring-1 ring-white/10 transition duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:ring-brand-red";

export default function Footer() {
  return (
    <footer className="px-[var(--frame-gap)] pb-[var(--frame-gap)]">
      <div className="w-full rounded-3xl bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-16">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-md font-display text-3xl font-medium leading-tight sm:text-4xl">
                Ready to cut your energy bill permanently?
              </h2>
              <p className="mt-3 max-w-sm text-sm text-white/70">
                Get a free energy audit and custom solar proposal — no
                commitment required.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/get-quote"
                className="rounded-lg bg-brand-red px-5 py-3 text-sm font-medium text-white hover:bg-brand-red-dark"
              >
                Request a free audit
              </Link>
              <a
                href={CONTACT_INFO.tel}
                className="rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white hover:bg-white hover:text-foreground"
              >
                Talk to an engineer
              </a>
            </div>
          </div>

          {/* Contact: phone + quick channels */}
          <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-[1.1fr_1fr]">
            <a
              href={CONTACT_INFO.tel}
              className="group flex items-center gap-5 p-7 transition hover:bg-white/[0.03] sm:p-9"
            >
              <span className={`${TILE} h-14 w-14 rounded-2xl`}>
                <RiPhoneFill size={26} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Call an engineer
                </span>
                <span className="mt-1.5 block whitespace-nowrap font-display text-[1.65rem] font-medium leading-none tracking-tight text-white transition group-hover:text-brand-red sm:text-4xl">
                  {CONTACT_INFO.phone}
                </span>
                <span className="mt-2.5 flex items-center gap-1.5 text-sm text-white/55">
                  {CONTACT_INFO.hours}
                  <RiArrowRightLine
                    size={14}
                    className="transition group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden
                  />
                </span>
              </span>
            </a>
            <div className="grid divide-y divide-white/10 border-t border-white/10 lg:border-l lg:border-t-0">
              {CHANNELS.map(({ label, value, href, ext, Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(ext
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-4 px-7 py-5 transition hover:bg-white/[0.03]"
                >
                  <span className={TILE}>
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/45">
                      {label}
                    </span>
                    <span className="mt-1 line-clamp-2 text-sm leading-snug text-white/90">
                      {value}
                    </span>
                  </span>
                  <RiArrowRightUpLine
                    size={18}
                    className="shrink-0 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <span className="inline-block shrink-0 self-start rounded-xl bg-white px-3 py-2 sm:self-auto">
                <Image
                  src="/logo/rectangle_transparent.png"
                  alt="Astral Solar & Engineering"
                  width={842}
                  height={220}
                  className="h-10 w-auto"
                />
              </span>
              <p className="max-w-md text-sm leading-relaxed text-white/70">
                Residential, commercial and industrial solar specialists based
                in {CONTACT_INFO.city}, serving all of {CONTACT_INFO.region}{" "}
                since 2019.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <div className="flex gap-2">
                {CONTACT_INFO.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-brand-red hover:text-white hover:ring-brand-red"
                  >
                    {(() => {
                      const S = SOCIAL_ICONS[s.label];
                      return S ? <S size={18} /> : s.label[0];
                    })()}
                  </a>
                ))}
              </div>
              <a
                href={CONTACT_INFO.indiamart}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 ring-1 ring-white/10 transition hover:text-white hover:ring-brand-red md:self-end"
              >
                <RiShieldCheckFill size={14} className="text-brand-red" aria-hidden />
                TrustSEAL Verified on IndiaMART
                <RiArrowRightUpLine size={14} className="text-white/40" aria-hidden />
              </a>
              <nav
                aria-label="Help & legal"
                className="flex flex-wrap gap-2 md:justify-end"
              >
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-full bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/70 ring-1 ring-white/10 transition hover:text-white hover:ring-brand-red"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="flex flex-col items-center gap-2 py-6 text-xs text-white/45 md:flex-row md:justify-between">
              <span>
                © <CurrentYear /> Astral Solar and Engineering. All rights
                reserved.
              </span>
              <span>
                Designed &amp; Developed by{" "}
                <a
                  href="https://quadrexlabs.com/"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-white/80 hover:text-brand-red"
                >
                  Quadrex Labs
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
