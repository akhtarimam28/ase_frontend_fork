import { Suspense } from "react";
import QuotationView from "./QuotationView";

export const instant = false;

export default function QuotationPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <QuotationView />
    </Suspense>
  );
}
