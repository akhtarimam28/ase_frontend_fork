// Page content for /services/[slug]. Navigation metadata lives in site-structure.ts.

type Bullet = { label: string; desc: string };
type Benefit = { value: string; label: string; desc: string };
type Capacity = { capacity: string; area: string; daily: string; monthly: string; idealFor: string };
type Step = { title: string; desc: string; icon: string };

export type ServiceContent = {
  seoTitle: string;
  seoDesc: string;
  eyebrow: string;
  headline: string;
  desc: string;
  bullets: Bullet[];
  benefits: Benefit[];
  overview: string[];
  requirements?: Step[];
  served: string[];
  steps: string[];
  configs: { title: string; desc: string; highlighted?: boolean }[];
  capacityNote?: string;
  capacity?: Capacity[];
  tech: { name: string; desc: string }[];
  roiIntro: string;
  roi: { label: string; value: string }[];
  process?: Step[];
};

const I = {
  check: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  roof: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  chart: "M3 17l6-6 4 4 8-8M21 7v6h-6",
  home: "M4 21V8l8-5 8 5v13M9 21v-8h6v8",
  doc: "M2.25 8.25h19.5M2.25 9h19.5",
  wrench: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877",
  box: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75",
};

export const DEFAULT_REQUIREMENTS: Step[] = [
  { title: "Shadow-Free Space", icon: I.check, desc: "We map usable rooftop or ground area free from trees, tanks and building shadows to maximise daily generation." },
  { title: "Structural Integrity", icon: I.roof, desc: "Mounting is designed for your RCC terrace, tin shed or sloped roof and checked against local wind loads." },
  { title: "Sanctioned Load", icon: I.bolt, desc: "System size is matched to your JBVNL / DISCOM sanctioned load so approvals go through without delay." },
  { title: "Consumption Pattern", icon: I.chart, desc: "Twelve months of bills tell us your day/night usage, so we size panels and batteries correctly." },
];

export const DEFAULT_PROCESS: Step[] = [
  { title: "Free Site Survey", icon: I.check, desc: "Roof measurement, shadow analysis and bill review at no cost anywhere in Ranchi and Jharkhand." },
  { title: "Design & Quote", icon: I.chart, desc: "A custom layout, generation estimate and transparent quotation within 48 hours." },
  { title: "Subsidy & Approvals", icon: I.doc, desc: "We file PM Surya Ghar / PM-KUSUM subsidy, DISCOM and net-metering applications for you." },
  { title: "Material Delivery", icon: I.box, desc: "Tier-1 ALMM-listed panels, inverters and structures delivered with quality checks." },
  { title: "Installation", icon: I.bolt, desc: "Certified engineers complete structure, cabling and earthing safely and on schedule." },
  { title: "Commissioning & AMC", icon: I.wrench, desc: "Testing, net-meter installation, app monitoring setup and annual maintenance support." },
];

const STD_TECH = {
  panels: { name: "Tier-1 Solar Panels", desc: "Mono PERC / TOPCon / bifacial ALMM-listed modules with 25-year performance warranty." },
  inverter: { name: "Grid-Tie Inverters", desc: "Efficient string inverters with Wi-Fi monitoring on your phone." },
  hybridInv: { name: "Hybrid Inverters", desc: "Inverters that manage solar, battery and grid together with automatic switchover." },
  battery: { name: "Lithium Batteries", desc: "LiFePO4 battery packs with 6,000+ cycles and zero maintenance." },
  structure: { name: "GI Mounting Structure", desc: "Hot-dip galvanised steel or aluminium structures engineered for local wind speeds." },
  bos: { name: "ACDB / DCDB & Earthing", desc: "Protected distribution boxes with surge protection, lightning arrestor and earthing." },
};

const RESIDENTIAL_CAPACITY: Capacity[] = [
  { capacity: "1 kW", area: "~100 sq ft", daily: "~4 units", monthly: "~120 units", idealFor: "Small homes" },
  { capacity: "2 kW", area: "~200 sq ft", daily: "~8 units", monthly: "~240 units", idealFor: "1-2 BHK homes" },
  { capacity: "3 kW", area: "~300 sq ft", daily: "~12 units", monthly: "~360 units", idealFor: "3 BHK homes" },
  { capacity: "5 kW", area: "~500 sq ft", daily: "~20 units", monthly: "~600 units", idealFor: "Large homes with AC" },
  { capacity: "10 kW", area: "~1,000 sq ft", daily: "~40 units", monthly: "~1,200 units", idealFor: "Bungalows & villas" },
];

const COMMERCIAL_CAPACITY: Capacity[] = [
  { capacity: "10 kW", area: "~1,000 sq ft", daily: "~40 units", monthly: "~1,200 units", idealFor: "Shops & clinics" },
  { capacity: "25 kW", area: "~2,500 sq ft", daily: "~100 units", monthly: "~3,000 units", idealFor: "Offices & restaurants" },
  { capacity: "50 kW", area: "~5,000 sq ft", daily: "~200 units", monthly: "~6,000 units", idealFor: "Hotels & schools" },
  { capacity: "100 kW", area: "~10,000 sq ft", daily: "~400 units", monthly: "~12,000 units", idealFor: "Hospitals & malls" },
];

