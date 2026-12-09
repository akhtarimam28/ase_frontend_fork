import { RiArrowRightUpLine, RiShieldCheckFill } from "@remixicon/react";
import { CONTACT_INFO } from "../../lib/site-structure";

/** Trust strip linking to our IndiaMART supplier profile. */
export default function IndiaMartBadge() {
  return (
    <section className="bg-white pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <a
          href={CONTACT_INFO.indiamart}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-4 rounded-2xl border border-black/5 bg-surface p-6 transition hover:bg-surface-warm sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-center gap-4">
            <RiShieldCheckFill size={32} className="shrink-0 text-brand-red" aria-hidden />
            <span>
              <span className="block font-display text-lg font-medium text-foreground">
                TrustSEAL Verified supplier on IndiaMART
              </span>
              <span className="mt-1 block text-sm text-muted">
                IndiaMART has verified our business details. Browse our catalogue, read buyer reviews or send an enquiry.
              </span>
            </span>
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-brand-red">
            View our profile
            <RiArrowRightUpLine size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}
