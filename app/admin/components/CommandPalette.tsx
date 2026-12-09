"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RiArrowRightLine, RiCommandLine, RiFlashlightLine, RiPriceTag3Line, RiSearchLine, RiLayoutGridLine } from "@remixicon/react";
import { useRouter } from "next/navigation";
import { DEFAULT_PRODUCTS } from "../pricing/data";
import { remember } from "./ui";
import { askCopilot } from "./CopilotDrawer";

type Cmd = { id: string; label: string; hint?: string; href: string; group: "Pages" | "Actions" | "Price lists" | "Models" };

const PAGES: Cmd[] = [
  ["Dashboard", "/admin"], ["AI Copilot", "/admin/assistant"], ["Today plan", "/admin/today"], ["Reports (today / weekly / monthly)", "/admin/reports"],
  ["Prospect finder", "/admin/prospects"], ["Market intelligence", "/admin/market"], ["Proposal builder", "/admin/proposal"], ["Accounting & GST", "/admin/accounts"], ["Installation & route planner", "/admin/operations"],
  ["Solar toolbox", "/admin/tools"], ["Bill & load analysis", "/admin/tools/bill"], ["SLD designer", "/admin/tools/sld"], ["Pricing", "/admin/pricing"], ["Training academy", "/admin/training"], ["Calling script", "/admin/training/calling-script"],
  ["CRM dashboard", "/admin/crm"], ["Leads", "/admin/crm/leads"], ["Pipeline", "/admin/crm/pipeline"], ["Follow-ups", "/admin/crm/follow-ups"], ["CRM quotations", "/admin/crm/quotations"], ["Team", "/admin/crm/users"],
  ["ERP dashboard", "/admin/erp"], ["Projects", "/admin/erp/projects"], ["Inventory", "/admin/erp/inventory"], ["Purchase orders", "/admin/erp/purchase/orders"], ["Vendors", "/admin/erp/purchase/vendors"],
  ["Sales quotations", "/admin/erp/sales/quotations"], ["Proforma invoices", "/admin/erp/sales/proforma"], ["Tax invoices", "/admin/erp/sales/invoices"], ["Delivery challans", "/admin/erp/sales/challans"], ["Credit notes", "/admin/erp/sales/credit-notes"],
  ["Payments & receipts", "/admin/erp/payments"], ["Certificates", "/admin/erp/certificates"], ["Customers", "/admin/erp/customers"], ["Company settings", "/admin/erp/settings"], ["Growth analytics", "/admin/analytics"],
].map(([label, href]) => ({ id: href, label, href, group: "Pages" as const }));

const ACTIONS: Cmd[] = [
  { id: "a-edit", label: "Edit prices", hint: "Unlock the price list", href: "/admin/pricing?edit=1", group: "Actions" },
  { id: "a-quote", label: "New sales quotation", href: "/admin/erp/sales/quotations/new", group: "Actions" },
  { id: "a-invoice", label: "New tax invoice", href: "/admin/erp/sales/invoices/new", group: "Actions" },
  { id: "a-cert", label: "New certificate", href: "/admin/erp/certificates/new", group: "Actions" },
  { id: "a-expense", label: "Add expense", href: "/admin/accounts", group: "Actions" },
  { id: "a-route", label: "Plan today's route", href: "/admin/operations", group: "Actions" },
  { id: "a-sld", label: "Draw an SLD", href: "/admin/tools/sld", group: "Actions" },
  { id: "a-site", label: "Open public website", href: "/", group: "Actions" },
];

