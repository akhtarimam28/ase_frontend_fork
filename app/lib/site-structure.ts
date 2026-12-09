import { POSTS } from "./blog";
import { EXTRA_INDUSTRIES } from "./industries-extra";
import { DISTRICTS, districtHref, localityHref, placeName, isIndexedLocality } from "./locations-data";
import { BRANDS, PRODUCT_CATEGORIES, brandHref, productHref } from "./products-data";

// Single source of truth for the public site map: header, footer, hubs and sitemaps all read from here.

export type LinkItem = { label: string; href: string };

export type ServiceGroup = "segment" | "system" | "solution";

export type ServiceLink = LinkItem & {
  slug: string;
  group: ServiceGroup;
  short: string;
  icon: string;
  color: string;
};

const ICONS = {
  home: "M3 12l9-9 9 9M5 10v10h14V10",
  building: "M4 21V8l8-5 8 5v13M9 21v-6h6v6",
  factory: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4",
  grid: "M3 17l6-6 4 4 8-8M21 7v6h-6",
  battery: "M4 7h14v10H4zM18 10h2v4h-2M7 10v4M10 10v4",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  roof: "M3 11l9-7 9 7M6 10v10h12V10",
  tools: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877",
  leaf: "M5 19c8 0 14-6 14-14C11 5 5 11 5 19zM5 19l7-7",
  drop: "M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z",
  light: "M12 3v4M7 7h10l-2 5H9zM12 12v9",
};

export const SERVICES: ServiceLink[] = [
  { slug: "residential-solar-solutions", label: "Residential Solar", group: "segment", short: "Rooftop solar for homes with PM Surya Ghar subsidy up to ₹78,000.", icon: ICONS.home, color: "#3b2f1f" },
  { slug: "commercial-solar-solutions", label: "Commercial Solar", group: "segment", short: "Cut daytime bills for shops, offices, hotels, hospitals and schools.", icon: ICONS.building, color: "#2d2a1f" },
  { slug: "industrial-solar-solutions", label: "Industrial Solar", group: "segment", short: "100 kW to multi-MW plants for factories, mills and warehouses.", icon: ICONS.factory, color: "#1e3a5f" },
  { slug: "on-grid-solar-systems", label: "On-Grid Solar System", group: "system", short: "Net-metered system to reduce your electricity bill.", icon: ICONS.grid, color: "#1f3b2d" },
  { slug: "off-grid-solar-systems", label: "Off-Grid Solar System", group: "system", short: "Battery-backed solar for power backup and no-grid locations.", icon: ICONS.battery, color: "#1f2f4a" },
  { slug: "hybrid-solar-systems", label: "Hybrid Solar System", group: "system", short: "Bill reduction plus battery backup during power cuts.", icon: ICONS.bolt, color: "#2a2a3b" },
  { slug: "rooftop-solar-systems", label: "Rooftop Solar", group: "solution", short: "RCC, tin-shed and elevated rooftop structures engineered for your roof.", icon: ICONS.roof, color: "#3b2a1f" },
  { slug: "epc-services", label: "EPC Services", group: "solution", short: "Engineering, procurement and construction for solar plants and parks.", icon: ICONS.tools, color: "#1e3a5f" },
  { slug: "solar-energy-storage-battery-systems", label: "Energy Storage", group: "solution", short: "Lithium (LiFePO4) battery storage for homes, businesses and industry.", icon: ICONS.battery, color: "#1f2f4a" },
  { slug: "solar-vfd-system", label: "Solar VFD System", group: "solution", short: "Run your existing AC pump or motor on solar with a VFD controller — no diesel, no grid bill.", icon: ICONS.bolt, color: "#1f3b2d" },
  { slug: "solar-pumping-system", label: "Solar Pumping System", group: "solution", short: "Solar submersible and surface water pumps with PM-KUSUM subsidy support.", icon: ICONS.drop, color: "#1f2f4a" },
  { slug: "solar-water-heater", label: "Solar Water Heater", group: "solution", short: "ETC and FPC solar geysers for homes, hotels and hostels.", icon: ICONS.drop, color: "#3b2f1f" },
  { slug: "solar-street-light", label: "Solar Street Light", group: "solution", short: "All-in-one and semi-integrated LED street lights for roads and campuses.", icon: ICONS.light, color: "#2d2a1f" },
  { slug: "amc-support-services", label: "AMC & Support", group: "solution", short: "Annual maintenance, cleaning, repairs and performance checks for any solar plant.", icon: ICONS.tools, color: "#2a2a3b" },
].map((s) => ({ ...s, href: `/services/${s.slug}` }) as ServiceLink);

