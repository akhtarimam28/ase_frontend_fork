import type { Metadata } from "next";
import { Suspense } from "react";
import CrmShell from "./components/CrmShell";

export const metadata: Metadata = {
  title: "CRM | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

// Everything under /crm is behind login and fetched client-side, so there is
// no meaningful static shell to validate. Each page.tsx repeats this because
// cacheComponents validates page segments individually.
export const instant = false;

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-muted">Loading…</div>}>
      <CrmShell>{children}</CrmShell>
    </Suspense>
  );
}