const LINES: Cmd[] = DEFAULT_PRODUCTS.map((p) => ({ id: `l-${p.type}`, label: p.label, hint: `${p.rows.length} SKUs`, href: `/admin/pricing?line=${p.type}`, group: "Price lists" }));
const MODELS: Cmd[] = DEFAULT_PRODUCTS.flatMap((p) =>
  p.rows.map((r) => ({ id: `m-${p.type}-${r.id}`, label: `${r.inverterRating} ${r.modelNo}`.trim(), hint: p.label, href: `/admin/pricing?line=${p.type}&q=${encodeURIComponent(r.modelNo || r.inverterRating)}`, group: "Models" as const })),
);
const ALL = [...PAGES, ...ACTIONS, ...LINES, ...MODELS];
const ICON = { Pages: RiLayoutGridLine, Actions: RiFlashlightLine, "Price lists": RiPriceTag3Line, Models: RiPriceTag3Line };
export const RECENT_KEY = "astral-admin-recent-v1";

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQ("");
        setSel(0);
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => {
      setQ("");
      setSel(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("admin-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("admin-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 10);
  }, [open]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) {
      const recent = remember.get<Cmd[]>(RECENT_KEY, []).slice(0, 5).map((c) => ({ ...c, group: c.group }));
      return [...recent.map((c) => ({ ...c, id: `r-${c.id}` })), ...PAGES.slice(0, 6), ...ACTIONS.slice(0, 3)];
    }
    const ask: Cmd = { id: "ask-ai", label: `Ask Copilot: “${q.trim()}”`, hint: "AI answers with your data, prices and the web", href: "#ask", group: "Actions" };
    return [ask, ...ALL.filter((c) => words.every((w) => `${c.label} ${c.hint ?? ""}`.toLowerCase().includes(w))).slice(0, 30)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, open]);

  function go(c: Cmd) {
    setOpen(false);
    if (c.href === "#ask") return askCopilot(q.trim());
    const recent = remember.get<Cmd[]>(RECENT_KEY, []).filter((r) => r.href !== c.href);
    remember.set(RECENT_KEY, [{ ...c, id: c.id.replace(/^r-/, "") }, ...recent].slice(0, 8));
    if (c.href.startsWith("/admin/pricing") && window.location.pathname === "/admin/pricing") window.location.href = c.href;
    else router.push(c.href);
  }

  if (!open) return null;
  const groupOf = (c: Cmd) => (c.id.startsWith("r-") ? "Recent" : c.group);
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 p-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="hero-rise w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.35)]" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command palette">
        <div className="flex items-center gap-3 border-b border-black/5 px-4">
          <RiSearchLine className="h-5 w-5 text-muted" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") (e.preventDefault(), setSel((s) => Math.min(results.length - 1, s + 1)));
              if (e.key === "ArrowUp") (e.preventDefault(), setSel((s) => Math.max(0, s - 1)));
              if (e.key === "Enter" && results[sel]) go(results[sel]);
            }}
            placeholder="Search pages, price lists, models, actions…"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
          />
          <kbd className="rounded-md border border-black/10 px-1.5 py-0.5 text-xs text-muted">Esc</kbd>
        </div>
        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-4 py-10 text-center text-sm text-muted">No match for “{q}”.</li>}
          {results.map((c, i) => {
            const groupLabel = groupOf(c);
            const head = i === 0 || groupOf(results[i - 1]) !== groupLabel;
            const Icon = ICON[c.group] ?? RiArrowRightLine;
            return (
              <li key={c.id}>
                {head && <div className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{groupLabel}</div>}
                <button
                  type="button"
                  onMouseEnter={() => setSel(i)}
                  onClick={() => go(c)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${sel === i ? "bg-brand-red/10 text-brand-red" : "text-foreground"}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${sel === i ? "bg-brand-red text-white" : "bg-surface text-muted"}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{c.label}</span>
                    {c.hint && <span className="block truncate text-xs text-muted">{c.hint}</span>}
                  </span>
                  {sel === i && <RiArrowRightLine className="h-4 w-4" />}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-black/5 bg-surface px-4 py-2.5 text-xs text-muted">
          <span>↑↓ navigate</span><span>↵ open</span><span className="ml-auto flex items-center gap-1"><RiCommandLine className="h-3.5 w-3.5" />K toggle</span>
        </div>
      </div>
    </div>
  );
}

export const openPalette = () => window.dispatchEvent(new Event("admin-palette"));
