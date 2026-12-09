// Product catalogue for /products. Slugs match previously indexed URLs — do not rename.

export type ProductItem = {
  slug: string;
  label: string;
  desc: string;
  features: string[];
  brands: string[];
  service: string; // service slug from site-structure.ts
};

export type ProductCategory = {
  slug: string;
  image?: string;
  // Brand product shot for the home products panel (shown whole, object-contain).
  showcase?: string;
  label: string;
  short: string;
  intro: string;
  icon: string;
  brands: string[];
  service: string;
  items: ProductItem[];
  features?: string[]; // used when a category has no items
};

export type Brand = { slug: string; label: string; short: string; logo?: string };

const PANEL_BRANDS = ["adani", "tata", "waaree", "vikram-solar", "renewsys", "rayzon-solar", "premier-energies", "supreme-solar", "gautam-solar"];
const INVERTER_BRANDS = ["utl", "deye", "growatt", "ksolare", "microtek", "polycab", "eastman", "sungrow", "havells", "enertech"];
const BATTERY_BRANDS = ["utl", "eastman", "microtek", "deye", "enertech"];
const PUMP_BRANDS = ["ksolare", "utl", "tata"];
const LIGHT_BRANDS = ["utl", "eastman"];
const BOS_BRANDS = ["polycab", "havells", "l-and-t", "sail"];

