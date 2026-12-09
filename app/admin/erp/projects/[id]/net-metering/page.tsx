import { Suspense } from "react";
import NetMeteringPack from "./NetMeteringPack";

export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <NetMeteringPack />
    </Suspense>
  );
}
