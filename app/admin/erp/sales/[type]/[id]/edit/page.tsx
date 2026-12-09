import { Suspense } from "react";
import DocEditor from "../../../components/DocEditor";

// Client-rendered behind login; see app/admin/erp/layout.tsx.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <DocEditor />
    </Suspense>
  );
}
