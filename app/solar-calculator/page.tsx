import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import SolarCalculator from "./calc/SolarCalculator";
import Explainer from "./Explainer";
import Advantage from "./Advantage";

export const metadata: Metadata = {
  title: "Solar Calculator | System Size, Cost, Subsidy & Savings – Astral Solar",
  description:
    "Free solar calculator for homes, businesses, industry, hybrid backup, solar pumps, water heaters, street lights and battery storage — with PM Surya Ghar subsidy and payback.",
  alternates: { canonical: "/solar-calculator" },
};

export default function SolarCalculatorPage() {
  return (
    <PageShell>
      <PageHero
        image="/stock/site-cells-2.webp"
        eyebrow="Solar Calculator"
        title="Estimate solar cost & savings"
        highlight="savings"
        desc="Size any solar system in seconds — rooftop, commercial, industrial, hybrid, pump, water heater, street light or battery storage."
        crumbs={[{ label: "Solar Calculator", href: "/solar-calculator" }]}
      />
      <SolarCalculator />
      <Explainer />
      <Advantage />
      <FAQ />
      <Contact />
    </PageShell>
  );
}
