import { RiMailFill, RiMapPin2Fill, RiPhoneFill, RiStore2Fill, RiWhatsappFill } from "@remixicon/react";
import CinematicHero, { HeroRule, HeroTitle, HERO_GLASS, HERO_PRIMARY } from "../components/CinematicHero";
import SectionHeading from "../components/SectionHeading";
import { CONTACT_INFO, MAPS_URL } from "../lib/site-structure";

const CHANNELS = [
  { Icon: RiPhoneFill, label: "Call us", value: CONTACT_INFO.phone, sub: CONTACT_INFO.hours, href: CONTACT_INFO.tel, cta: "Call now" },
  { Icon: RiWhatsappFill, label: "WhatsApp", value: CONTACT_INFO.phone, sub: "Send your bill photo for a free sizing", href: CONTACT_INFO.whatsappHello, cta: "Start chat", external: true },
  { Icon: RiMailFill, label: "Email", value: CONTACT_INFO.email, sub: "We reply within one working day", href: `mailto:${CONTACT_INFO.email}`, cta: "Write to us" },
  { Icon: RiMapPin2Fill, label: "Visit our office", value: CONTACT_INFO.fullAddress, sub: CONTACT_INFO.hours, href: MAPS_URL, cta: "Get directions", external: true },
  { Icon: RiStore2Fill, label: "IndiaMART", value: "Astral Solar & Engineering", sub: "TrustSEAL verified · catalogue, reviews & B2B enquiries", href: CONTACT_INFO.indiamart, cta: "View profile", external: true },
];

export default function ContactHero() {
  return (
      <CinematicHero image="/stock/site-roof.webp">
        <span className="text-sm font-medium text-[#f5d08a]">Get in Touch</span>
        <HeroTitle text="Let’s Start a Conversation" highlight="Conversation" className="mt-3" />
        <HeroRule />
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
          Connect with us for easy and cost-effective solar solutions for your home, business, or community with clean
          and reliable energy.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CONTACT_INFO.tel} className={HERO_PRIMARY}>
            <RiPhoneFill size={16} aria-hidden /> Call {CONTACT_INFO.phone}
          </a>
          <a href={CONTACT_INFO.whatsappHello} target="_blank" rel="noopener noreferrer" className={HERO_GLASS}>
            <RiWhatsappFill size={16} aria-hidden /> WhatsApp us
          </a>
        </div>
      </CinematicHero>
  );
}

/** Call / WhatsApp / email / visit cards — the alternative to the form. */
export function ContactChannels() {
  return (
      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Reach us"
            title="Talk to a solar engineer"
            aside="Call, WhatsApp, email, IndiaMART or drop by our Ranchi office — whichever is easiest for you."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map(({ Icon, label, value, sub, href, cta, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex flex-col bg-white p-6 transition hover:bg-surface-warm"
              >
                <Icon size={26} className="text-brand-red" aria-hidden />
                <span className="mt-4 text-xs text-muted">{label}</span>
                <span className="mt-1 font-display text-lg font-medium leading-snug text-foreground">{value}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{sub}</span>
                <span className="mt-5 text-sm font-medium text-brand-red">
                  {cta} <span className="inline-block transition group-hover:translate-x-1">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
  );
}
