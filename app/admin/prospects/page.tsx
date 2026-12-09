import type { Metadata } from "next";
import Prospects from "./Prospects";

export const metadata: Metadata = { title: "Prospect Finder | Astral Admin", robots: { index: false, follow: false } };

export default function ProspectsPage() {
  return <Prospects />;
}
