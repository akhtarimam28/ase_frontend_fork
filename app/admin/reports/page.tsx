import type { Metadata } from "next";
import Reports from "./Reports";

export const metadata: Metadata = { title: "Reports | Astral Admin", robots: { index: false, follow: false } };

export default function ReportsPage() {
  return <Reports />;
}
