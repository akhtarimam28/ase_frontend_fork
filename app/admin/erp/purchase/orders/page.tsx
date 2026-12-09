import { Suspense } from "react";
import OrdersList from "./OrdersList";

// Client-rendered behind login; see app/admin/erp/layout.tsx.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <OrdersList />
    </Suspense>
  );
}
