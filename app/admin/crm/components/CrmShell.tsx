"use client";

import Link from "next/link";
import {
  RiDashboardLine, RiUserSearchLine, RiKanbanView, RiAlarmLine, RiFileList3Line, RiTeamLine, RiBuilding2Line, RiArchiveLine,
  RiShoppingCartLine, RiStore2Line, RiFileTextLine, RiBillLine, RiTruckLine, RiRefund2Line, RiMoneyRupeeCircleLine, RiAwardLine,
  RiContactsBookLine, RiHistoryLine, RiSettings3Line, RiLineChartLine, RiLogoutBoxRLine, RiArrowLeftRightLine, RiPhoneLine, RiPriceTag3Line,
} from "@remixicon/react";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";
import type { User } from "../lib/types";

const UserContext = createContext<User | null>(null);

export function useCurrentUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error("useCurrentUser must be used inside the CRM shell");
  return user;
}

type NavItem = { href: string; label: string; adminOnly?: boolean; group?: string };

const NAV_ICON: Record<string, typeof RiDashboardLine> = {
  "/admin/crm": RiDashboardLine, "/admin/crm/leads": RiUserSearchLine, "/admin/crm/pipeline": RiKanbanView, "/admin/crm/follow-ups": RiAlarmLine,
  "/admin/crm/quotations": RiFileList3Line, "/admin/crm/users": RiTeamLine, "/admin/erp": RiDashboardLine, "/admin/erp/projects": RiBuilding2Line,
  "/admin/erp/inventory": RiArchiveLine, "/admin/erp/purchase/orders": RiShoppingCartLine, "/admin/erp/purchase/vendors": RiStore2Line,
  "/admin/erp/sales/quotations": RiFileTextLine, "/admin/erp/sales/proforma": RiFileList3Line, "/admin/erp/sales/invoices": RiBillLine,
  "/admin/erp/sales/challans": RiTruckLine, "/admin/erp/sales/credit-notes": RiRefund2Line, "/admin/erp/payments": RiMoneyRupeeCircleLine, "/admin/erp/reports": RiLineChartLine,
  "/admin/erp/certificates": RiAwardLine, "/admin/erp/amc": RiSettings3Line, "/admin/erp/customers": RiContactsBookLine, "/admin/erp/invoices": RiHistoryLine,
  "/admin/erp/settings": RiSettings3Line, "/admin/analytics": RiLineChartLine,
};

const CRM_NAV: NavItem[] = [
  { href: "/admin/crm", label: "Dashboard" },
  { href: "/admin/crm/leads", label: "Leads" },
  { href: "/admin/crm/pipeline", label: "Pipeline" },
  { href: "/admin/crm/follow-ups", label: "Follow-ups" },
  { href: "/admin/crm/quotations", label: "Quotations" },
  { href: "/admin/crm/users", label: "Team", adminOnly: true },
];

const ERP_NAV: NavItem[] = [
  { href: "/admin/erp", label: "Dashboard", adminOnly: true },
  { href: "/admin/erp/projects", label: "Projects" },
  { href: "/admin/erp/inventory", label: "Inventory", adminOnly: true },
  { href: "/admin/erp/purchase/orders", label: "Purchase Orders", adminOnly: true },
  { href: "/admin/erp/purchase/vendors", label: "Vendors", adminOnly: true },
  { href: "/admin/erp/sales/quotations", label: "Quotations", adminOnly: true, group: "Sales" },
  { href: "/admin/erp/sales/proforma", label: "Proforma Invoices", adminOnly: true },
  { href: "/admin/erp/sales/invoices", label: "Bills / Tax Invoices", adminOnly: true },
  { href: "/admin/erp/sales/challans", label: "Delivery Challans", adminOnly: true },
  { href: "/admin/erp/sales/credit-notes", label: "Credit Notes", adminOnly: true },
  { href: "/admin/erp/payments", label: "Payments & Receipts", adminOnly: true },
  { href: "/admin/erp/reports", label: "GST & Aging Reports", adminOnly: true },
  { href: "/admin/erp/certificates", label: "Certificates", adminOnly: true },
  { href: "/admin/erp/amc", label: "AMC Contracts", adminOnly: true },
  { href: "/admin/erp/customers", label: "Customers", adminOnly: true },
  { href: "/admin/erp/invoices", label: "Old Invoices", adminOnly: true, group: "Setup" },
  { href: "/admin/erp/settings", label: "Company Settings", adminOnly: true },
];

