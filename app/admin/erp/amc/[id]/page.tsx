import { Suspense } from "react";
import AmcView from "./AmcView";

export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <AmcView />
    </Suspense>
  );
}