const item = (
  slug: string,
  label: string,
  desc: string,
  features: string[],
  brands: string[],
  service: string,
): ProductItem => ({ slug, label, desc, features, brands, service });

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "solar-panels",
    showcase: "/products/showcase/panels.webp",
    image: "/stock/site-cells.webp",
    label: "Solar Panels",
    short: "Mono PERC, bifacial, TOPCon and HIT modules from Tier-1 manufacturers.",
    intro: "ALMM-listed solar modules for homes, businesses and utility-scale plants, chosen for efficiency, durability and long performance warranties.",
    icon: "M4 6h16v12H4zM4 12h16M10 6v12M14 6v12",
    brands: PANEL_BRANDS,
    service: "rooftop-solar-systems",
    items: [
      item("solar-modules-pv-panels", "Solar Modules / PV Panels", "Photovoltaic modules that convert sunlight into DC electricity — the core of every solar system.", ["DCR and non-DCR options", "ALMM-listed for subsidy eligibility", "25-year performance warranty", "Residential to MW-scale wattages"], PANEL_BRANDS, "rooftop-solar-systems"),
      item("monocrystalline-solar-panels", "Monocrystalline Solar Panels", "High-efficiency mono PERC modules that deliver more power per square foot of roof.", ["High efficiency per sq ft", "Good low-light performance", "Ideal for limited roof space", "Long service life"], PANEL_BRANDS, "residential-solar-solutions"),
      item("bifacial-solar-panels", "Bifacial Solar Panels", "Modules that generate from both front and rear sides, capturing reflected light for extra yield.", ["Extra yield from rear-side generation", "Glass-glass durable construction", "Best on elevated and ground-mount structures", "Lower degradation"], PANEL_BRANDS, "industrial-solar-solutions"),
      item("topcon-solar-panels", "TOPCon Solar Panels", "Next-generation N-type TOPCon cells with higher efficiency and better heat tolerance.", ["N-type cell technology", "Better temperature coefficient", "Higher energy yield per kW", "Lower light-induced degradation"], PANEL_BRANDS, "commercial-solar-solutions"),
      item("hit-solar-panels", "HIT Solar Panels", "Heterojunction (HJT/HIT) modules combining crystalline and thin-film layers for premium efficiency.", ["Premium efficiency", "Excellent high-temperature performance", "Bifacial capable", "Very low degradation"], PANEL_BRANDS, "commercial-solar-solutions"),
    ],
  },
  {
    slug: "solar-inverters",
    showcase: "/products/showcase/inverter.webp",
    image: "/products/showcase/inverter.webp",
    label: "Solar Inverters",
    short: "On-grid, off-grid, hybrid and string inverters plus PCUs.",
    intro: "Inverters convert solar DC into usable AC power. We supply the right type for bill saving, backup or full independence.",
    icon: "M4 5h16v14H4zM8 12h3l2-3 2 6 2-3h1",
    brands: INVERTER_BRANDS,
    service: "hybrid-solar-systems",
    items: [
      item("micro-inverters", "Micro Inverters", "Module-level inverters that convert each panel's output separately — ideal for shaded or multi-direction roofs.", ["Panel-level MPPT", "No single point of failure", "Panel-level monitoring", "Safe low-voltage DC"], INVERTER_BRANDS, "rooftop-solar-systems"),
      item("on-grid-grid-tie-inverters", "On-Grid / Grid-Tie Inverters", "Grid-synchronised inverters for net-metered systems that reduce your electricity bill.", ["Net-metering compatible", "High conversion efficiency", "Wi-Fi monitoring", "Single and three phase"], INVERTER_BRANDS, "on-grid-solar-systems"),
      item("off-grid-inverters", "Off-Grid Inverters", "Battery-based inverters that power your load with no grid connection required.", ["Works without grid", "Built-in MPPT charge controller", "Lithium and tubular battery support", "Pure sine wave output"], INVERTER_BRANDS, "off-grid-solar-systems"),
      item("hybrid-solar-inverters", "Hybrid Solar Inverters", "Manage solar, battery and grid together — bill savings plus automatic backup.", ["Net-metering + backup", "UPS-grade switchover", "Lithium battery ready", "App monitoring"], INVERTER_BRANDS, "hybrid-solar-systems"),
      item("solar-string-inverters", "Solar String Inverters", "Three-phase string inverters for commercial and industrial plants from 10 kW to 350 kW.", ["Multiple MPPT inputs", "High efficiency at scale", "Remote plant monitoring", "IP65 outdoor rating"], INVERTER_BRANDS, "industrial-solar-solutions"),
      item("solar-power-conditioning-units", "Solar Power Conditioning Units", "PCUs combine an inverter, MPPT charger and grid/battery management in one unit.", ["Solar-priority charging", "Grid and DG charging support", "Inbuilt protections", "Suited to off-grid and backup"], INVERTER_BRANDS, "off-grid-solar-systems"),
    ],
  },
  {
    slug: "solar-power-plants",
    image: "/stock/site-farm.webp",
    label: "Solar Power Plants",
    short: "Complete on-grid, off-grid, hybrid and rooftop power plants.",
    intro: "Turnkey solar power plants — panels, inverters, structures, protection and installation — engineered for your load and site.",
    icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6",
    brands: [...PANEL_BRANDS, ...INVERTER_BRANDS.slice(0, 4)],
    service: "epc-services",
    items: [
      item("on-grid-solar-power-systems", "On-Grid Solar Power Systems", "Grid-connected plants with net-metering for maximum bill reduction.", ["Subsidy eligible for homes", "Lowest cost per kW", "Fast payback", "Low maintenance"], PANEL_BRANDS, "on-grid-solar-systems"),
      item("off-grid-solar-power-plants", "Off-Grid Solar Power Plants", "Battery-backed plants for locations without reliable grid supply.", ["24×7 power with batteries", "Replaces diesel generators", "Sized for essential loads", "Remote-site ready"], PANEL_BRANDS, "off-grid-solar-systems"),
      item("solar-hybrid-systems", "Solar Hybrid Systems", "Bill saving and backup in one system using hybrid inverters and lithium batteries.", ["Net-metering + backup", "Automatic switchover", "Expandable storage", "Ideal for power-cut areas"], PANEL_BRANDS, "hybrid-solar-systems"),
      item("solar-rooftop-systems", "Solar Rooftop Systems", "Rooftop plants for RCC terraces, tin sheds and elevated structures.", ["Any roof type", "Elevated structure option", "Wind-load tested", "1 kW to 1 MW+"], PANEL_BRANDS, "rooftop-solar-systems"),
      item("solar-energy-storage-systems", "Solar Energy Storage Systems", "Battery storage integrated with solar for backup and higher self-consumption.", ["Lithium (LiFePO4) batteries", "Smart BMS", "Scalable capacity", "Retrofit to existing plants"], BATTERY_BRANDS, "solar-energy-storage-battery-systems"),
      item("solar-renewable-energy-systems", "Solar Renewable Energy Systems", "Custom renewable energy systems for institutions, campuses and industries.", ["Custom engineered", "Grid, battery or hybrid", "Monitoring included", "Long-term O&M"], PANEL_BRANDS, "epc-services"),
      item("solar-powered-petrol-pump-systems", "Solar-Powered Petrol Pump Systems", "Solar systems for fuel stations to power dispensers, lighting and offices.", ["Reduces outlet power cost", "Canopy or rooftop mounting", "Backup for critical loads", "Meets OMC requirements"], PANEL_BRANDS, "commercial-solar-solutions"),
    ],
  },
  {
    slug: "solar-pumps",
    image: "/solutions/pumping.webp",
    label: "Solar Pumps",
    short: "Solar water pumps, irrigation systems and pump controllers.",
    intro: "Diesel-free irrigation and water supply for farms, homes and institutions, with PM-KUSUM subsidy support.",
    icon: "M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z",
    brands: PUMP_BRANDS,
    service: "solar-pumping-system",
    items: [
      item("solar-water-pumps", "Solar Water Pumps", "AC and DC submersible and surface pumps powered directly by solar panels.", ["1 HP to 10 HP", "Submersible and surface", "No fuel cost", "PM-KUSUM eligible"], PUMP_BRANDS, "solar-pumping-system"),
      item("solar-irrigation-systems", "Solar Irrigation Systems", "Complete solar irrigation setups including pump, panels, structure and piping.", ["Turnkey installation", "Drip and sprinkler ready", "Subsidy assistance", "Low maintenance"], PUMP_BRANDS, "solar-pumping-system"),
      item("solar-pump-controllers", "Solar Pump Controllers", "MPPT/VFD controllers that drive pumps efficiently and protect the motor.", ["MPPT tracking", "Dry-run and overload protection", "Universal controller options", "Remote monitoring (RMS)"], PUMP_BRANDS, "solar-vfd-system"),
    ],
  },
  {
    slug: "solar-lighting",
    image: "/solutions/street-light.webp",
    label: "Solar Lighting",
    short: "Solar LED street lights and complete street lighting systems.",
    intro: "Wire-free solar lighting for roads, villages, campuses and industrial premises.",
    icon: "M12 3v4M7 7h10l-2 5H9zM12 12v9",
    brands: LIGHT_BRANDS,
    service: "solar-street-light",
    items: [
      item("solar-led-street-lights", "Solar LED Street Lights", "All-in-one and semi-integrated LED street lights with lithium batteries.", ["12W to 60W", "Dusk-to-dawn automatic", "Motion sensing", "No cabling needed"], LIGHT_BRANDS, "solar-street-light"),
      item("solar-street-lighting-systems", "Solar Street Lighting Systems", "Complete systems with poles, foundations, lights and installation for projects.", ["Supply + installation", "Government and tender projects", "GI poles included", "Maintenance support"], LIGHT_BRANDS, "solar-street-light"),
    ],
  },
  {
    slug: "solar-water-heaters",
    showcase: "/products/showcase/water-heater.webp",
    image: "/solutions/water-heater.webp",
    label: "Solar Water Heaters",
    short: "ETC solar water heaters and insulated storage tanks.",
    intro: "Hot water without electricity bills for homes, hotels, hospitals and hostels.",
    icon: "M6 10h12v9H6zM9 10V5h6v5",
    brands: ["utl"],
    service: "solar-water-heater",
    items: [
      item("etc-solar-water-heaters", "ETC Solar Water Heaters", "Evacuated tube collector water heaters — efficient and affordable for daily hot water.", ["100 to 5,000 LPD", "Borosilicate glass tubes", "Electric backup option", "Installation and service"], ["utl"], "solar-water-heater"),
      item("solar-water-heater-tanks", "Solar Water Heater Tanks", "Insulated stainless steel tanks that keep water hot overnight.", ["Food-grade SS inner tank", "PUF insulation", "Multiple capacities", "Replacement tanks available"], ["utl"], "solar-water-heater"),
    ],
  },
  {
    slug: "mounting-structures-accessories",
    image: "/stock/site-ground-mount.webp",
    label: "Mounting Structures & Accessories",
    short: "Mounting structures, street light poles and ACDB/DCDB.",
    intro: "Balance-of-system components that keep your solar plant safe, strong and compliant.",
    icon: "M3 21h18M6 21l6-14 6 14M9 14h6",
    brands: BOS_BRANDS,
    service: "epc-services",
    items: [
      item("solar-panel-mounting-structures", "Solar Panel Mounting Structures", "Hot-dip galvanised and aluminium structures for RCC, shed and ground-mount installations.", ["Standard and elevated designs", "Wind-load engineered", "Corrosion resistant", "Custom fabrication"], BOS_BRANDS, "rooftop-solar-systems"),
      item("solar-street-light-poles", "Solar Street Light Poles", "GI octagonal and tubular poles with foundation bolts for solar street lights.", ["Galvanised steel", "Multiple heights", "Foundation hardware", "Project supply"], BOS_BRANDS, "solar-street-light"),
      item("acdb-dcdb-accessories", "ACDB / DCDB Accessories", "AC and DC distribution boxes, cables, connectors, earthing and lightning protection.", ["Surge protection devices", "MC4 connectors and solar cables", "Earthing and lightning arrestors", "Weatherproof enclosures"], BOS_BRANDS, "epc-services"),
      item("net-meters", "Net Meters", "Bi-directional net meters that record power imported from and exported to the grid.", ["DISCOM-approved meters", "Required for on-grid net metering", "Import and export reading", "Support with net-metering paperwork"], BOS_BRANDS, "on-grid-solar-systems"),
      item("earthing-lightning-arresters", "Earthing & Lightning Arresters", "Earthing kits and lightning arresters that protect your solar plant and building.", ["Chemical / maintenance-free earthing", "ESE and conventional arresters", "Protects panels and inverter", "Installed to standards"], BOS_BRANDS, "epc-services"),
      item("solar-dc-cables-mc4-connectors", "Solar DC Cables & MC4 Connectors", "UV-resistant solar DC cables and MC4 connectors for safe, low-loss wiring.", ["UV and weather resistant", "Tinned copper conductors", "IP67 MC4 connectors", "Low power loss"], BOS_BRANDS, "rooftop-solar-systems"),
    ],
  },
  {
    slug: "solar-batteries-energy-storage",
    showcase: "/products/showcase/battery.webp",
    image: "/products/showcase/battery.webp",
    label: "Solar Batteries & Energy Storage",
    short: "Lithium (LiFePO4) and tubular solar batteries.",
    intro: "Batteries that store solar energy for backup and night-time use — sized for your load and backup hours.",
    icon: "M4 7h14v10H4zM18 10h2v4h-2M7 10v4M10 10v4",
    brands: BATTERY_BRANDS,
    service: "solar-energy-storage-battery-systems",
    items: [
      item("lithium-lifepo4-batteries", "Lithium (LiFePO4) Batteries", "Long-life lithium iron phosphate batteries for hybrid and off-grid solar systems.", ["6,000+ charge cycles", "Smart BMS", "Maintenance-free", "Compact and lightweight"], BATTERY_BRANDS, "solar-energy-storage-battery-systems"),
      item("tubular-solar-batteries", "Tubular Solar Batteries", "Tubular lead-acid batteries designed for solar charging at a lower upfront cost.", ["Deep-cycle design", "Lower upfront cost", "Long backup", "Widely serviceable"], BATTERY_BRANDS, "off-grid-solar-systems"),
    ],
    features: ["Lithium LiFePO4 with 6,000+ cycles", "Tubular lead-acid for lower upfront cost", "Smart BMS and monitoring", "Compatible with hybrid and off-grid inverters"],
  },
  {
    slug: "solar-charge-controllers",
    showcase: "/products/showcase/controller.webp",
    image: "/products/showcase/controller.webp",
    label: "Solar Charge Controllers",
    short: "MPPT and PWM charge controllers for battery-based systems.",
    intro: "Controllers that charge your batteries safely from solar panels and protect them from overcharge.",
    icon: "M5 4h14v16H5zM9 8h6M9 12h6M9 16h3",
    brands: INVERTER_BRANDS,
    service: "off-grid-solar-systems",
    items: [
      item("mppt-charge-controllers", "MPPT Charge Controllers", "Maximum power point tracking controllers that harvest up to 30% more energy than PWM.", ["Higher energy harvest", "Wide input voltage", "Battery protection", "LCD display"], INVERTER_BRANDS, "off-grid-solar-systems"),
      item("pwm-charge-controllers", "PWM Charge Controllers", "Simple, affordable controllers for small solar and battery systems.", ["Low cost", "Overcharge protection", "Ideal for small systems", "Easy installation"], INVERTER_BRANDS, "off-grid-solar-systems"),
    ],
  },
  {
    slug: "solar-ev-chargers",
    image: "/stock/site-ev.webp",
    label: "Solar EV Chargers",
    short: "Solar-powered EV charging for homes, offices and businesses.",
    intro: "Charge your electric vehicle with clean solar power and cut running costs further.",
    icon: "M7 4h8v16H7zM15 9h2l2 3v5M11 8l-2 4h3l-2 4",
    brands: INVERTER_BRANDS,
    service: "on-grid-solar-systems",
    items: [
      item("solar-ev-charging-stations", "Solar EV Charging Stations", "AC EV chargers paired with rooftop or carport solar for homes and commercial sites.", ["Home and commercial chargers", "Solar carport option", "Smart scheduling", "Works with on-grid solar"], INVERTER_BRANDS, "on-grid-solar-systems"),
    ],
  },
  {
    slug: "solar-fencing",
    image: "/stock/site-fence.webp",
    label: "Solar Fencing",
    short: "Solar power fence energisers for farms and boundaries.",
    intro: "Solar-powered fencing that protects crops, farms and premises from animals and intruders.",
    icon: "M4 20V8l2-3 2 3v12M10 20V8l2-3 2 3v12M16 20V8l2-3 2 3v12M3 12h18M3 16h18",
    brands: BATTERY_BRANDS,
    service: "solar-pumping-system",
    items: [
      item("solar-fence-energisers", "Solar Fence Energisers", "Solar-charged energisers that send safe, non-lethal pulses through the fence wire.", ["Safe pulsed shock", "Battery backup for nights", "Low maintenance", "For farms and boundaries"], BATTERY_BRANDS, "solar-pumping-system"),
    ],
  },
];

