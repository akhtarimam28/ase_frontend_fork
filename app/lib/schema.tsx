// Single source of truth for schema.org JSON-LD. One business entity (Ranchi HQ) with a stable @id;
// every page references it instead of re-declaring the business.

import { CONTACT_INFO, MAPS_URL } from "./site-structure";
import { COMPANY } from "./company";
import { DISTRICTS, districtHref, placeName, type District } from "./locations-data";
import { SITE_URL, SITE_NAME } from "./seo";

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const abs = (href: string) => `${SITE_URL}${href === "/" ? "" : href}`;

const TEL = CONTACT_INFO.tel.replace("tel:", "").replace(/^\+91(\d{5})(\d{5})$/, "+91-$1-$2");
const ALL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const JHARKHAND = { "@type": "State", name: "Jharkhand", containedInPlace: { "@type": "Country", name: "India" } };

export const districtPlace = (d: District) => ({
  "@type": "AdministrativeArea",
  name: `${d.label} district`,
  url: abs(districtHref(d.slug)),
  containedInPlace: JHARKHAND,
});

// A locality (or the district HQ city when no locality is given) inside its district.
export function placeSchema(d: District, locality?: string) {
  const name = locality ? placeName(d, locality) : `${d.city}, Jharkhand`;
  return {
    "@type": "Place",
    name,
    address: { "@type": "PostalAddress", addressLocality: locality ?? d.city, addressRegion: "Jharkhand", addressCountry: "IN" },
    containedInPlace: districtPlace(d),
  };
}

export function businessSchema() {
  return {
    "@type": ["LocalBusiness", "ElectricalContractor"],
    "@id": BUSINESS_ID,
    name: "Astral Solar and Engineering",
    alternateName: COMPANY.nameHindi,
    url: SITE_URL,
    logo: abs("/logo/square.jpg"),
    image: abs("/logo/rectangle.jpg"),
    telephone: TEL,
    email: CONTACT_INFO.email,
    hasMap: MAPS_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_INFO.street,
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.region,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: CONTACT_INFO.geo.lat, longitude: CONTACT_INFO.geo.lng },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ALL_DAYS, opens: "00:00", closes: "23:59" }],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: TEL,
      email: CONTACT_INFO.email,
      contactType: "customer service",
      areaServed: "IN-JH",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ALL_DAYS, opens: "00:00", closes: "23:59" },
    },
    areaServed: [JHARKHAND, ...DISTRICTS.map(districtPlace)],
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank Transfer, Cheque",
    amenityFeature: COMPANY.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    sameAs: CONTACT_INFO.socials.map((s) => s.href),
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE_URL, name: SITE_NAME, inLanguage: "en-IN", publisher: { "@id": BUSINESS_ID } };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })),
  };
}

export function webPageSchema(href: string, name: string, extra: Record<string, unknown> = {}) {
  return {
    "@type": "WebPage",
    "@id": `${abs(href)}#webpage`,
    url: abs(href),
    name,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    ...extra,
  };
}

// Wrap nodes into one JSON-LD document.
export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
