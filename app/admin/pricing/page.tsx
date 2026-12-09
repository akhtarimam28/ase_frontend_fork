import type { Metadata } from "next";
import PricingAdmin from "./PricingAdmin";

export const metadata: Metadata = {
  title: "Pricing Admin | Astral Solar and Engineering",
  robots: { index: false, follow: false },
};

export default function AdminPricingPage() {
  return <PricingAdmin />;
}
