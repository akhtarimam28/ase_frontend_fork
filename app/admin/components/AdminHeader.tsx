"use client";

import { useState } from "react";
import { RiCloseLine, RiExternalLinkLine, RiLoginBoxLine, RiLogoutBoxRLine, RiMenu3Line, RiSearchLine } from "@remixicon/react";
import { useAdminUser } from "./AuthGate";
import { openPalette } from "./CommandPalette";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Same frosted bar and pill navigation as the public site header (app/components/Header.tsx).
type NavLink = { href: string; label: string; hint?: string };
export const ADMIN_GROUPS: { label: string; href?: string; items?: NavLink[] }[] = [
  { label: "Today", href: "/admin/today" },
  {
    label: "Sales",
    items: [
      { href: "/admin/crm/leads", label: "Leads", hint: "Smart inbox, calls, WhatsApp" },
      { href: "/admin/crm/pipeline", label: "Pipeline", hint: "Lead → Won board" },
      { href: "/admin/prospects", label: "Prospect finder", hint: "Businesses near any city" },
      { href: "/admin/crm/follow-ups", label: "Follow-ups" },
      { href: "/admin/reports", label: "Reports", hint: "Today / weekly / monthly" },
      { href: "/admin/market", label: "Market intelligence", hint: "News, subsidy, tenders, prices" },
      { href: "/admin/analytics", label: "Analytics", hint: "Growth & funnel" },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/admin/operations", label: "Installation & route", hint: "Checklists, serials, route planner" },
      { href: "/admin/erp/projects", label: "Projects" },
      { href: "/admin/erp/inventory", label: "Inventory" },
      { href: "/admin/erp/purchase/orders", label: "Purchase orders" },
    ],
  },
  {
    label: "Money",
    items: [
      { href: "/admin/proposal", label: "Proposal builder", hint: "2–3 options, EMI, payback → quotation" },
      { href: "/admin/accounts", label: "Accounting & GST", hint: "Receivables, expenses, profit" },
      { href: "/admin/erp/sales/quotations", label: "Quotations" },
      { href: "/admin/erp/sales/invoices", label: "Invoices" },
      { href: "/admin/erp/payments", label: "Payments" },
      { href: "/admin/pricing", label: "Price lists" },
    ],
  },
  {
    label: "Tools",
    items: [
      { href: "/admin/tools", label: "Solar toolbox", hint: "Layout, strings, cables, battery" },
      { href: "/admin/tools/bill", label: "Bill & load analysis" },
      { href: "/admin/tools/sld", label: "SLD designer" },
      { href: "/admin/training", label: "Training" },
      { href: "/admin/training/calling-script", label: "Calling script" },
    ],
  },
  { label: "AI Copilot", href: "/admin/assistant" },
];
export const ADMIN_NAV: NavLink[] = [{ href: "/admin", label: "Dashboard" }, ...ADMIN_GROUPS.flatMap((g) => (g.href ? [{ href: g.href, label: g.label }] : g.items ?? []))];

