import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import Prose from "../components/Prose";
import { CONTACT_INFO } from "../lib/site-structure";

export const metadata: Metadata = {
  title: "Privacy Policy | Astral Solar and Engineering",
  description: "How Astral Solar and Engineering collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      <Prose
        sections={[
          { heading: "Information We Collect", body: ["When you submit an enquiry or quote form we collect your name, phone number, email, city, monthly electricity bill and message. We also collect anonymous usage data through analytics tools."] },
          { heading: "How We Use It", body: ["We use your information only to respond to your enquiry, prepare quotations, provide services and improve our website. We do not sell your personal data."] },
          { heading: "Sharing", body: ["Information may be shared with our installation partners, financing partners or government portals only as needed to deliver the service you requested (for example, subsidy applications)."] },
          { heading: "Cookies & Analytics", body: ["We use cookies and Google Analytics to understand how visitors use our site. You can disable cookies in your browser settings."] },
          { heading: "Your Rights", body: [`You may request access, correction or deletion of your data by emailing ${CONTACT_INFO.email}.`] },
          { heading: "Contact", body: [`For privacy questions, contact us at ${CONTACT_INFO.email} or ${CONTACT_INFO.phone}.`] },
        ]}
      />
    </PageShell>
  );
}
