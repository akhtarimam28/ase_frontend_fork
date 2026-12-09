"use client";

import { useEffect, useState } from "react";
import { RiCheckLine, RiErrorWarningLine, RiInboxLine, RiInformationLine } from "@remixicon/react";

/* ---------- Toasts: call toast("Saved") from anywhere in the admin ---------- */
type Tone = "success" | "error" | "info";
type ToastItem = { id: number; message: string; tone: Tone };
const EVENT = "admin-toast";

export function toast(message: string, tone: Tone = "success") {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(EVENT, { detail: { message, tone } }));
}

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const { message, tone } = (e as CustomEvent).detail as { message: string; tone: Tone };
      const id = Date.now() + Math.random();
      setItems((s) => [...s.slice(-3), { id, message, tone }]);
      setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 3200);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex flex-col items-center gap-2 px-4 print:hidden" aria-live="polite">
      {items.map((t) => {
        const Icon = t.tone === "success" ? RiCheckLine : t.tone === "error" ? RiErrorWarningLine : RiInformationLine;
        return (
          <div key={t.id} className="hero-rise pointer-events-auto flex items-center gap-2.5 rounded-full bg-foreground py-2.5 pl-3 pr-5 text-sm text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${t.tone === "success" ? "bg-green-500" : t.tone === "error" ? "bg-red-500" : "bg-brand-red"}`}>
              <Icon className="h-3.5 w-3.5" />
            </span>
            {t.message}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Loading & empty states ---------- */
export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-black/[0.06] ${className}`} />;
}

export function PageSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-9 w-56" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-32" />)}
      </div>
      <Skeleton className="h-72" />
    </div>
  );
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-black/10 bg-white px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
        <RiInboxLine className="h-6 w-6" />
      </span>
      <p className="mt-4 font-display text-lg font-medium text-foreground">{title}</p>
      {hint && <p className="mt-1 max-w-sm text-sm text-muted">{hint}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SectionTitle({ eyebrow, title, aside }: { eyebrow?: string; title: string; aside?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <span className="text-sm text-muted">{eyebrow}</span>}
        <h2 className="mt-0.5 font-display text-2xl font-medium text-foreground sm:text-3xl">{title}</h2>
      </div>
      {aside}
    </div>
  );
}

/** Safe localStorage helpers: per-viewer conveniences only (private mode may block storage). */
export const remember = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = window.localStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};