export const BRANDS: Brand[] = [
  { slug: "adani", label: "Adani", short: "High-efficiency mono PERC and TOPCon solar modules.", logo: "/brands/adani.webp" },
  { slug: "tata", label: "Tata", short: "Tata Power Solar modules and solar solutions.", logo: "/brands/tata.svg" },
  { slug: "waaree", label: "Waaree", short: "One of India's largest solar module manufacturers.", logo: "/brands/waaree.webp" },
  { slug: "utl", label: "UTL", short: "Solar inverters, PCUs, batteries and solar products.", logo: "/brands/utl.webp" },
  { slug: "eastman", label: "Eastman", short: "Solar inverters, batteries and lighting.", logo: "/brands/eastman.webp" },
  { slug: "vikram-solar", label: "Vikram Solar", short: "Tier-1 solar modules for every scale.", logo: "/brands/vikram-solar.svg" },
  { slug: "polycab", label: "Polycab", short: "Solar cables, inverters and electrical accessories.", logo: "/brands/polycab.webp" },
  { slug: "microtek", label: "Microtek", short: "Solar inverters, PCUs and batteries.", logo: "/brands/microtek.svg" },
  { slug: "deye", label: "Deye", short: "Hybrid and string inverters with lithium battery support.", logo: "/brands/deye.svg" },
  { slug: "growatt", label: "Growatt", short: "On-grid, hybrid and string inverters.", logo: "/brands/growatt.webp" },
  { slug: "ksolare", label: "Ksolare", short: "Solar inverters and pump controllers.", logo: "/brands/ksolare.webp" },
  { slug: "renewsys", label: "RenewSys", short: "Indian-made high-efficiency solar modules.", logo: "/brands/renewsys.webp" },
  { slug: "rayzon-solar", label: "Rayzon Solar", short: "High-efficiency Indian-made solar modules.", logo: "/brands/rayzon.webp" },
  { slug: "premier-energies", label: "Premier Energies", short: "Indian-made high-efficiency solar cells and modules.", logo: "/brands/premier-energies.webp" },
  { slug: "havells", label: "Havells", short: "Solar inverters, cables and electrical accessories.", logo: "/brands/havells.svg" },
  { slug: "l-and-t", label: "L&T", short: "Electrical switchgear and protection for solar plants.", logo: "/brands/l-and-t.svg" },
  { slug: "supreme-solar", label: "Supreme Solar", short: "Solar modules for residential and commercial systems.", logo: "/brands/supreme-solar.webp" },
  { slug: "gautam-solar", label: "Gautam Solar", short: "Indian-made mono PERC and bifacial solar modules.", logo: "/brands/gautam-solar.webp" },
  { slug: "enertech", label: "Enertech", short: "Solar inverters, PCUs and battery storage.", logo: "/brands/enertech.webp" },
  { slug: "sungrow", label: "Sungrow", short: "String and hybrid inverters for every scale.", logo: "/brands/sungrow.svg" },
  { slug: "sail", label: "SAIL", short: "Steel for galvanised solar mounting structures.", logo: "/brands/sail.svg" },
];

export const productHref = (category: string, itemSlug?: string) =>
  itemSlug ? `/products/${category}/${itemSlug}` : `/products/${category}`;

export const brandHref = (slug: string) => `/products/brands/${slug}`;

export const findCategory = (slug: string) => PRODUCT_CATEGORIES.find((c) => c.slug === slug);

export const findBrand = (slug: string) => BRANDS.find((b) => b.slug === slug);

// Categories and items that list a brand.
export function brandCatalogue(brand: string) {
  return PRODUCT_CATEGORIES.map((c) => ({
    category: c,
    items: c.items.filter((i) => i.brands.includes(brand)),
  })).filter((g) => g.category.brands.includes(brand) || g.items.length > 0);
}

/** Product card photo on /products (Unsplash free licence; Deye / Supreme shots for batteries and ETC heaters). */
export const productItemImage = (slug: string) => `/products/items/${slug}.webp`;
