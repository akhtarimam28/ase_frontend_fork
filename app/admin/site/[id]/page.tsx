import type { Metadata } from "next";
import SiteVisit from "./SiteVisit";

export const metadata: Metadata = { title: "Site Visit | Astral Admin", robots: { index: false, follow: false } };

export default function SiteVisitPage() {
  return <SiteVisit />;
}
