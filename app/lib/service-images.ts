// Photos per service: `hero` behind the page banner, `how` beside "How it works".
const S = (f: string) => `/stock/${f}.webp`;
const P = (f: string) => `/solutions/${f}.webp`;
// Brand product shots: Deye inverter / Deye lithium battery.
const B = (f: string) => `/products/showcase/${f}.webp`;

const IMAGES: Record<string, { hero: string; how: string }> = {
  "residential-solar-solutions": { hero: S("site-roof"), how: B("inverter") },
  "commercial-solar-solutions": { hero: S("rooftop"), how: B("inverter") },
  "industrial-solar-solutions": { hero: S("site-shed-roof"), how: S("site-ground-mount") },
  "on-grid-solar-systems": { hero: S("on-grid"), how: B("inverter") },
  "off-grid-solar-systems": { hero: S("off-grid"), how: B("battery") },
  "hybrid-solar-systems": { hero: S("hybrid"), how: B("battery") },
  "rooftop-solar-systems": { hero: S("rooftop"), how: S("site-cells") },
  "epc-services": { hero: S("site-farm-aerial"), how: S("site-ground-mount") },
  "solar-energy-storage-battery-systems": { hero: B("battery"), how: B("battery") },
  "solar-vfd-system": { hero: S("vfd"), how: S("site-ground-mount") },
  "solar-pumping-system": { hero: P("pumping"), how: S("site-ground-mount") },
  "solar-water-heater": { hero: P("water-heater"), how: S("site-roof") },
  "solar-street-light": { hero: P("street-light"), how: S("site-cells") },
  "amc-support-services": { hero: S("site-cells-2"), how: B("inverter") },
};

const FALLBACK = { hero: S("site-farm"), how: S("site-cells") };

export const serviceImages = (slug: string) => IMAGES[slug] ?? FALLBACK;

/** Card photo on /services: Unsplash (free licence) image in /public/services. */
export const serviceCardImage = (slug: string) => (IMAGES[slug] ? `/services/${slug}.webp` : FALLBACK.hero);
