// Shared SEO helpers for /location pages: local FAQs and LocalBusiness schema.

import { CONTACT_INFO, type ServiceLink } from "./site-structure";
import { placeName, type District } from "./locations-data";
import { BUSINESS_ID, districtPlace, placeSchema, webPageSchema } from "./schema";

export type QA = { q: string; a: string };

export function localFaqs(d: District, service?: ServiceLink): QA[] {
  const where = d.city === d.area ? d.city : `${d.city} and across ${d.area}`;
  if (service) {
    const name = service.label.toLowerCase();
    return [
      { q: `Do you install ${name} in ${d.city}?`, a: `Yes. Astral Solar surveys, designs, installs and services ${name} in ${where}. Our team travels from the Ranchi head office for site surveys and installation.` },
      { q: `How much does a ${name} cost in ${d.city}?`, a: `Cost depends on capacity, roof type and components. After a free site survey in ${d.city} we share a detailed quotation with expected savings and payback.` },
      { q: `Who in ${d.label} benefits most from ${name}?`, a: `In ${d.label} we see the strongest demand from ${d.industries.slice(0, 4).join(", ").toLowerCase()}. ${service.short}` },
      { q: `Do you provide service and maintenance in ${d.city}?`, a: `Yes. We provide warranty support, cleaning, repairs and annual maintenance (AMC) for systems in ${where}.` },
    ];
  }
  return [
    { q: `Is Astral Solar available in ${d.label}?`, a: `Yes. We serve homes, businesses and industries in ${where}, including ${d.localities.slice(0, 5).map((l) => l.label).join(", ")} and nearby areas.` },
    { q: `Which solar systems are popular in ${d.city}?`, a: `On-grid systems for bill savings, hybrid systems with lithium batteries for power cuts, and solar pumps for farms. Key local sectors include ${d.industries.slice(0, 4).join(", ").toLowerCase()}.` },
    { q: `Can I get the PM Surya Ghar subsidy in ${d.city}?`, a: `Eligible homes in ${d.label} can apply for the central rooftop solar subsidy. We handle the application, DISCOM approval and net-metering paperwork.` },
    { q: `How do I book a site survey in ${d.city}?`, a: `Call ${CONTACT_INFO.phone}, message us on WhatsApp or fill the enquiry form on this page. We schedule a free survey at your premises.` },
  ];
}

export function faqSchema(faqs: QA[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Page-level schema for a district or locality page: references the single Ranchi HQ business
// (no invented branch addresses) and declares the place this page serves.
export function locationPageSchema(d: District, href: string, name: string, locality?: string) {
  return webPageSchema(href, name, {
    spatialCoverage: placeSchema(d, locality),
    mainEntity: {
      "@type": "Service",
      name: `Solar installation in ${locality ? placeName(d, locality) : d.label}`,
      serviceType: "Solar power system installation",
      provider: { "@id": BUSINESS_ID },
      areaServed: locality ? placeSchema(d, locality) : [districtPlace(d), ...d.localities.map((l) => placeSchema(d, l.label))],
    },
  });
}
