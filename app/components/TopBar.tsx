import { CONTACT_INFO, MAPS_URL } from "../lib/site-structure";

const Icon = ({ d }: { d: string }) => (
  <svg className="h-3.5 w-3.5 shrink-0 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
  </svg>
);

const PIN = "M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z";
const PHONE = "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z";
const MAIL = "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z";

export default function TopBar() {
  return (
    <div className="border-b border-black/5 bg-surface text-xs text-foreground/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 hover:text-foreground md:flex">
          <Icon d={PIN} />
          {CONTACT_INFO.address}
        </a>
        <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
          <span className="hidden text-slate-500 xl:inline">{CONTACT_INFO.hours}</span>
          <a href={CONTACT_INFO.tel} className="flex items-center gap-1.5 hover:text-foreground">
            <Icon d={PHONE} />
            {CONTACT_INFO.phone}
          </a>
          <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-1.5 hover:text-foreground">
            <Icon d={MAIL} />
            {CONTACT_INFO.email}
          </a>
        </div>
      </div>
    </div>
  );
}
