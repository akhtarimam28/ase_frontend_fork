import { EXTRA_INDUSTRIES } from "./industries-extra";

// Unsplash (free licence) photos in /public/industries, one per main sector and every sub-sector.
const HAS = new Set([
  "independent-houses", "villas", "apartments", "housing-society", "farmhouses",
  "shop", "office", "showrooms", "hotels", "restaurants", "clinics", "hospitals", "petrol-pumps", "business-parks",
  "marriage-halls", "schools-colleges-universities-institutions", "ngos", "trusts",
  "factory-manufacturing-units", "processing-units", "steel-units", "rice-mills", "flour-mills", "cold-storage",
  "dairy-farms", "poultry-farms", "warehouse", "automobile-workshops", "rainwater-harvesting-companies",
  ...EXTRA_INDUSTRIES.map((x) => x.slug),
]);
const SEGMENTS = new Set(["residential", "commercial", "industrial"]);

export const INDUSTRIES_HERO = "/industries/all.webp";

/** Banner + secondary photo for a sector page; sub-sectors without their own photo use the parent's. */
export function industryImage(segment: string, sub?: string) {
  const seg = SEGMENTS.has(segment) ? segment : "industrial";
  const second = `/industries/${seg}-2.webp`;
  if (sub && HAS.has(sub)) return { hero: `/industries/${sub}.webp`, second: `/industries/${seg}.webp` };
  return { hero: `/industries/${seg}.webp`, second };
}

/** Card photo from an /industries/... href. */
export function imageForHref(href: string) {
  const [, , segment, sub] = href.split("/");
  return sub ? industryImage(segment, sub).hero : industryImage(segment).hero;
}