export const SERVICE_GROUPS: { group: ServiceGroup; label: string }[] = [
  { group: "segment", label: "By Segment" },
  { group: "system", label: "By System" },
  { group: "solution", label: "Solutions" },
];

export type IndustryLink = LinkItem & {
  slug: string;
  short: string;
  icon: string;
  color: string;
  subs: (LinkItem & { slug: string })[];
};

const sub = (segment: string, slug: string, label: string) => ({ slug, label, href: `/industries/${segment}/${slug}` });
const extraSubs = (segment: string) =>
  EXTRA_INDUSTRIES.filter((x) => x.segment === segment).map((x) => sub(segment, x.slug, x.label));

export const INDUSTRIES: IndustryLink[] = [
  {
    slug: "residential",
    label: "Residential",
    href: "/industries/residential",
    short: "Independent houses, villas, apartments and housing societies.",
    icon: ICONS.home,
    color: "#3b2f1f",
    subs: [
      sub("residential", "independent-houses", "Independent Houses"),
      sub("residential", "villas", "Villas"),
      sub("residential", "apartments", "Apartments"),
      sub("residential", "housing-society", "Housing Societies"),
      sub("residential", "farmhouses", "Farmhouses"),
      ...extraSubs("residential"),
    ],
  },
  {
    slug: "commercial",
    label: "Commercial",
    href: "/industries/commercial",
    short: "Shops, offices, hospitals, hotels, schools, petrol pumps and more.",
    icon: ICONS.building,
    color: "#2d2a1f",
    subs: [
      sub("commercial", "shop", "Shops"),
      sub("commercial", "office", "Offices"),
      sub("commercial", "showrooms", "Showrooms"),
      sub("commercial", "hotels", "Hotels"),
      sub("commercial", "restaurants", "Restaurants"),
      sub("commercial", "clinics", "Clinics"),
      sub("commercial", "hospitals", "Hospitals"),
      sub("commercial", "petrol-pumps", "Petrol Pumps"),
      sub("commercial", "business-parks", "Business Parks"),
      sub("commercial", "marriage-halls", "Marriage Halls"),
      sub("commercial", "schools-colleges-universities-institutions", "Schools, Colleges & Institutions"),
      sub("commercial", "ngos", "NGOs"),
      sub("commercial", "trusts", "Trusts"),
      ...extraSubs("commercial"),
    ],
  },
  {
    slug: "industrial",
    label: "Industrial",
    href: "/industries/industrial",
    short: "Factories, mills, cold storages, dairy and poultry farms, warehouses.",
    icon: ICONS.factory,
    color: "#1e3a5f",
    subs: [
      sub("industrial", "factory-manufacturing-units", "Factories & Manufacturing Units"),
      sub("industrial", "processing-units", "Processing Units"),
      sub("industrial", "steel-units", "Steel Units"),
      sub("industrial", "rice-mills", "Rice Mills"),
      sub("industrial", "flour-mills", "Flour Mills"),
      sub("industrial", "cold-storage", "Cold Storage"),
      sub("industrial", "dairy-farms", "Dairy Farms"),
      sub("industrial", "poultry-farms", "Poultry Farms"),
      sub("industrial", "warehouse", "Warehouses"),
      sub("industrial", "automobile-workshops", "Automobile Workshops"),
      sub("industrial", "rainwater-harvesting-companies", "Rainwater Harvesting Companies"),
      ...extraSubs("industrial"),
    ],
  },
];

export const PRODUCT_LINKS: LinkItem[] = PRODUCT_CATEGORIES.map((c) => ({ label: c.label, href: productHref(c.slug) }));

export type NavItem = LinkItem & { children?: LinkItem[]; mega?: boolean };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", children: SERVICES, mega: true },
  { label: "Products", href: "/products", children: [...PRODUCT_LINKS, { label: "Brands", href: "/products/brands" }] },
  { label: "Industries", href: "/industries", children: INDUSTRIES },
  { label: "Projects", href: "/projects" },
  { label: "Calculator", href: "/solar-calculator" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const QUOTE_LINK: LinkItem = { label: "Get Quote", href: "/get-quote" };

export const LEGAL_LINKS: LinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Sitemap", href: "/sitemap" },
];

