import { CONTACT_INFO } from "../lib/site-structure";

const ITEMS = [
  {
    label: "Call Now",
    href: CONTACT_INFO.tel,
    cls: "bg-brand-red hover:bg-brand-red-dark",
    path: "M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z",
    stroke: true,
  },
  {
    label: "WhatsApp",
    href: CONTACT_INFO.whatsappHello,
    cls: "bg-[#25d366] hover:bg-[#1ebe5a]",
    path: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.82L2 22l5.42-1.42a9.9 9.9 0 004.62 1.17h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.84 14.03c-.25.7-1.45 1.33-2 1.42-.51.08-1.16.12-1.87-.12-.43-.14-.98-.33-1.69-.64-2.97-1.29-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.19.01.43-.07.68.52.25.6.84 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.07.17-.2.73-.85.93-1.14.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.13.08.75-.17 1.45z",
    external: true,
  },
];

// Rounded green side tab with WhatsApp + Call, pinned to the right edge between the top and middle of the screen.
export default function FloatingContact() {
  const items = [ITEMS[1], ITEMS[0]];
  return (
    <div className="fc-tab fixed right-0 z-40 hidden h-[11.25rem] w-14 -translate-y-1/2 flex-col lg:flex justify-center text-white" style={{ top: "30%" }}>
      {/* Angled tab with rounded corners: a filled polygon plus a same-colour round-joined stroke */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 56 180" preserveAspectRatio="none" aria-hidden>
        <path d="M7 34 L62 7 L62 173 L7 146 Z" fill="#25d366" stroke="#25d366" strokeWidth="14" strokeLinejoin="round" />
      </svg>
      {items.map((i, n) => (
        <div key={i.label} className="contents">
          {n > 0 && <span className="relative h-px bg-white/50" aria-hidden />}
          <a
            href={i.href}
            aria-label={i.label}
            title={i.label}
            {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="relative flex h-14 items-center justify-center transition hover:scale-110"
          >
            <svg className="h-7 w-7" viewBox="0 0 24 24" {...(i.stroke ? { fill: "none", stroke: "currentColor", strokeWidth: 2 } : { fill: "currentColor" })} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d={i.path} />
            </svg>
          </a>
        </div>
      ))}
    </div>
  );
}
