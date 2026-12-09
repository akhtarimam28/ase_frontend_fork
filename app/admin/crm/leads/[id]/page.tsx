import { Suspense } from "react";
import LeadDetail from "./LeadDetail";

export const instant = false;

export default function LeadDetailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <LeadDetail />
    </Suspense>
  );
}