export const FOOTER_COLUMNS: { title: string; links: LinkItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/about#careers" },
      { label: "Projects", href: "/projects" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Services", links: SERVICES },
  { title: "Products", links: [...PRODUCT_LINKS, { label: "Brands", href: "/products/brands" }] },
  { title: "Industries", links: INDUSTRIES },
  {
    title: "Locations",
    links: [
      ...["ranchi", "east-singhbhum", "saraikela-kharsawan", "dhanbad", "bokaro", "hazaribagh", "ramgarh", "deoghar"].map((slug) => {
        const d = DISTRICTS.find((x) => x.slug === slug)!;
        return { label: d.slug === "saraikela-kharsawan" ? "Adityapur" : d.city, href: districtHref(slug) };
      }),
      { label: "All Locations", href: "/location" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Support", href: "/support" },
      { label: "Downloads", href: "/downloads" },
      { label: "Technology", href: "/technology" },
      { label: "Solar Calculator", href: "/solar-calculator" },
      QUOTE_LINK,
    ],
  },
];

export const CONTACT_INFO = {
  phone: "+91 95831 80335",
  tel: "tel:+919583180335",
  whatsapp: "https://wa.me/919583180335",
  whatsappHello: `https://wa.me/919583180335?text=${encodeURIComponent("Hello, Astral Solar. I am interested in a solar solution.")}`,
  hours: "Open 24x7 (all days)",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/solarastralengg" },
    { label: "Instagram", href: "https://www.instagram.com/solarastralengg" },
    { label: "X", href: "https://x.com/solarastralengg" },
    { label: "YouTube", href: "https://www.youtube.com/@solarastralengg" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/solarastralengg" },
    { label: "IndiaMART", href: "https://www.indiamart.com/astralsolarengineering/profile.html" },
  ],
  indiamart: "https://www.indiamart.com/astralsolarengineering/profile.html",
  email: "info@solarastral.com",
  address: "Bariatu Road, Bargain, Ranchi, Jharkhand — 834009",
  street: "Road No. 3, Bargain Rd, near Dr. K.K. Sinha, Pragatisheel Nagar, Bariatu",
  fullAddress: "Road No. 3, Bargain Rd, near Dr. K.K. Sinha, Pragatisheel Nagar, Bariatu, Ranchi, Jharkhand 834009",
  geo: { lat: 23.4050311, lng: 85.3693403 },
  postalCode: "834009",
  city: "Ranchi",
  region: "Jharkhand",
};

// Opens the exact Google Business Profile pin.
export const MAPS_URL = "https://maps.google.com/?cid=4148810487902278337";
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${CONTACT_INFO.geo.lat},${CONTACT_INFO.geo.lng}&z=16&output=embed`;

// Every public URL, used by app/sitemap.ts and the /sitemap page.
export function allPages(): LinkItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    ...SERVICES,
    { label: "Products", href: "/products" },
    ...PRODUCT_CATEGORIES.flatMap((c) => [
      { label: c.label, href: productHref(c.slug) },
      ...c.items.map((i) => ({ label: i.label, href: productHref(c.slug, i.slug) })),
    ]),
    { label: "Brands", href: "/products/brands" },
    ...BRANDS.map((b) => ({ label: b.label, href: brandHref(b.slug) })),
    { label: "Solar Calculator", href: "/solar-calculator" },
    { label: "Industries", href: "/industries" },
    ...INDUSTRIES.flatMap((i) => [i, ...i.subs]),
    { label: "Locations", href: "/location" },
    ...DISTRICTS.flatMap((d) => [
      { label: d.label, href: districtHref(d.slug) },
      ...SERVICES.map((s) => ({ label: `${s.label} in ${d.city}`, href: `${districtHref(d.slug)}/${s.slug}` })),
      ...d.localities.filter(isIndexedLocality).map((l) => ({ label: placeName(d, l.label), href: localityHref(d.slug, l.slug) })),
    ]),
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
    QUOTE_LINK,
    { label: "Support", href: "/support" },
    { label: "Technology", href: "/technology" },
    { label: "Downloads", href: "/downloads" },
    { label: "Blog", href: "/blog" },
    ...POSTS.map((x) => ({ label: x.title, href: `/blog/${x.slug}` })),
    { label: "FAQs", href: "/faqs" },
    ...LEGAL_LINKS,
  ];
}
