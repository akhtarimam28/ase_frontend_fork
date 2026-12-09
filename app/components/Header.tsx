"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowDownSLine, RiCloseLine, RiMailFill, RiMenu3Line, RiPhoneFill, RiTimeLine, RiWhatsappFill } from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_INFO, NAV, QUOTE_LINK, SERVICE_GROUPS, SERVICES } from "../lib/site-structure";

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="Astral Solar & Engineering home">
      <Image
        src="/logo/rectangle_transparent.png"
        alt="Astral Solar & Engineering"
        width={842}
        height={220}
        priority
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}

const Chevron = () => (
  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

// Promo photo shown inside each mega menu (free Unsplash / public-domain images).
const MENU_IMAGE: Record<string, string> = {
  About: "/stock/menu-about.webp",
  Services: "/stock/menu-services.webp",
  Products: "/stock/menu-products.webp",
  Industries: "/stock/menu-industries.webp",
};

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeRef = useRef<HTMLButtonElement>(null);

  // Drawer: close on route change, Esc, lock page scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="relative w-full border-b border-black/5 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((link) => (
            <div
              key={link.href}
              // hover area reaches the header's bottom edge, so moving into the panel keeps it open
              className="-my-4 py-4"
              onMouseEnter={() => link.children && setOpenDropdown(link.label)}
              onMouseLeave={() => link.children && setOpenDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm transition ${
                  isActive(link.href) ? "bg-black/5 font-medium text-foreground" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link.label}
                {link.children && <Chevron />}
              </Link>

              {link.children && openDropdown === link.label && (
                // Full-width panel: positioned against the <header>, so it spans 100vw
                <div className="hero-rise absolute inset-x-0 top-full z-50 border-t border-black/5 bg-white shadow-[0_24px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="mx-auto grid max-w-7xl grid-cols-[1fr_18rem] gap-8 px-4 py-8 sm:px-6 lg:px-8">
                    {link.mega ? (
                      <div className="grid grid-cols-3 gap-6">
                        {SERVICE_GROUPS.map((g) => (
                          <div key={g.group}>
                            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{g.label}</div>
                            {SERVICES.filter((s) => s.group === g.group).map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group/item flex gap-3 rounded-xl px-2 py-2 hover:bg-surface"
                              >
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={child.icon} />
                                  </svg>
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-medium text-foreground group-hover/item:text-brand-red">{child.label}</span>
                                  <span className="line-clamp-1 text-xs text-muted">{child.short}</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div>
                        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{link.label}</div>
                        <div className="grid grid-cols-3 gap-x-6 gap-y-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-foreground hover:bg-surface hover:text-brand-red"
                            >
                              {child.label}
                              <span className="text-foreground/25" aria-hidden>→</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    {/* promo column — lead capture inside the menu */}
                    <div className="relative flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
                      <Image src={MENU_IMAGE[link.label] ?? MENU_IMAGE.Services} alt="" fill sizes="18rem" className="object-cover" />
                      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent" />
                      <div className="relative">
                        <div className="font-display text-lg font-medium leading-tight">Free site survey</div>
                        <p className="mt-1 text-xs text-white/75">Get an honest recommendation and quote within 48 hours.</p>
                        <div className="mt-3 flex gap-2">
                          <Link href={QUOTE_LINK.href} className="rounded-full bg-brand-red px-4 py-2 text-xs font-semibold text-white hover:bg-brand-red-dark">
                            Get Free Quote
                          </Link>
                          <a href={CONTACT_INFO.tel} className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-white/25">
                            Call
                          </a>
                        </div>
                      </div>
                    </div>
                    {link.mega && (
                      <Link href="/services" className="col-span-2 flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm font-medium text-foreground hover:text-brand-red">
                        View all services <span aria-hidden>→</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href={QUOTE_LINK.href}
            className="rounded-lg bg-brand-red px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-red-dark"
          >
            {QUOTE_LINK.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-foreground lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
        >
          <RiMenu3Line size={22} />
        </button>
      </div>

    </header>

      {/* Mobile side drawer — rendered outside <header> because its backdrop-filter
          would otherwise trap position:fixed children inside the header box. */}
      <div className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute right-0 top-0 flex h-dvh w-[min(22rem,88vw)] flex-col rounded-l-3xl bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-foreground"
            >
              <RiCloseLine size={22} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-2">
            {NAV.map((link) => (
              <div key={link.href} className="border-b border-black/5">
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex-1 py-3.5 text-base ${isActive(link.href) ? "font-semibold text-brand-red" : "text-foreground"}`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <button
                      type="button"
                      aria-label={`Show ${link.label} links`}
                      aria-expanded={mobileSection === link.label}
                      onClick={() => setMobileSection((s) => (s === link.label ? null : link.label))}
                      className="flex h-10 w-10 items-center justify-center text-muted"
                    >
                      <RiArrowDownSLine size={20} className={`transition ${mobileSection === link.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {link.children && mobileSection === link.label && (
                  <div className="mb-3 grid gap-0.5 pl-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-2 py-2 text-sm text-muted hover:bg-surface hover:text-brand-red"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="space-y-3 border-t border-black/5 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
            <Link
              href={QUOTE_LINK.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-brand-red py-3 text-center text-sm font-semibold text-white"
            >
              Get Free Quote
            </Link>
            <div className="space-y-1.5 text-xs text-muted">
              <a href={CONTACT_INFO.tel} className="flex items-center gap-2 hover:text-foreground">
                <RiPhoneFill size={14} className="text-brand-red" /> {CONTACT_INFO.phone}
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 break-all hover:text-foreground">
                <RiMailFill size={14} className="text-brand-red" /> {CONTACT_INFO.email}
              </a>
              <span className="flex items-center gap-2">
                <RiTimeLine size={14} className="text-brand-red" /> {CONTACT_INFO.hours}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* App-style action bar (mobile/tablet) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5">
          <a href={CONTACT_INFO.tel} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-red text-sm font-semibold text-white active:scale-[0.98]">
            <RiPhoneFill size={18} /> Call Now
          </a>
          <a
            href={CONTACT_INFO.whatsappHello}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white active:scale-[0.98]"
          >
            <RiWhatsappFill size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
