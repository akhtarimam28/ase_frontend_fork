// Page content for /industries/[segment] and /industries/[segment]/[sub].

import { EXTRA_INDUSTRIES, type ExtraIndustry } from "./industries-extra";

export type IndustryContent = {
  title: string;
  seoTitle: string;
  seoDesc: string;
  desc: string;
  overview: string[];
  needs: { title: string; desc: string }[];
  services: string[]; // service slugs from site-structure.ts
};

const IC = (title: string, seoTitle: string, desc: string, overview: string[], needs: [string, string][], services: string[]): IndustryContent => ({
  title,
  seoTitle,
  seoDesc: desc,
  desc,
  overview,
  needs: needs.map(([t, d]) => ({ title: t, desc: d })),
  services,
});

const BACKUP_TEXT = {
  VH: "Very high — battery backup strongly recommended.",
  H: "High — hybrid with lithium storage pays off.",
  M: "Moderate — battery for critical loads only.",
  L: "Low — on-grid gives the best payback.",
};

const fromExtra = (x: ExtraIndustry): IndustryContent =>
  IC(
    `Solar for ${x.label}`,
    `Solar for ${x.label} in Ranchi & Jharkhand`,
    x.short,
    [
      x.pitch,
      `For ${x.label.toLowerCase()} we usually recommend ${x.lead.toLowerCase()}, with a typical system size of ${x.size}.${x.covers ? ` We also serve ${x.covers}.` : ""} Survey, design, installation and after-sales service across Jharkhand.`,
    ],
    [
      ["Recommended System", x.lead],
      ["Typical Size", `${x.size} (indicative — final size depends on load and roof).`],
      ["Load Profile", x.load],
      ["Backup Need", BACKUP_TEXT[x.backup]],
    ],
    x.services,
  );

