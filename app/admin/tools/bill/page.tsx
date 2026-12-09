import type { Metadata } from "next";
import BillAnalysis from "./BillAnalysis";

export const metadata: Metadata = { title: "Bill & Load Analysis | Astral Admin", robots: { index: false, follow: false } };

export default function BillPage() {
  return <BillAnalysis />;
}