export default function AdminHeader() {
  const pathname = usePathname();
  const { user, logout } = useAdminUser();
  const [userMenu, setUserMenu] = useState(false);
  const onLogin = pathname === "/admin/crm/login";
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/5 bg-white/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/admin" className="flex shrink-0 items-center gap-3" aria-label="Admin dashboard">
          <Image src="/logo/rectangle_transparent.png" alt="Astral Solar & Engineering" width={842} height={220} priority className="h-9 w-auto sm:h-10" />
          <span className="rounded-full bg-brand-red/10 px-2.5 py-1 text-xs font-medium text-brand-red">Admin</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" onMouseLeave={() => setMenu(null)}>
          {ADMIN_GROUPS.map((g) =>
            g.href ? (
              <Link key={g.label} href={g.href} className={`rounded-full px-3.5 py-2 text-sm transition ${active(g.href) ? "bg-brand-red/10 font-medium text-brand-red" : g.label === "AI Copilot" ? "font-medium text-brand-red hover:bg-brand-red/10" : "text-foreground/80 hover:bg-surface hover:text-foreground"}`}>
                {g.label === "AI Copilot" ? "✦ " : ""}{g.label}
              </Link>
            ) : (
              <div key={g.label} className="relative" onMouseEnter={() => setMenu(g.label)}>
                <button type="button" onClick={() => setMenu(menu === g.label ? null : g.label)} className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition ${g.items!.some((i) => active(i.href)) ? "bg-brand-red/10 font-medium text-brand-red" : "text-foreground/80 hover:bg-surface hover:text-foreground"}`}>
                  {g.label} <span className="text-[10px] opacity-60">▾</span>
                </button>
                {menu === g.label && (
                  <div className="hero-rise absolute left-0 top-full z-50 w-72 pt-2">
                    <div className="rounded-2xl border border-black/5 bg-white p-2 shadow-[0_24px_40px_-16px_rgba(0,0,0,0.25)]">
                      {g.items!.map((i) => (
                        <Link key={i.href} href={i.href} onClick={() => setMenu(null)} className={`block rounded-xl px-3 py-2.5 ${active(i.href) ? "bg-brand-red/10" : "hover:bg-surface"}`}>
                          <span className={`block text-sm font-medium ${active(i.href) ? "text-brand-red" : "text-foreground"}`}>{i.label}</span>
                          {i.hint && <span className="block text-xs text-muted">{i.hint}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex h-10 items-center gap-2 rounded-full bg-surface px-3 text-sm text-muted transition hover:text-foreground sm:pr-2"
            aria-label="Search (Ctrl K)"
          >
            <RiSearchLine className="h-4 w-4" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden rounded-md border border-black/10 bg-white px-1.5 py-0.5 text-[11px] sm:inline">Ctrl K</kbd>
          </button>
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-red-dark sm:flex"
          >
            View website <RiExternalLinkLine className="h-4 w-4" />
          </Link>
          {!onLogin && (user ? (
            <div className="relative" onMouseLeave={() => setUserMenu(false)}>
              <button type="button" onClick={() => setUserMenu((v) => !v)} className="flex h-10 items-center gap-2 rounded-full bg-surface pl-1 pr-3 text-sm" aria-label="Account menu" aria-expanded={userMenu}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-sm font-semibold uppercase text-white">{user.name?.[0] ?? "?"}</span>
                <span className="hidden max-w-[8rem] truncate md:inline">{user.name}</span>
              </button>
              {userMenu && (
                <div className="absolute right-0 top-full z-50 w-60 pt-2">
                  <div className="rounded-2xl border border-black/5 bg-white p-2 shadow-[0_24px_40px_-16px_rgba(0,0,0,0.25)]">
                    <div className="px-3 py-2">
                      <div className="truncate text-sm font-semibold">{user.name}</div>
                      <div className="truncate text-xs text-muted">{user.email}</div>
                      <span className="mt-1 inline-block rounded-full bg-brand-red/10 px-2 py-0.5 text-[11px] font-medium capitalize text-brand-red">{user.role}</span>
                    </div>
                    <button type="button" onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm text-foreground hover:bg-surface hover:text-brand-red">
                      <RiLogoutBoxRLine className="h-4 w-4" /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/admin/crm/login" className="flex h-10 items-center gap-1.5 rounded-full bg-surface px-3 text-sm font-medium hover:text-brand-red">
              <RiLoginBoxLine className="h-4 w-4" /> Log in
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <RiCloseLine className="h-5 w-5" /> : <RiMenu3Line className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="hero-rise max-h-[80vh] overflow-y-auto border-t border-black/5 bg-white px-4 py-3 lg:hidden">
          {ADMIN_GROUPS.map((g) => (
            <div key={g.label} className="py-1">
              {g.href ? (
                <Link href={g.href} onClick={() => setOpen(false)} className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm ${active(g.href) ? "bg-brand-red/10 font-medium text-brand-red" : "text-foreground hover:bg-surface"}`}>
                  {g.label}<span className="text-foreground/25" aria-hidden>→</span>
                </Link>
              ) : (
                <>
                  <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{g.label}</p>
                  {g.items!.map((i) => (
                    <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ${active(i.href) ? "bg-brand-red/10 font-medium text-brand-red" : "text-foreground hover:bg-surface"}`}>
                      {i.label}<span className="text-foreground/25" aria-hidden>→</span>
                    </Link>
                  ))}
                </>
              )}
            </div>
          ))}
          <Link href="/" className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 py-3 text-sm font-medium text-white">
            View website <RiExternalLinkLine className="h-4 w-4" />
          </Link>
          {user && (
            <button type="button" onClick={logout} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-black/10 px-4 py-3 text-sm font-medium">
              <RiLogoutBoxRLine className="h-4 w-4" /> Log out ({user.name})
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
