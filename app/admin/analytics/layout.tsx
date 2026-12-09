import type { Metadata } from "next";
import { Suspense } from "react";
import CrmShell from "../crm/components/CrmShell";

export const metadata: Metadata = {
  title: "Analytics | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

// Same login and client-side fetching as the CRM; see app/admin/crm/layout.tsx.
export const instant = false;

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-muted">Loading…</div>}>
      <CrmShell app="analytics">{children}</CrmShell>
    </Suspense>
  );
}
