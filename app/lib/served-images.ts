// "Who It's For" tiles on service pages → closest Unsplash photo already in /public.
const I = (f: string) => `/industries/${f}.webp`;
const SV = (f: string) => `/services/${f}.webp`;

const MAP: Record<string, string> = {
  "Apartments & Societies": I("housing-society"),
  "Campuses & Schools": I("colleges-universities"),
  "Car-Park Canopies": I("automobile-dealerships"),
  "Clinics & Hospitals": I("clinics"),
  "Cold Storages": I("cold-storage"),
  "Commercial Buildings": I("commercial-complexes"),
  "Dairy Farms": I("dairy-farms"),
  "Developers & IPPs": I("all"),
  "Elevated Structures": SV("epc-services"),
  Factories: I("factory-manufacturing-units"),
  "Farmers & Irrigation": I("irrigation-pumps"),
  Farmhouses: I("farmhouses"),
  "Government Projects": I("government-buildings"),
  Greenhouses: I("greenhouses-mushroom"),
  Homes: I("residential"),
  "Homes with Power Cuts": I("independent-houses"),
  Hospitals: I("hospitals"),
  "Hospitals & Data Rooms": I("isp-server-rooms"),
  Hostels: I("residential-schools-hostels"),
  "Hotels & Guest Houses": I("hotels"),
  "Hotels & Restaurants": I("restaurants"),
  "Independent Houses": I("premium-homes"),
  "Industrial Plants": I("industrial"),
  "Industrial Premises": I("industrial-parks"),
  "Manufacturing Units": I("processing-units"),
  Offices: I("office"),
  "Offices & Showrooms": I("showrooms"),
  "Poultry Farms": I("poultry-farms"),
  "RCC Terraces": SV("rooftop-solar-systems"),
  "Residential Colonies": I("gated-communities-townships"),
  "Rice & Flour Mills": I("rice-mills"),
  "Rural Homes": I("homestays-eco-lodges"),
  Schools: I("schools"),
  "Schools & Colleges": I("schools-colleges-universities-institutions"),
  "Shops & Offices": I("shop"),
  "Shops & Showrooms": I("retail-stores"),
  "Shops with Power Cuts": I("department-stores"),
  "Solar Parks & Farms": I("industrial-2"),
  "Solar Pumps": SV("solar-pumping-system"),
  "Telecom & Remote Sites": I("telecom-towers"),
  "Tin / Metal Sheds": I("warehouse"),
  "Villages & Panchayats": I("community-halls"),
  "Villas & Bungalows": I("villas"),
  Warehouses: I("distribution-centres"),
  "Water Supply Schemes": I("water-pumping-stations"),
};

export const servedImage = (name: string, fallback: string) => MAP[name] ?? fallback;

const PB = "/products/showcase/";
/** "Components We Use" photo + brand chip. Panels are Vikram Solar, inverters & batteries are Deye. */
export function componentImage(name: string, i: number): { src: string; brand?: string } {
  const n = name.toLowerCase();
  if (/batter|bms/.test(n)) return { src: PB + "battery.webp", brand: "Deye" };
  if (/inverter|pcu|conversion|diagnostic|vfd|controller/.test(n)) return { src: PB + "inverter.webp", brand: "Deye" };
  if (/panel|module|cleaning|yield/.test(n)) return { src: PB + "panels.webp", brand: "Vikram Solar" };
  if (/collector|tank|plumbing|electric backup/.test(n)) return { src: PB + "water-heater.webp", brand: "Supreme Solar" };
  if (/structure|walkway/.test(n)) return { src: SV("rooftop-solar-systems") };
  if (/led|pole/.test(n)) return { src: SV("solar-street-light") };
  if (/pump/.test(n)) return { src: SV("solar-pumping-system") };
  return { src: i % 2 ? SV("epc-services") : SV("on-grid-solar-systems") };
}
