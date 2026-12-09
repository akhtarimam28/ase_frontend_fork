import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Prose from "../components/Prose";
import { CONTACT_INFO } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Terms & Conditions | Astral Solar and Engineering",
  description: "Terms and conditions for using the Astral Solar and Engineering website and services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Terms & Conditions" crumbs={[{ label: "Terms & Conditions", href: "/terms-conditions" }]} />
      <Prose
        sections={[
          { heading: "Use of Website", body: ["By using this website you agree to these terms. Content is provided for general information and may change without notice."] },
          { heading: "Quotations & Estimates", body: ["Savings, generation, subsidy and payback figures shown on the website and calculator are indicative. Final values depend on site survey, approved capacity and prevailing government policy."] },
          { heading: "Subsidy", body: ["Government subsidies are disbursed by the respective authorities. Astral Solar assists with applications but cannot guarantee approval or timelines."] },
          { heading: "Warranty", body: ["Product warranties are provided by the respective manufacturers as per their terms. Installation workmanship warranty is as specified in your contract."] },
          { heading: "Intellectual Property", body: ["All text, graphics and logos on this website belong to Astral Solar and Engineering and may not be reused without permission."] },
          { heading: "Governing Law", body: ["These terms are governed by the laws of India, with jurisdiction in Ranchi, Jharkhand."] },
          { heading: "Contact", body: [`Questions about these terms: ${CONTACT_INFO.email}.`] },
        ]}
      />
    </PageShell>
  );
}