// The ERP shares this shell (same login, session and user context) with its own nav.
const APPS = {
  crm: { title: "Astral CRM", root: "/admin/crm", nav: CRM_NAV, switchTo: { href: "/admin/erp/projects", label: "ERP ↗" } },
  analytics: {
    title: "Astral Analytics",
    root: "/admin/analytics",
    nav: [{ href: "/admin/analytics", label: "Growth Analytics", adminOnly: true }] as NavItem[],
    switchTo: { href: "/admin/crm", label: "CRM ↗" },
  },
  erp: { title: "Astral ERP", root: "/admin/erp", nav: ERP_NAV, switchTo: { href: "/admin/crm", label: "CRM ↗" } },
};

export default function CrmShell({ children, app = "crm" }: { children: React.ReactNode; app?: keyof typeof APPS }) {
  const { title, root, nav, switchTo } = APPS[app];
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isLogin = pathname === "/admin/crm/login";

  useEffect(() => {
    if (isLogin) return;
    api<{ user: User }>("/auth/me")
      .then((r) => setUser(r.user))
      .catch(() => router.replace("/admin/crm/login"));
  }, [isLogin, router]);

  if (isLogin) return <div className="min-h-[calc(100svh-4.5rem)] bg-surface">{children}</div>;
  if (!user) return <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted">Loading…</div>;

  async function logout() {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    router.replace("/admin/crm/login");
  }

  const active = (href: string) => (href === root ? pathname === root : pathname.startsWith(href));

  return (
    <UserContext.Provider value={user}>
      <div className="min-h-[calc(100svh-4.5rem)] bg-surface lg:flex">
        <aside
          className={`${menuOpen ? "block" : "hidden"} fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-black/5 bg-white lg:sticky lg:top-[4.5rem] lg:z-0 lg:block lg:h-[calc(100svh-4.5rem)] print:hidden`}
        >
          <div className="px-5 py-6">
            <div className="font-display text-xl font-medium text-foreground">{title}</div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-xs text-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-red text-xs font-medium text-white">{user.name.slice(0, 1).toUpperCase()}</span>
              {user.name} · {user.role === "admin" ? "Admin" : "Sales"}
            </div>
          </div>
          <nav className="flex flex-col gap-1 px-3">
            {nav.filter((n) => !n.adminOnly || user.role === "admin").map((n) => {
              const Icon = NAV_ICON[n.href] ?? RiDashboardLine;
              return [
              n.group && <div key={`g-${n.group}`} className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{n.group}</div>,
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  active(n.href) ? "bg-brand-red/10 font-medium text-brand-red" : "text-foreground/80 hover:bg-surface hover:text-foreground"
                }`}
              >
                <Icon className={`h-[18px] w-[18px] shrink-0 ${active(n.href) ? "" : "text-muted"}`} />
                {n.label}
              </Link>,
            ];
            })}
          </nav>
          <div className="mt-6 border-t border-black/5 px-3 pb-6 pt-4">
            <Link href={switchTo.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-brand-red"><RiArrowLeftRightLine className="h-[18px] w-[18px]" />
              {switchTo.label}
            </Link>
            {user.role === "admin" && app !== "analytics" && (
              <Link href="/admin/analytics" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-brand-red"><RiLineChartLine className="h-[18px] w-[18px]" />
                Analytics ↗
              </Link>
            )}
            <Link href="/admin/training/calling-script" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-brand-red"><RiPhoneLine className="h-[18px] w-[18px]" />
              Calling Script ↗
            </Link>
            <Link href="/admin/pricing" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-brand-red"><RiPriceTag3Line className="h-[18px] w-[18px]" />
              Price List ↗
            </Link>
            <button onClick={logout} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-muted hover:bg-surface hover:text-brand-red">
              <RiLogoutBoxRLine className="h-[18px] w-[18px]" />
              Log out
            </button>
          </div>
        </aside>
        {menuOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMenuOpen(false)} />}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 border-b border-black/5 bg-white px-4 py-3 lg:hidden print:hidden">
            <button onClick={() => setMenuOpen(true)} className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-foreground">
              Menu
            </button>
            <span className="font-display font-medium text-foreground">{title}</span>
          </div>
          <main className="hero-rise mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </UserContext.Provider>
  );
}