const INDUSTRIAL_CAPACITY: Capacity[] = [
  { capacity: "100 kW", area: "~10,000 sq ft", daily: "~400 units", monthly: "~12,000 units", idealFor: "Small factories" },
  { capacity: "250 kW", area: "~25,000 sq ft", daily: "~1,000 units", monthly: "~30,000 units", idealFor: "Rice & flour mills" },
  { capacity: "500 kW", area: "~50,000 sq ft", daily: "~2,000 units", monthly: "~60,000 units", idealFor: "Manufacturing units" },
  { capacity: "1 MW", area: "~4 acres", daily: "~4,000 units", monthly: "~1,20,000 units", idealFor: "Large plants & parks" },
];

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  "residential-solar-solutions": {
    seoTitle: "Residential Solar System in Ranchi, Jharkhand",
    seoDesc: "Home rooftop solar in Ranchi and across Jharkhand with up to ₹78,000 PM Surya Ghar subsidy, easy EMI and 25-year panel warranty.",
    eyebrow: "Residential Solar",
    headline: "Power Your Home, Save Up To 90% On Bills",
    desc: "End-to-end rooftop solar for homes, villas and housing societies in Ranchi and Jharkhand — subsidy, net-metering and paperwork handled for you.",
    bullets: [
      { label: "Up to ₹78,000", desc: "Subsidy under PM Surya Ghar Muft Bijli Yojana." },
      { label: "Easy EMI", desc: "Bank financing with low upfront payment." },
      { label: "Free Site Survey", desc: "Roof check and bill analysis at no cost." },
      { label: "25-Year Warranty", desc: "On Tier-1 solar panels, plus 5-year service." },
    ],
    benefits: [
      { value: "70-90%", label: "Bill Reduction", desc: "From the first month" },
      { value: "3-5 yr", label: "Payback", desc: "Then 20+ years of free power" },
      { value: "₹78,000", label: "Subsidy", desc: "PM Surya Ghar scheme" },
      { value: "25 yr", label: "Panel Life", desc: "Performance warranty" },
    ],
    overview: [
      "Electricity tariffs keep rising and power cuts are common. A rooftop solar system lets your home generate its own power and offset most of your monthly JBVNL bill.",
      "Astral Solar manages everything — site survey, design, subsidy application, DISCOM approval, installation and net-metering — so you just enjoy lower bills.",
    ],
    served: ["Independent Houses", "Villas & Bungalows", "Apartments & Societies", "Farmhouses"],
    steps: [
      "Solar panels on your roof convert sunlight into DC electricity.",
      "An inverter converts DC into AC power for household use.",
      "Your appliances run on solar first; surplus goes to the grid.",
      "The net-meter records export and import, reducing your bill.",
    ],
    configs: [
      { title: "On-Grid (Bill Saving)", desc: "Best value with net-metering and full subsidy eligibility.", highlighted: true },
      { title: "Hybrid (Saving + Backup)", desc: "Adds battery backup so your home runs during power cuts." },
    ],
    capacityNote: "A 3 kW system is the most popular choice for a typical 3 BHK home, producing around 360 units per month.",
    capacity: RESIDENTIAL_CAPACITY,
    tech: [STD_TECH.panels, STD_TECH.inverter, STD_TECH.structure, STD_TECH.bos, STD_TECH.battery],
    roiIntro: "For a typical 3 kW home system, payback comes in 3-5 years, followed by two decades of nearly free electricity.",
    roi: [
      { label: "Bill Offset", value: "Up to 90% of monthly consumption." },
      { label: "Subsidy", value: "₹30,000 per kW up to 2 kW, ₹78,000 maximum for 3 kW and above." },
      { label: "Payback", value: "3-5 years via net-metering credits." },
      { label: "Maintenance", value: "Simple panel cleaning; AMC available." },
    ],
  },

  "commercial-solar-solutions": {
    seoTitle: "Commercial Solar System in Ranchi, Jharkhand",
    seoDesc: "Commercial rooftop solar for shops, offices, hotels, hospitals and schools in Jharkhand. Cut daytime electricity costs with accelerated depreciation benefits.",
    eyebrow: "Commercial Solar",
    headline: "Lower Operating Costs For Your Business",
    desc: "Rooftop solar for shops, offices, hotels, hospitals, schools and showrooms — designed around your daytime load to deliver the fastest payback.",
    bullets: [
      { label: "40% Accelerated Depreciation", desc: "Tax benefit for businesses in the first year." },
      { label: "RESCO / PPA Option", desc: "Zero investment — pay only for units generated." },
      { label: "Fast Payback", desc: "Typically 3-4 years on commercial tariffs." },
      { label: "Remote Monitoring", desc: "Track generation and savings online." },
    ],
    benefits: [
      { value: "50-80%", label: "Bill Reduction", desc: "On daytime consumption" },
      { value: "3-4 yr", label: "Payback", desc: "On commercial tariffs" },
      { value: "40%", label: "Depreciation", desc: "Accelerated tax benefit" },
      { value: "₹0", label: "RESCO Capex", desc: "Zero investment model" },
    ],
    overview: [
      "Commercial buildings use most of their power during the day — exactly when solar generates. That makes commercial solar one of the highest-return investments for a business.",
      "Choose a capex purchase with tax benefits, or the RESCO model where Astral owns and maintains the plant and you pay a fixed, lower tariff per unit.",
    ],
    served: ["Hospitals", "Hotels & Restaurants", "Schools & Colleges", "Offices & Showrooms"],
    steps: [
      "Panels on the roof or car-park generate DC power during business hours.",
      "Commercial string inverters convert it to 3-phase AC.",
      "Power feeds your main LT panel and runs your load directly.",
      "Excess is exported under net/gross metering as per JSERC rules.",
    ],
    configs: [
      { title: "Capex Ownership", desc: "Own the plant, claim depreciation and maximise long-term savings.", highlighted: true },
      { title: "RESCO / PPA", desc: "Zero investment; pay only for solar units at a tariff below the grid." },
    ],
    capacityNote: "Most commercial buildings install 25-100 kW depending on roof area and daytime load.",
    capacity: COMMERCIAL_CAPACITY,
    tech: [STD_TECH.panels, STD_TECH.inverter, STD_TECH.structure, STD_TECH.bos, { name: "Online Monitoring", desc: "Plant-level dashboards with alerts and monthly generation reports." }],
    roiIntro: "Commercial tariffs are higher than residential, so every unit of solar saves more and payback is faster.",
    roi: [
      { label: "Bill Offset", value: "50-80% of daytime consumption." },
      { label: "Tax Benefit", value: "40% accelerated depreciation in year one." },
      { label: "Payback", value: "3-4 years on capex model." },
      { label: "RESCO", value: "Immediate savings with zero upfront cost." },
    ],
  },

  "industrial-solar-solutions": {
    seoTitle: "Industrial Solar Solutions for Factories in Jharkhand",
    seoDesc: "Industrial solar power plants from 100 kW to multi-MW for factories, rice mills, flour mills, pharma units and warehouses across Jharkhand and India.",
    eyebrow: "Industrial Solar",
    headline: "Industrial Solar Power Solutions For Factories",
    desc: "Turnkey industrial solar from 100 kW to multi-MW for manufacturing units, rice and flour mills, cold storages, pharma plants and warehouses.",
    bullets: [
      { label: "100 kW – 10 MW+", desc: "Rooftop, ground-mounted and open-access plants." },
      { label: "HT/LT Integration", desc: "Synchronised with your transformer and DG sets." },
      { label: "40% Depreciation", desc: "Accelerated depreciation tax benefit." },
      { label: "O&M Contracts", desc: "Long-term performance guarantee and maintenance." },
    ],
    benefits: [
      { value: "₹5-7", label: "Saved / Unit", desc: "Versus industrial tariffs" },
      { value: "3-4 yr", label: "Payback", desc: "On capex investment" },
      { value: "25 yr", label: "Plant Life", desc: "Predictable energy cost" },
      { value: "ESG", label: "Compliance", desc: "Lower carbon footprint" },
    ],
    overview: [
      "Energy is one of the largest operating costs for any factory. An industrial solar plant locks in your power cost for 25 years and protects margins from tariff hikes.",
      "Our engineering team designs plants for heavy loads — rice mills, flour mills, cold storages, pharmaceutical units and steel fabrication — with DG synchronisation and zero-export controllers where needed.",
    ],
    served: ["Manufacturing Units", "Rice & Flour Mills", "Cold Storages", "Warehouses"],
    steps: [
      "Large shed or ground-mounted arrays generate DC power.",
      "Industrial string or central inverters convert it to 3-phase AC.",
      "Power is synchronised with your LT/HT panel and DG sets.",
      "Monitoring and zero-export controls optimise usage and safety.",
    ],
    configs: [
      { title: "Rooftop Shed Plant", desc: "Uses existing factory roofs — no extra land needed.", highlighted: true },
      { title: "Ground-Mounted / Open Access", desc: "Larger plants on your own land or a remote solar park." },
    ],
    capacityNote: "Roughly 100 sq ft of shadow-free roof is needed per kW; ground plants need about 4 acres per MW.",
    capacity: INDUSTRIAL_CAPACITY,
    tech: [{ name: "Bifacial / TOPCon Modules", desc: "High-wattage modules for maximum yield per sq ft." }, { name: "Industrial Inverters", desc: "50-350 kW string inverters with high efficiency." }, STD_TECH.structure, { name: "HT/LT Switchgear", desc: "Transformers, VCBs and protection for grid synchronisation." }, { name: "SCADA Monitoring", desc: "Real-time plant monitoring and performance analytics." }],
    roiIntro: "Industrial solar typically returns 25-30% per year on investment, with power cost locked for 25 years.",
    roi: [
      { label: "Savings", value: "₹5-7 per unit versus grid tariff." },
      { label: "Tax Benefit", value: "40% accelerated depreciation." },
      { label: "Payback", value: "3-4 years." },
      { label: "Finance", value: "Capex, RESCO/PPA and bank loan options." },
    ],
  },

  "on-grid-solar-systems": {
    seoTitle: "On-Grid Solar System in Ranchi | Reduce Electricity Bill",
    seoDesc: "Grid-tied on-grid solar system with net-metering to reduce your electricity bill. Subsidy eligible. Installation across Ranchi and Jharkhand.",
    eyebrow: "On-Grid Solar System",
    headline: "Reduce Your Electricity Bill With On-Grid Solar",
    desc: "A grid-connected solar system with net-metering — the most affordable way to cut your power bill, with full government subsidy eligibility.",
    bullets: [
      { label: "Lowest Cost", desc: "No batteries — lowest price per kW." },
      { label: "Net-Metering", desc: "Export extra units and earn bill credits." },
      { label: "Subsidy Eligible", desc: "Up to ₹78,000 for homes." },
      { label: "Low Maintenance", desc: "Only periodic panel cleaning." },
    ],
    benefits: [
      { value: "90%", label: "Bill Saving", desc: "On right-sized systems" },
      { value: "₹0", label: "Battery Cost", desc: "Uses grid as storage" },
      { value: "3-5 yr", label: "Payback", desc: "Fastest among systems" },
      { value: "25 yr", label: "Life", desc: "Panel warranty" },
    ],
    overview: [
      "An on-grid system works with your electricity connection. During the day, solar powers your load; extra units go to the grid and are adjusted in your bill through a bi-directional net-meter.",
      "Because there are no batteries, the on-grid system has the lowest cost and best return. Note: it switches off during a power cut for grid safety — choose hybrid if you need backup.",
    ],
    served: ["Homes", "Shops & Offices", "Schools", "Factories"],
    steps: [
      "Panels generate DC electricity from sunlight.",
      "A grid-tie inverter converts DC to AC synchronised with the grid.",
      "Your load uses solar first; surplus flows to the grid.",
      "The net-meter calculates net units and lowers your bill.",
    ],
    configs: [
      { title: "Best For", desc: "Areas with reliable grid supply where the goal is bill reduction.", highlighted: true },
      { title: "Not For", desc: "Locations with frequent long power cuts — consider hybrid instead." },
    ],
    capacity: RESIDENTIAL_CAPACITY,
    tech: [STD_TECH.panels, STD_TECH.inverter, STD_TECH.structure, STD_TECH.bos, { name: "Bi-Directional Net-Meter", desc: "DISCOM-approved meter for import/export accounting." }],
    roiIntro: "On-grid systems give the best return per rupee invested because no battery replacement is ever needed.",
    roi: [
      { label: "Bill Offset", value: "Up to 90%." },
      { label: "Subsidy", value: "PM Surya Ghar eligible for homes." },
      { label: "Payback", value: "3-5 years." },
      { label: "Running Cost", value: "Near zero." },
    ],
  },

  "off-grid-solar-systems": {
    seoTitle: "Off-Grid Solar System with Battery Backup in Ranchi",
    seoDesc: "Off-grid solar system with battery for power backup and areas without grid supply. Solar inverter and battery solutions across Jharkhand.",
    eyebrow: "Off-Grid Solar System",
    headline: "24×7 Power Backup With Off-Grid Solar",
    desc: "Battery-based solar systems that keep lights, fans and appliances running during power cuts — or provide complete independence where there is no grid.",
    bullets: [
      { label: "Battery Backup", desc: "Power during cuts, day and night." },
      { label: "No Grid Needed", desc: "Ideal for villages, farms and remote sites." },
      { label: "Lithium or Tubular", desc: "Choose battery type to match budget." },
      { label: "Replace DG Sets", desc: "Cut diesel cost and noise." },
    ],
    benefits: [
      { value: "24×7", label: "Power", desc: "With right battery sizing" },
      { value: "0", label: "Grid Dependence", desc: "Fully independent" },
      { value: "-80%", label: "Diesel Cost", desc: "Versus DG backup" },
      { value: "6,000+", label: "Cycles", desc: "With LiFePO4 batteries" },
    ],
    overview: [
      "An off-grid solar system stores solar energy in batteries so you have power whenever you need it — whether the grid is down or does not exist at all.",
      "We size panels, solar inverter (PCU/MPPT) and battery bank based on your essential load and required backup hours, so the system performs through cloudy days too.",
    ],
    served: ["Rural Homes", "Farmhouses", "Telecom & Remote Sites", "Shops with Power Cuts"],
    steps: [
      "Panels charge the battery bank through an MPPT solar charge controller.",
      "An off-grid inverter / PCU converts battery DC to AC.",
      "Your load runs from solar and battery at all times.",
      "Optional grid or DG charging for extended cloudy periods.",
    ],
    configs: [
      { title: "Lithium (LiFePO4)", desc: "Long life, compact and maintenance-free.", highlighted: true },
      { title: "Tubular Lead-Acid", desc: "Lower upfront cost; needs periodic water top-up." },
    ],
    tech: [STD_TECH.panels, { name: "Off-Grid Inverter / PCU", desc: "Power conditioning unit with built-in MPPT charge controller." }, STD_TECH.battery, STD_TECH.structure, STD_TECH.bos],
    roiIntro: "Off-grid systems are an investment in reliability — and quickly pay back where diesel generators are the alternative.",
    roi: [
      { label: "Backup", value: "Sized for your essential load and hours." },
      { label: "Diesel Saving", value: "Up to 80% versus DG sets." },
      { label: "Battery Life", value: "10+ years with lithium." },
      { label: "Grid Bill", value: "Not applicable — fully independent." },
    ],
  },

  "hybrid-solar-systems": {
    seoTitle: "Hybrid Solar System – Bill Saving + Battery Backup",
    seoDesc: "Hybrid solar system with hybrid inverter and lithium battery: reduce electricity bills and get backup during power cuts. Installed across Jharkhand.",
    eyebrow: "Hybrid Solar System",
    headline: "Save On Bills And Stay Powered During Cuts",
    desc: "The best of both worlds: grid-connected for bill savings with net-metering, plus battery backup that keeps essentials running during outages.",
    bullets: [
      { label: "Bill Reduction", desc: "Net-metering just like on-grid." },
      { label: "Automatic Backup", desc: "Seamless switch to battery in power cuts." },
      { label: "Smart Hybrid Inverter", desc: "Manages solar, battery and grid." },
      { label: "Expandable", desc: "Add more battery capacity later." },
    ],
    benefits: [
      { value: "70-90%", label: "Bill Saving", desc: "With net-metering" },
      { value: "0 sec", label: "Switchover", desc: "UPS-grade transfer" },
      { value: "10 yr+", label: "Battery Life", desc: "LiFePO4 chemistry" },
      { value: "2-in-1", label: "System", desc: "Saving + backup" },
    ],
    overview: [
      "A hybrid solar system combines an on-grid system with battery storage. During the day solar runs your home and charges the battery; surplus is exported to the grid.",
      "When the grid fails, the hybrid inverter instantly switches to battery so lights, fans, Wi-Fi, fridge and other essentials keep working.",
    ],
    served: ["Homes with Power Cuts", "Clinics & Hospitals", "Offices", "Shops & Showrooms"],
    steps: [
      "Panels generate DC power during the day.",
      "The hybrid inverter supplies the load and charges batteries.",
      "Excess energy is exported to the grid via net-meter.",
      "During outages, batteries power your essential loads automatically.",
    ],
    configs: [
      { title: "Essential Load Backup", desc: "Lights, fans, fridge and Wi-Fi — the most popular setup.", highlighted: true },
      { title: "Full Home Backup", desc: "Larger battery bank to run AC and heavy appliances." },
    ],
    capacity: RESIDENTIAL_CAPACITY,
    tech: [STD_TECH.panels, STD_TECH.hybridInv, STD_TECH.battery, STD_TECH.structure, STD_TECH.bos],
    roiIntro: "Hybrid costs more than on-grid because of batteries, but replaces your inverter-battery and DG backup while still cutting bills.",
    roi: [
      { label: "Bill Offset", value: "Up to 90%." },
      { label: "Backup", value: "4-10 hours for essential loads." },
      { label: "Payback", value: "4-6 years." },
      { label: "Replaces", value: "Home inverter and DG set." },
    ],
  },

  "rooftop-solar-systems": {
    seoTitle: "Rooftop Solar Installation in Ranchi – Cost & Price",
    seoDesc: "Rooftop solar system installation in Ranchi and Jharkhand for RCC, tin-shed and elevated roofs. Get rooftop solar cost, subsidy and free site survey.",
    eyebrow: "Rooftop Solar",
    headline: "Rooftop Solar Engineered For Your Roof",
    desc: "RCC terraces, tin sheds or elevated structures — we design rooftop solar that is safe, leak-free and optimised for maximum generation.",
    bullets: [
      { label: "Any Roof Type", desc: "RCC, metal shed, tile and elevated designs." },
      { label: "Leak-Proof Mounting", desc: "Non-penetrating and sealed fixing options." },
      { label: "Wind-Load Tested", desc: "Structures rated for 150 km/h winds." },
      { label: "Transparent Price", desc: "Clear per-kW rooftop solar cost." },
    ],
    benefits: [
      { value: "100 sq ft", label: "Per kW", desc: "Shadow-free area needed" },
      { value: "2-4 days", label: "Install Time", desc: "For residential" },
      { value: "150 km/h", label: "Wind Rating", desc: "Structure design" },
      { value: "25 yr", label: "Warranty", desc: "On panels" },
    ],
    overview: [
      "Your roof is unused space that can produce electricity for 25 years. Rooftop solar needs no extra land and can be installed on homes, schools, shops and factory sheds.",
      "We offer standard, elevated (to keep terrace usable) and shed-mounted structures, all using hot-dip galvanised steel or aluminium for long life.",
    ],
    served: ["RCC Terraces", "Tin / Metal Sheds", "Elevated Structures", "Car-Park Canopies"],
    steps: [
      "Survey to measure roof area, orientation and shadows.",
      "Structure design for roof type and wind load.",
      "Panel, inverter and cabling installation with earthing.",
      "Commissioning, net-metering and monitoring setup.",
    ],
    configs: [
      { title: "Elevated Structure", desc: "Raised mounting keeps your terrace usable underneath.", highlighted: true },
      { title: "Standard / Shed Mount", desc: "Lowest cost, close to roof surface." },
    ],
    capacity: RESIDENTIAL_CAPACITY,
    tech: [STD_TECH.panels, STD_TECH.structure, STD_TECH.inverter, STD_TECH.bos, { name: "Walkways & Safety", desc: "Cleaning walkways, railings and water points for safe maintenance." }],
    roiIntro: "Rooftop solar cost depends on size, structure height and system type; homes also get PM Surya Ghar subsidy.",
    roi: [
      { label: "Typical Cost", value: "Varies by kW and structure — get a free quote." },
      { label: "Subsidy", value: "Up to ₹78,000 for homes." },
      { label: "Payback", value: "3-5 years." },
      { label: "Life", value: "25+ years." },
    ],
  },

  "epc-services": {
    seoTitle: "Solar EPC Company in Jharkhand | Solar Plant & Park EPC",
    seoDesc: "Solar EPC services — engineering, procurement and construction of rooftop, ground-mounted and utility-scale solar power plants in Jharkhand and India.",
    eyebrow: "EPC Services",
    headline: "Turnkey Solar EPC From Design To Commissioning",
    desc: "Engineering, procurement and construction of solar power plants — rooftop, ground-mounted and solar parks — with one accountable partner.",
    bullets: [
      { label: "In-House Engineering", desc: "PVsyst, AutoCAD and structural design." },
      { label: "Procurement", desc: "Direct sourcing from Tier-1 manufacturers." },
      { label: "Construction", desc: "Civil, mechanical and electrical works." },
      { label: "Liaisoning", desc: "DISCOM, CEIG and statutory approvals." },
    ],
    benefits: [
      { value: "1", label: "Point of Contact", desc: "Single accountability" },
      { value: "MW", label: "Scale", desc: "Utility-scale capability" },
      { value: "100%", label: "Approvals", desc: "Handled by us" },
      { value: "O&M", label: "Support", desc: "Long-term maintenance" },
    ],
    overview: [
      "A solar plant is only as good as its engineering. Our EPC team handles feasibility, energy yield simulation, detailed design, procurement, installation, testing and commissioning.",
      "From 100 kW rooftops to multi-MW ground-mounted solar parks and solar farms, we deliver projects on time with quality checks at every stage.",
    ],
    served: ["Solar Parks & Farms", "Industrial Plants", "Government Projects", "Developers & IPPs"],
    steps: [
      "Feasibility study, land/roof assessment and yield simulation.",
      "Detailed engineering — layouts, SLDs, structural design.",
      "Procurement of modules, inverters, structures and BOS.",
      "Construction, testing, commissioning and handover.",
    ],
    configs: [
      { title: "Full Turnkey EPC", desc: "We deliver the complete plant, ready to generate.", highlighted: true },
      { title: "Engineering / Installation Only", desc: "Design or construction services for developers." },
    ],
    capacity: INDUSTRIAL_CAPACITY,
    tech: [{ name: "Yield Simulation", desc: "PVsyst reports for bankable generation estimates." }, STD_TECH.panels, { name: "Central / String Inverters", desc: "Selected for plant size and layout." }, STD_TECH.structure, { name: "Mounting Structures & Accessories", desc: "Fabricated structures, ACDB/DCDB, cables and connectors." }],
    roiIntro: "Good EPC lowers lifetime cost per unit through better design, quality components and fewer breakdowns.",
    roi: [
      { label: "Design", value: "Optimised for maximum yield per rupee." },
      { label: "Quality", value: "Stage-wise inspections and testing." },
      { label: "Timeline", value: "Committed project schedule." },
      { label: "Finance", value: "Capex, RESCO and bank-loan support." },
    ],
  },

  "solar-energy-storage-battery-systems": {
    seoTitle: "Solar Battery Energy Storage Solutions | Lithium BESS",
    seoDesc: "Lithium battery energy storage systems (BESS) for homes, businesses and industry. Backup, peak shaving and solar self-consumption in Jharkhand.",
    eyebrow: "Energy Storage",
    headline: "Store Solar Power, Use It Anytime",
    desc: "Lithium battery energy storage for homes, businesses and industries — backup power, peak-load shaving and higher solar self-consumption.",
    bullets: [
      { label: "LiFePO4 Chemistry", desc: "Safe, long-life lithium batteries." },
      { label: "Scalable", desc: "From 5 kWh to MWh-scale BESS." },
      { label: "Smart BMS", desc: "Battery management and monitoring." },
      { label: "Retrofit Ready", desc: "Add storage to an existing solar plant." },
    ],
    benefits: [
      { value: "6,000+", label: "Cycles", desc: "Battery life" },
      { value: "95%", label: "Efficiency", desc: "Round-trip" },
      { value: "10 yr+", label: "Life", desc: "Design life" },
      { value: "0", label: "Maintenance", desc: "No water top-up" },
    ],
    overview: [
      "Energy storage lets you use solar power after sunset, keep critical loads running during outages, and reduce expensive peak-demand charges.",
      "We supply and integrate lithium battery systems with hybrid inverters or PCS, sized for your backup hours and usage pattern.",
    ],
    served: ["Homes", "Hospitals & Data Rooms", "Commercial Buildings", "Industrial Plants"],
    steps: [
      "Solar or grid charges the battery bank.",
      "The BMS protects cells and balances charge.",
      "The inverter / PCS discharges stored energy to your load.",
      "Smart controls prioritise backup, self-use or peak shaving.",
    ],
    configs: [
      { title: "Backup Storage", desc: "Keeps essential loads running during outages.", highlighted: true },
      { title: "Peak Shaving / BESS", desc: "Reduces demand charges for commercial and industrial users." },
    ],
    tech: [STD_TECH.battery, { name: "Battery Management System", desc: "Cell-level protection, balancing and monitoring." }, STD_TECH.hybridInv, { name: "Power Conversion System", desc: "PCS for commercial and industrial BESS." }, { name: "Remote Monitoring", desc: "Track state of charge and usage on your phone." }],
    roiIntro: "Storage value comes from avoided outages, diesel savings and lower peak charges.",
    roi: [
      { label: "Backup", value: "Uninterrupted critical power." },
      { label: "Diesel", value: "Reduce or eliminate DG usage." },
      { label: "Peak Charges", value: "Lower demand charges for C&I." },
      { label: "Life", value: "10+ years." },
    ],
  },

  "solar-vfd-system": {
    seoTitle: "Solar VFD System in Ranchi & Jharkhand | Run Pumps on Solar",
    seoDesc: "Solar VFD (variable frequency drive) systems to run existing AC pumps and motors on solar power in Ranchi and Jharkhand. Retrofit or new installation.",
    eyebrow: "Solar VFD System",
    headline: "Run Your Existing Pump on Solar Power",
    desc: "A solar VFD converts DC power from solar panels into variable-frequency AC, so your existing AC pump or motor runs on sunlight — no diesel and no grid bill.",
    bullets: [
      { label: "Retrofit Ready", desc: "Works with your existing AC pump." },
      { label: "MPPT Control", desc: "Maximum output from the panels." },
      { label: "Soft Start", desc: "Less stress on the motor." },
      { label: "Grid + Solar", desc: "Optional dual input for cloudy days." },
    ],
    benefits: [
      { value: "₹0", label: "Fuel Cost", desc: "No diesel during sun hours" },
      { value: "1-10 HP", label: "Motor Range", desc: "Single and three phase" },
      { value: "Soft", label: "Start", desc: "Longer motor life" },
      { value: "25 yr", label: "Panel Life", desc: "Long-term savings" },
    ],
    overview: [
      "Many farms, dairies and institutions already own AC pumps or motors. A solar VFD lets them run directly on solar panels without replacing the pump.",
      "The VFD tracks the panels' maximum power point, adjusts motor speed to available sunlight, and protects the motor against dry-run, overload and voltage faults.",
    ],
    served: ["Farmers & Irrigation", "Dairy Farms", "Poultry Farms", "Water Supply Schemes"],
    steps: [
      "Solar panels generate DC power.",
      "The solar VFD converts DC to variable-frequency AC.",
      "Your existing AC pump or motor runs at a speed matched to sunlight.",
      "Built-in protection stops the motor on dry-run or overload.",
    ],
    configs: [
      { title: "Retrofit Existing Pump", desc: "Add panels and a solar VFD to the pump you already have.", highlighted: true },
      { title: "New Pump + VFD", desc: "Complete new pump, VFD and panel set sized for your water need." },
    ],
    capacity: [
      { capacity: "1-2 HP", area: "~1.5-3 kW panels", daily: "—", monthly: "—", idealFor: "Small farms, homes" },
      { capacity: "3-5 HP", area: "~4-7.5 kW panels", daily: "—", monthly: "—", idealFor: "Medium farms, dairies" },
      { capacity: "7.5-10 HP", area: "~10-15 kW panels", daily: "—", monthly: "—", idealFor: "Large farms, water supply" },
    ],
    capacityNote: "Panel size depends on motor type, pump head and running hours; values shown are indicative.",
    tech: [STD_TECH.panels, { name: "Solar VFD", desc: "MPPT variable frequency drive with soft start and motor protection." }, STD_TECH.structure, { name: "Remote Monitoring", desc: "Optional RMS for run status and output." }],
    roiIntro: "Replacing diesel with a solar VFD usually pays back within a few years, because the existing pump is reused.",
    roi: [
      { label: "Fuel Saving", value: "Diesel cost during sun hours." },
      { label: "Pump Reuse", value: "No new pump needed for retrofits." },
      { label: "Motor Life", value: "Soft start reduces wear." },
      { label: "Maintenance", value: "Minimal — no engine servicing." },
    ],
  },

  "solar-pumping-system": {
    seoTitle: "Solar Water Pumping System in Ranchi & Jharkhand | PM-KUSUM",
    seoDesc: "Solar water pumping systems — submersible and surface pumps with controllers — for farms and water supply in Ranchi and Jharkhand, with PM-KUSUM subsidy support.",
    eyebrow: "Solar Pumping System",
    headline: "Free Irrigation With Solar Water Pumps",
    desc: "Solar water pumps, pump controllers and farm solar for irrigation, poultry and dairy — with PM-KUSUM and state subsidy support.",
    bullets: [
      { label: "PM-KUSUM Subsidy", desc: "Up to 60% central + state support." },
      { label: "No Diesel", desc: "Zero fuel cost for irrigation." },
      { label: "Surface & Submersible", desc: "1 HP to 10 HP pumps." },
      { label: "Universal Controller", desc: "Run pump, chaff cutter and more." },
    ],
    benefits: [
      { value: "₹0", label: "Fuel Cost", desc: "Free daytime irrigation" },
      { value: "60%", label: "Subsidy", desc: "Under PM-KUSUM" },
      { value: "1-10 HP", label: "Pump Range", desc: "AC and DC pumps" },
      { value: "25 yr", label: "Panel Life", desc: "Long-term savings" },
    ],
    overview: [
      "Diesel pumps are costly and grid supply in farms is often unreliable. Solar water pumps run directly from sunlight, giving free irrigation during the day.",
      "We supply and install solar water pumps, pump controllers and farm solar systems, and help farmers apply for PM-KUSUM and the Jharkhand state solar pump scheme.",
    ],
    served: ["Farmers & Irrigation", "Poultry Farms", "Dairy Farms", "Greenhouses"],
    steps: [
      "Solar panels generate DC power in the field.",
      "A solar pump controller (VFD/MPPT) drives the motor.",
      "Submersible or surface pump lifts water for irrigation.",
      "Flow adjusts automatically with sunlight intensity.",
    ],
    configs: [
      { title: "Submersible Pump", desc: "For borewells with deeper water levels.", highlighted: true },
      { title: "Surface Pump", desc: "For ponds, canals and shallow open wells." },
    ],
    capacity: [
      { capacity: "3 HP", area: "~3 kW panels", daily: "~1.2 lakh L", monthly: "—", idealFor: "Small farms" },
      { capacity: "5 HP", area: "~5 kW panels", daily: "~2 lakh L", monthly: "—", idealFor: "Medium farms" },
      { capacity: "7.5 HP", area: "~7.5 kW panels", daily: "~3 lakh L", monthly: "—", idealFor: "Large farms" },
    ],
    capacityNote: "Water output depends on head (depth) and sunlight; values shown are indicative.",
    tech: [STD_TECH.panels, { name: "Solar Pump Controller", desc: "MPPT/VFD controller with dry-run and overload protection." }, { name: "Solar Water Pumps", desc: "AC/DC submersible and surface pumps." }, STD_TECH.structure, { name: "Remote Monitoring", desc: "Optional RMS for pump status and output." }],
    roiIntro: "Replacing a diesel pump typically pays back within 2-3 years, even before subsidy.",
    roi: [
      { label: "Fuel Saving", value: "100% of diesel cost." },
      { label: "Subsidy", value: "PM-KUSUM and state schemes." },
      { label: "Payback", value: "2-3 years." },
      { label: "Maintenance", value: "Minimal — no engine servicing." },
    ],
  },

  "solar-water-heater": {
    seoTitle: "Solar Water Heater in Ranchi – Price, Dealer & Service",
    seoDesc: "Solar water heater (solar geyser) supply, installation and service in Ranchi and Jharkhand. ETC and FPC models for homes, hotels and hostels.",
    eyebrow: "Solar Water Heater",
    headline: "Hot Water All Year, Without Electricity Bills",
    desc: "ETC and FPC solar water heaters for homes, hotels, hospitals and hostels — supply, installation and service across Ranchi and Jharkhand.",
    bullets: [
      { label: "100 – 5,000 LPD", desc: "Domestic to commercial capacities." },
      { label: "ETC & FPC Models", desc: "For normal and hard water." },
      { label: "Electric Backup", desc: "Optional heating element for cloudy days." },
      { label: "Installation & Service", desc: "Local service team in Ranchi." },
    ],
    benefits: [
      { value: "60-80°C", label: "Water Temp", desc: "On sunny days" },
      { value: "₹0", label: "Running Cost", desc: "Free hot water" },
      { value: "~1,500", label: "Units Saved", desc: "Per year, 100 LPD" },
      { value: "15 yr+", label: "Life", desc: "With basic care" },
    ],
    overview: [
      "A solar water heater replaces your electric geyser for bathing, kitchen and laundry hot water — saving up to 1,500 units of electricity per year for a family.",
      "We supply evacuated tube (ETC) and flat plate (FPC) models with insulated SS tanks, plus installation, plumbing and annual service.",
    ],
    served: ["Homes", "Hotels & Guest Houses", "Hospitals", "Hostels"],
    steps: [
      "Collectors absorb sunlight and heat the water.",
      "Hot water rises naturally into the insulated tank (thermosiphon).",
      "Puffed PUF insulation keeps water hot overnight.",
      "Hot water flows to bathrooms and kitchen via plumbing.",
    ],
    configs: [
      { title: "ETC (Evacuated Tube)", desc: "Affordable and efficient for normal water.", highlighted: true },
      { title: "FPC (Flat Plate)", desc: "Durable, suitable for hard water areas." },
    ],
    capacity: [
      { capacity: "100 LPD", area: "~2 sq m", daily: "100 L", monthly: "—", idealFor: "2-3 persons" },
      { capacity: "200 LPD", area: "~4 sq m", daily: "200 L", monthly: "—", idealFor: "4-6 persons" },
      { capacity: "500 LPD+", area: "~10 sq m", daily: "500 L+", monthly: "—", idealFor: "Hotels & hostels" },
    ],
    capacityNote: "Plan roughly 25-50 litres per person per day.",
    tech: [{ name: "Collectors", desc: "Borosilicate glass tubes or copper flat plates." }, { name: "SS Insulated Tank", desc: "Food-grade stainless steel with PUF insulation." }, { name: "Electric Backup", desc: "Thermostat-controlled heater for cloudy days." }, STD_TECH.structure, { name: "Plumbing & Accessories", desc: "CPVC piping, valves and cold-water tank connection." }],
    roiIntro: "A 100 LPD solar water heater usually pays for itself within 2-3 years through electricity savings.",
    roi: [
      { label: "Electricity Saved", value: "~1,500 units/year per 100 LPD." },
      { label: "Payback", value: "2-3 years." },
      { label: "Life", value: "15+ years." },
      { label: "Service", value: "Annual descaling and checks available." },
    ],
  },

  "solar-street-light": {
    seoTitle: "Solar LED Street Light – Supply & Installation in Jharkhand",
    seoDesc: "All-in-one and semi-integrated solar LED street lights for roads, villages, campuses and industrial premises in Jharkhand.",
    eyebrow: "Solar Street Light",
    headline: "Bright, Wire-Free Lighting For Roads & Campuses",
    desc: "All-in-one and semi-integrated solar LED street lights with lithium batteries and auto dusk-to-dawn operation — no cabling, no electricity bill.",
    bullets: [
      { label: "12W – 60W LED", desc: "For lanes, roads and highways." },
      { label: "Dusk-to-Dawn", desc: "Automatic on/off with motion sensing." },
      { label: "No Cabling", desc: "Fast installation, no trenching." },
      { label: "Lithium Battery", desc: "2-3 nights autonomy." },
    ],
    benefits: [
      { value: "₹0", label: "Electricity Bill", desc: "Fully solar powered" },
      { value: "12 hr", label: "Nightly Run", desc: "Dusk to dawn" },
      { value: "50,000 hr", label: "LED Life", desc: "Long-lasting" },
      { value: "1 day", label: "Install", desc: "Per batch of poles" },
    ],
    overview: [
      "Solar street lights charge during the day and light up automatically at night, making them ideal for villages, colonies, campuses, factory premises and highways.",
      "We supply, install and maintain all-in-one and semi-integrated street lights for panchayats, government tenders, builders and industries.",
    ],
    served: ["Villages & Panchayats", "Residential Colonies", "Campuses & Schools", "Industrial Premises"],
    steps: [
      "The solar panel charges the lithium battery during daylight.",
      "A smart controller detects dusk and switches the LED on.",
      "Motion sensors boost brightness when people pass by.",
      "The light switches off automatically at dawn.",
    ],
    configs: [
      { title: "All-in-One", desc: "Panel, battery and LED in a single compact unit.", highlighted: true },
      { title: "Semi-Integrated", desc: "Separate panel for higher wattage and longer autonomy." },
    ],
    tech: [{ name: "High-Lumen LED", desc: "150+ lumens/watt efficient LED luminaires." }, STD_TECH.battery, { name: "Smart Controller", desc: "MPPT charging with dusk-to-dawn and dimming." }, STD_TECH.panels, { name: "GI Poles", desc: "Galvanised poles with foundation bolts." }],
    roiIntro: "With no cabling or electricity cost, solar street lights cost less over their life than grid-connected lights.",
    roi: [
      { label: "Electricity", value: "Zero bill." },
      { label: "Installation", value: "No trenching or cabling." },
      { label: "Maintenance", value: "Occasional panel cleaning." },
      { label: "Battery Life", value: "5-7 years (lithium)." },
    ],
  },

  "amc-support-services": {
    seoTitle: "Solar AMC & Maintenance Services in Ranchi, Jharkhand",
    seoDesc: "Solar annual maintenance contracts, panel cleaning, inverter repair and performance checks for homes, businesses and industries in Ranchi and Jharkhand.",
    eyebrow: "AMC & Support",
    headline: "Keep Your Solar Plant At Peak Performance",
    desc: "Annual maintenance, cleaning, troubleshooting and repairs for solar systems — including systems installed by other vendors.",
    bullets: [
      { label: "Scheduled Cleaning", desc: "Periodic panel washing to restore generation." },
      { label: "Health Checks", desc: "Inverter, battery, wiring and earthing inspection." },
      { label: "Fast Repairs", desc: "Local Ranchi team for quick breakdown support." },
      { label: "Any Installer", desc: "We service systems installed by other companies too." },
    ],
    benefits: [
      { value: "Up to 25%", label: "Generation Loss", desc: "Avoided with regular cleaning" },
      { value: "Local", label: "Service Team", desc: "Based in Ranchi" },
      { value: "All", label: "Brands", desc: "Panels, inverters, batteries" },
      { value: "Yearly", label: "Reports", desc: "Performance summary" },
    ],
    overview: [
      "Dust, bird droppings, loose connections and ageing batteries quietly reduce how much power your solar plant produces. Regular maintenance keeps savings on track.",
      "Our AMC plans cover cleaning, preventive checks and priority breakdown support for residential, commercial and industrial systems — whether we installed them or not.",
    ],
    served: ["Homes", "Commercial Buildings", "Factories", "Solar Pumps"],
    steps: [
      "Visual inspection of panels, structure and cabling.",
      "Panel cleaning and checks for hotspots or damage.",
      "Inverter, battery and protection-device testing.",
      "Report with generation status and recommended fixes.",
    ],
    configs: [
      { title: "Annual AMC", desc: "Scheduled visits with cleaning, checks and priority support.", highlighted: true },
      { title: "On-Call Service", desc: "One-time repair or troubleshooting visit when you need it." },
    ],
    tech: [
      { name: "Panel Cleaning", desc: "Soft-brush and water cleaning without scratching glass." },
      { name: "Thermal Checks", desc: "Hotspot and connection inspection." },
      { name: "Inverter Diagnostics", desc: "Error logs, firmware and performance checks." },
      { name: "Battery Health", desc: "Voltage, capacity and terminal inspection." },
      { name: "Earthing & SPD Test", desc: "Safety and protection device testing." },
    ],
    roiIntro: "A small yearly maintenance cost protects decades of savings and extends equipment life.",
    roi: [
      { label: "Generation", value: "Restores output lost to dust and faults." },
      { label: "Equipment Life", value: "Early fixes prevent costly failures." },
      { label: "Warranty", value: "Helps keep manufacturer warranties valid." },
      { label: "Peace of Mind", value: "One call for any solar issue." },
    ],
  },
};