const BASE_CONTENT: Record<string, IndustryContent> = {
  residential: IC(
    "Solar for Homes & Housing Societies",
    "Residential Solar for Homes in Ranchi & Jharkhand",
    "Solar solutions for independent houses, villas, apartments and housing societies in Ranchi and Jharkhand, with PM Surya Ghar subsidy support.",
    [
      "Homeowners in Jharkhand face rising tariffs and frequent power cuts. Solar lets your family cut the bill and, with batteries, stay powered during outages.",
      "We help independent houses, villas, apartments and RWAs choose the right system — on-grid for savings, hybrid for backup — and handle the subsidy paperwork.",
    ],
    [["Lower Monthly Bills", "Offset up to 90% of grid consumption."], ["Backup During Cuts", "Hybrid systems keep essentials running."], ["Subsidy Support", "Up to ₹78,000 under PM Surya Ghar."], ["Hot Water", "Solar water heaters replace electric geysers."]],
    ["residential-solar-solutions", "on-grid-solar-systems", "hybrid-solar-systems", "rooftop-solar-systems", "solar-water-heater", "solar-energy-storage-battery-systems"],
  ),
  commercial: IC(
    "Solar for Commercial Buildings",
    "Commercial Solar for Hospitals, Hotels & Businesses in Jharkhand",
    "Solar for hospitals, hotels, restaurants, schools, offices and showrooms in Jharkhand — lower operating costs with capex or zero-investment RESCO.",
    [
      "Commercial buildings use most power in daylight hours, so solar delivers immediate, high savings on commercial tariffs.",
      "We design systems for hospitals needing reliable backup, hotels with high hot-water demand, and offices or schools with large unused roofs.",
    ],
    [["Daytime Load Match", "Solar generation aligns with business hours."], ["Reliable Backup", "Critical for hospitals and server rooms."], ["Tax Benefits", "40% accelerated depreciation."], ["Zero-Capex Option", "RESCO / PPA model available."]],
    ["commercial-solar-solutions", "hybrid-solar-systems", "solar-energy-storage-battery-systems", "solar-water-heater", "rooftop-solar-systems", "solar-street-light"],
  ),
  industrial: IC(
    "Solar for Factories & Industry",
    "Industrial Solar for Factories, Mills & Warehouses in Jharkhand",
    "Industrial solar power solutions for factories, manufacturing units, rice mills, flour mills, poultry farms, pharma units and warehouses.",
    [
      "For factories, power is a major cost. Industrial solar plants from 100 kW to multi-MW lock in low energy costs for 25 years.",
      "We engineer plants for heavy, continuous loads with DG synchronisation, HT/LT integration and long-term O&M.",
    ],
    [["High Power Cost", "Save ₹5-7 per unit versus grid."], ["Large Roof / Land", "Sheds and open land host big plants."], ["DG Synchronisation", "Seamless operation with existing gensets."], ["ESG Goals", "Lower carbon footprint for buyers and audits."]],
    ["industrial-solar-solutions", "epc-services", "solar-energy-storage-battery-systems", "rooftop-solar-systems", "solar-street-light", "solar-pumping-system"],
  ),
  hospitals: IC(
    "Solar for Hospitals",
    "Solar Panel for Hospitals with Backup | Astral Solar Jharkhand",
    "Hospital solar with battery backup for ICUs, OTs and critical loads, plus solar water heating for wards and kitchens.",
    ["Hospitals run 24×7 and cannot afford outages. Hybrid solar with battery storage cuts bills while protecting critical equipment.", "Solar water heaters add further savings for wards, laundries and kitchens."],
    [["Critical Backup", "Battery storage for ICU, OT and labs."], ["24×7 Load", "Daytime solar offsets heavy HVAC loads."], ["Hot Water", "Solar water heaters for wards and laundry."]],
    ["hybrid-solar-systems", "solar-energy-storage-battery-systems", "commercial-solar-solutions", "solar-water-heater"],
  ),
  hotels: IC(
    "Solar for Hotels & Resorts",
    "Solar for Hotels & Resorts in Jharkhand",
    "Cut energy and hot-water costs in hotels and resorts with rooftop solar and solar water heaters.",
    ["Hotels spend heavily on air-conditioning, lighting and hot water. Solar PV and solar water heaters reduce both.", "Green energy also improves your brand with eco-conscious guests."],
    [["AC & Lighting Load", "Rooftop solar offsets daytime consumption."], ["Hot Water Demand", "Solar water heaters for rooms and laundry."], ["Campus Lighting", "Solar street lights for driveways and lawns."]],
    ["commercial-solar-solutions", "solar-water-heater", "solar-street-light", "hybrid-solar-systems"],
  ),
  restaurants: IC(
    "Solar for Restaurants",
    "Solar for Restaurants & Cafes | Astral Solar Ranchi",
    "Reduce electricity bills for restaurants, cafes and cloud kitchens with on-grid and hybrid solar.",
    ["Refrigeration, kitchen exhausts and AC make restaurant bills high. Solar cuts those costs from day one.", "Hybrid systems keep cold storage and POS running during power cuts."],
    [["Refrigeration Load", "Daytime solar runs chillers and freezers."], ["Power Cuts", "Battery backup for POS and cold rooms."], ["Hot Water", "Solar water heaters for dishwashing."]],
    ["commercial-solar-solutions", "hybrid-solar-systems", "solar-water-heater"],
  ),
  "factory-manufacturing-units": IC(
    "Solar for Factories & Manufacturing Units",
    "Solar for Factories & Manufacturing Units | Industrial Solar Jharkhand",
    "Industrial rooftop and ground-mounted solar for factories and manufacturing units, including pharmaceutical, steel and plastics plants.",
    ["Manufacturing units have large sheds and heavy daytime loads — ideal for solar plants of 100 kW and above.", "We design for pharma, steel fabrication, plastics, food processing and other energy-intensive sectors."],
    [["Heavy Daytime Load", "Machines run when the sun shines."], ["Large Shed Roofs", "Ready space for big solar arrays."], ["DG & HT Integration", "Synchronised with existing infrastructure."]],
    ["industrial-solar-solutions", "epc-services", "solar-energy-storage-battery-systems"],
  ),
  "rice-mills": IC(
    "Solar for Rice Mills",
    "Solar for Rice Mills in Jharkhand",
    "Solar power plants for rice mills to cut electricity costs of hullers, polishers, dryers and sortex machines.",
    ["Rice mills run motor-heavy machinery for long hours. A solar plant on the godown roof or nearby land sharply reduces power cost.", "We size systems around your milling season and load profile."],
    [["Motor Loads", "Hullers, polishers and elevators."], ["Large Godown Roofs", "Space for 100-500 kW plants."], ["Seasonal Load", "Designed for milling schedules."]],
    ["industrial-solar-solutions", "epc-services", "rooftop-solar-systems"],
  ),
  "flour-mills": IC(
    "Solar for Flour Mills",
    "Solar for Flour Mills (Atta Chakki) | Astral Solar Jharkhand",
    "Solar systems for flour mills and atta chakkis to reduce grinding electricity costs.",
    ["Flour mills operate heavy grinding motors throughout the day — a perfect match for solar generation.", "From small chakkis to roller flour mills, we offer on-grid and hybrid systems."],
    [["Grinding Motors", "High daytime energy use."], ["Commercial Tariffs", "Fast payback on savings."], ["Power Cuts", "Hybrid options for continuity."]],
    ["industrial-solar-solutions", "on-grid-solar-systems", "hybrid-solar-systems"],
  ),
  "poultry-farms": IC(
    "Solar for Poultry Farms",
    "Solar for Poultry Farms in Jharkhand",
    "Solar for poultry farms — lighting, ventilation, brooding and water pumping with backup during power cuts.",
    ["Poultry sheds need continuous lighting, fans and water. Solar with battery backup protects birds during outages and cuts costs.", "Solar water pumps and street lights complete the farm setup."],
    [["Continuous Ventilation", "Fans and foggers through the day."], ["Backup Power", "Protect birds during power cuts."], ["Water Pumping", "Solar pumps for drinking water."]],
    ["solar-pumping-system", "solar-vfd-system", "off-grid-solar-systems", "hybrid-solar-systems", "solar-street-light"],
  ),
  warehouse: IC(
    "Solar for Warehouses",
    "Solar for Warehouses & Logistics Parks",
    "Rooftop solar for warehouses, cold storages and logistics parks with large metal-shed roofs.",
    ["Warehouses have vast, unshaded metal roofs — perfect for large solar plants with little structural work.", "Cold storages benefit even more due to heavy refrigeration loads."],
    [["Large Metal Roofs", "Lightweight shed mounting."], ["Refrigeration", "Cold storage loads match solar hours."], ["Yard Lighting", "Solar street lights for premises."]],
    ["industrial-solar-solutions", "rooftop-solar-systems", "solar-street-light", "solar-energy-storage-battery-systems"],
  ),
  "independent-houses": IC(
    "Solar for Independent Houses",
    "Rooftop Solar for Independent Houses in Ranchi",
    "Rooftop solar for independent houses in Ranchi and Jharkhand with up to ₹78,000 PM Surya Ghar subsidy.",
    ["Independent houses have full control of their roof, making them ideal for on-grid or hybrid solar.","We size the system from your bills and handle subsidy and net-metering."],
    [["Full Roof Access", "No society approvals needed."],["Subsidy", "Up to ₹78,000 under PM Surya Ghar."],["Backup Option", "Hybrid systems for power cuts."]],
    ["residential-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","rooftop-solar-systems","solar-water-heater"],
  ),
  "villas": IC(
    "Solar for Villas",
    "Solar for Villas & Bungalows | Astral Solar Ranchi",
    "Larger solar and battery systems for villas and bungalows with high AC and appliance loads.",
    ["Villas use more power for AC, pumps and appliances, so a larger system delivers bigger savings.","Elevated structures keep terraces usable, and hybrid batteries keep the home running in outages."],
    [["High Load", "5-10 kW+ systems."],["Elevated Structures", "Keep terrace space usable."],["Full Backup", "Lithium storage for whole-home backup."]],
    ["residential-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","rooftop-solar-systems","solar-water-heater"],
  ),
  "apartments": IC(
    "Solar for Apartments",
    "Solar for Apartments in Ranchi",
    "Solar for apartment common areas — lifts, pumps and lighting — to cut maintenance bills.",
    ["Apartments can use rooftop solar to power common loads like lifts, water pumps and corridor lighting.","This lowers monthly maintenance charges for every resident."],
    [["Common Area Load", "Lifts, pumps and lighting."],["Lower Maintenance", "Reduces society bills."],["Shared Roof", "Designed for multi-owner roofs."]],
    ["residential-solar-solutions","on-grid-solar-systems","rooftop-solar-systems","amc-support-services"],
  ),
  "housing-society": IC(
    "Solar for Housing Societies",
    "Solar for Housing Societies & RWAs",
    "Rooftop solar for housing societies and RWAs, with support for approvals and group net-metering.",
    ["Housing societies can install a single plant for common loads under the RWA subsidy scheme.","We prepare structural and electrical drawings for committee approval."],
    [["RWA Approval", "Drawings and documentation."],["Group Subsidy", "Support for society schemes."],["Common Loads", "Lifts, pumps, lighting."]],
    ["residential-solar-solutions","on-grid-solar-systems","rooftop-solar-systems","amc-support-services"],
  ),
  "farmhouses": IC(
    "Solar for Farmhouses",
    "Solar for Farmhouses in Jharkhand",
    "Off-grid and hybrid solar with water pumps for farmhouses where grid supply is weak.",
    ["Farmhouses often have unreliable grid supply. Off-grid or hybrid solar with batteries keeps power available.","Solar water pumps add free irrigation."],
    [["Weak Grid", "Off-grid and hybrid options."],["Water Pumping", "Solar pumps for irrigation."],["Lighting", "Solar street lights for the property."]],
    ["off-grid-solar-systems","hybrid-solar-systems","solar-pumping-system","solar-street-light"],
  ),
  "shop": IC(
    "Solar for Shops",
    "Solar for Shops in Ranchi",
    "Rooftop solar for shops to cut commercial electricity bills and keep lights on during cuts.",
    ["Shops pay commercial tariffs, so solar delivers quick savings.","Hybrid systems keep lights, billing and fridges running during power cuts."],
    [["Commercial Tariff", "Faster payback."],["Power Cuts", "Backup for billing and lights."],["Small Roof", "Compact high-efficiency panels."]],
    ["commercial-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "office": IC(
    "Solar for Offices",
    "Solar for Offices in Ranchi & Jharkhand",
    "Solar for offices to offset daytime AC, computer and lighting loads.",
    ["Offices run mainly in daylight hours, so solar covers most of their consumption.","Battery backup protects computers and servers."],
    [["Daytime Load", "Matches office hours."],["IT Backup", "Protects computers and servers."],["Tax Benefit", "Accelerated depreciation."]],
    ["commercial-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "showrooms": IC(
    "Solar for Showrooms",
    "Solar for Showrooms | Astral Solar Ranchi",
    "Solar for showrooms with heavy lighting and AC loads during business hours.",
    ["Showrooms use bright lighting and AC all day — a strong match for solar.","Lower bills improve margins month after month."],
    [["Lighting & AC", "High daytime consumption."],["Brand Image", "Visible green credentials."],["Backup", "Hybrid option for power cuts."]],
    ["commercial-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "clinics": IC(
    "Solar for Clinics",
    "Solar for Clinics with Backup",
    "Hybrid solar for clinics and diagnostic centres to protect equipment and cut bills.",
    ["Clinics need uninterrupted power for equipment, refrigeration and lighting.","Hybrid systems with lithium batteries provide instant backup."],
    [["Critical Equipment", "Battery backup."],["Refrigeration", "Vaccine and medicine storage."],["Lower Bills", "Commercial tariff savings."]],
    ["commercial-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "petrol-pumps": IC(
    "Solar for Petrol Pumps",
    "Solar-Powered Petrol Pump Systems",
    "Solar for fuel stations — canopy or rooftop systems powering dispensers, lighting and offices.",
    ["Petrol pumps run long hours with lighting, dispensers and air compressors.","Solar on the canopy or office roof cuts outlet operating costs."],
    [["Long Hours", "High daily consumption."],["Canopy Space", "Ready mounting area."],["Backup", "Keeps dispensers running."]],
    ["commercial-solar-solutions","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "business-parks": IC(
    "Solar for Business Parks",
    "Solar for Business Parks",
    "Large rooftop and car-park solar for business parks and commercial complexes.",
    ["Business parks have large roofs and car parks that can host big solar plants.","Shared generation lowers common-area and tenant costs."],
    [["Large Area", "Roofs and car-park canopies."],["Common Loads", "Lifts, HVAC, lighting."],["RESCO", "Zero-investment option."]],
    ["commercial-solar-solutions","on-grid-solar-systems","hybrid-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "marriage-halls": IC(
    "Solar for Marriage Halls",
    "Solar for Marriage Halls & Banquets",
    "Solar and battery systems for marriage halls and banquets with heavy lighting and AC loads.",
    ["Marriage halls use heavy lighting, AC and kitchen loads, often with DG backup.","Solar with storage cuts both grid and diesel costs."],
    [["Event Loads", "Lighting, AC, kitchens."],["Diesel Saving", "Reduce DG usage."],["Hot Water", "Solar water heaters for kitchens."]],
    ["commercial-solar-solutions","hybrid-solar-systems","solar-energy-storage-battery-systems","solar-water-heater"],
  ),
  "schools-colleges-universities-institutions": IC(
    "Solar for Schools, Colleges & Institutions",
    "Solar for Schools, Colleges & Universities",
    "Rooftop solar for schools, colleges, universities and institutions — lower bills and a live learning tool.",
    ["Educational campuses operate in daylight and have large roofs, making solar a natural fit.","Solar also gives students a working example of clean energy."],
    [["Daytime Use", "Classes run in sunlight hours."],["Large Roofs", "Classrooms and hostels."],["Campus Lighting", "Solar street lights."]],
    ["commercial-solar-solutions","rooftop-solar-systems","solar-street-light","solar-water-heater"],
  ),
  "ngos": IC(
    "Solar for NGOs",
    "Solar for NGOs | Astral Solar Jharkhand",
    "Affordable solar solutions for NGOs, community centres and rural projects.",
    ["NGOs can reduce running costs and bring reliable power to community projects with solar.","Off-grid systems and street lights work well in rural areas."],
    [["Low Running Cost", "Free power after payback."],["Rural Reach", "Off-grid systems."],["Community Lighting", "Solar street lights."]],
    ["off-grid-solar-systems","solar-street-light","commercial-solar-solutions","solar-pumping-system"],
  ),
  "trusts": IC(
    "Solar for Trusts",
    "Solar for Trusts, Temples & Religious Institutions",
    "Solar for trusts, temples and religious institutions to lower long-term operating costs.",
    ["Trusts and religious institutions benefit from predictable, low energy costs for decades.","Rooftop solar and solar water heaters reduce monthly expenses."],
    [["Long-Term Savings", "25-year asset."],["Hot Water", "Solar water heaters."],["Lighting", "Solar street lights for premises."]],
    ["commercial-solar-solutions","rooftop-solar-systems","solar-water-heater","solar-street-light"],
  ),
  "processing-units": IC(
    "Solar for Processing Units",
    "Solar for Food & Agro Processing Units",
    "Industrial solar for food, agro and other processing units with heavy motor loads.",
    ["Processing units run motors, dryers and conveyors through the day.","A rooftop or ground-mounted solar plant cuts these costs sharply."],
    [["Motor Loads", "Daytime machinery."],["Shed Roofs", "Ready mounting space."],["Fast Payback", "High tariff savings."]],
    ["industrial-solar-solutions","epc-services","rooftop-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "steel-units": IC(
    "Solar for Steel Units",
    "Solar for Steel & Fabrication Units | Astral Solar Jharkhand",
    "Solar for steel fabrication and rolling units to reduce high industrial power costs.",
    ["Steel and fabrication units in Jharkhand face high energy bills.","Large shed-mounted solar plants offset a significant share of daytime demand."],
    [["Heavy Load", "Welding and machinery."],["Large Sheds", "Big plant capacity."],["HT Integration", "Grid and DG sync."]],
    ["industrial-solar-solutions","epc-services","rooftop-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "cold-storage": IC(
    "Solar for Cold Storage",
    "Solar for Cold Storage | Astral Solar Jharkhand",
    "Solar for cold storages with continuous refrigeration loads.",
    ["Cold storages run refrigeration around the clock, making power their largest cost.","Solar offsets daytime load, and storage can cover peak hours."],
    [["24×7 Refrigeration", "High constant load."],["Large Roof", "Ideal for big plants."],["Storage", "Battery support for peaks."]],
    ["industrial-solar-solutions","epc-services","rooftop-solar-systems","solar-energy-storage-battery-systems","amc-support-services"],
  ),
  "dairy-farms": IC(
    "Solar for Dairy Farms",
    "Solar for Dairy Farms",
    "Solar for dairy farms — milk chilling, pumps, lighting and hot water.",
    ["Dairy farms need power for milk chillers, water pumps and lighting.","Solar with batteries keeps chilling running and cuts diesel costs."],
    [["Milk Chilling", "Continuous cooling."],["Water Pumps", "Solar pumps."],["Hot Water", "Solar water heaters for cleaning."]],
    ["solar-pumping-system","solar-vfd-system","hybrid-solar-systems","solar-water-heater","off-grid-solar-systems"],
  ),
  "automobile-workshops": IC(
    "Solar for Automobile Workshops",
    "Solar for Automobile Workshops & Service Centres",
    "Solar for automobile workshops and service centres running compressors and tools.",
    ["Workshops run compressors, lifts and power tools during working hours.","Rooftop solar cuts these daytime costs."],
    [["Compressors & Tools", "Daytime machinery."],["Shed Roofs", "Easy mounting."],["Backup", "Keep work going during cuts."]],
    ["commercial-solar-solutions","industrial-solar-solutions","hybrid-solar-systems"],
  ),
  "rainwater-harvesting-companies": IC(
    "Solar for Rainwater Harvesting Companies",
    "Solar for Rainwater Harvesting & Water Projects",
    "Solar pumping and power for rainwater harvesting and water management projects.",
    ["Water projects need reliable pumping, often at remote sites.","Solar pumps and off-grid systems make them self-sufficient."],
    [["Pumping", "Solar water pumps."],["Remote Sites", "Off-grid power."],["Low Running Cost", "No diesel needed."]],
    ["solar-pumping-system","off-grid-solar-systems","epc-services"],
  ),
};

export const INDUSTRY_CONTENT: Record<string, IndustryContent> = {
  ...Object.fromEntries(EXTRA_INDUSTRIES.map((x) => [x.slug, fromExtra(x)])),
  ...BASE_CONTENT,
};
