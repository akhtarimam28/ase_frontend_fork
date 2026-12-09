import type { Metadata } from "next";
import { Suspense } from "react";
import CrmShell from "../crm/components/CrmShell";

export const metadata: Metadata = {
  title: "ERP | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

// Same login and client-side fetching as the CRM; see app/admin/crm/layout.tsx.
export const instant = false;

export default function ErpLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-muted">Loading…</div>}>
      <CrmShell app="erp">{children}</CrmShell>
    </Suspense>
  );
}
