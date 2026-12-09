import type { Metadata } from "next";
import Market from "./Market";

export const metadata: Metadata = { title: "Market Intelligence | Astral Admin", robots: { index: false, follow: false } };

export default function MarketPage() {
  return <Market />;
}
