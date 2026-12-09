import Analytics from "./Analytics";

// Client-rendered behind login; see app/admin/analytics/layout.tsx.
export const instant = false;

export default function AnalyticsPage() {
  return <Analytics />;
}
