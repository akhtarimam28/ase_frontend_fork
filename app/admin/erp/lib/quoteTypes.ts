// Quote types for the "Vrindavan" premium print (QuotePrintPremium): which numbered sections each type shows
// and the default text for them. Everything here is a default; quoteLayout.premium / .sections override it.
import type { KV, PremiumSpec, QuoteLayout, QuoteType, SectionId } from "./sales";

export const SECTION_LABELS: Record<SectionId, string> = {
  investment: "Investment Summary",
  scope: "Scope of Supply & Technical Specifications",
  bos: "Balance of System — Item Details",
  warranty: "Warranty",
  gst: "GST Breakup",
  generation: "Energy Generation & Savings",
  backup: "Battery Backup — Made Simple",
  pump: "Water Output & Savings",
  roi: "Return on Investment",
  environment: "Environmental & Other Benefits",
  timeline: "Project Timeline",
  payment: "Payment Schedule",
  customerScope: "Customer Scope",
  exclusions: "Exclusions & Extra Charges",
  commercial: "Commercial Terms & Conditions",
  why: "Why Astral Solar & Engineering",
  agreement: "Terms of Agreement",
  notes: "Notes & Clarifications",
  photos: "Our Recent Installations",
  alternatives: "Additional Alternatives",
  company: "Company & Payment Details",
  acceptance: "Acceptance",
};
export const ALL_SECTIONS = Object.keys(SECTION_LABELS) as SectionId[];

const PLANT: SectionId[] = ["investment", "scope", "bos", "warranty", "gst", "generation", "backup", "roi", "environment", "timeline", "payment", "customerScope", "exclusions", "commercial", "why", "agreement", "notes", "alternatives", "company", "acceptance"];
const PRODUCT: SectionId[] = ["investment", "warranty", "gst", "commercial", "alternatives", "company", "acceptance"];

export const QUOTE_TYPES: Record<QuoteType, { label: string; sections: SectionId[]; subtitle: string; system: boolean }> = {
  hybrid: { label: "Hybrid solar system", sections: PLANT, subtitle: "{kw}KW Hybrid Solar Power Plant · Supply, Installation & Commissioning", system: true },
  ongrid: { label: "On-grid solar system", sections: PLANT.filter((s) => s !== "backup"), subtitle: "{kw}KW On-Grid Solar Power Plant · Supply, Installation & Commissioning", system: true },
  offgrid: { label: "Off-grid solar system", sections: PLANT, subtitle: "{kw}KW Off-Grid Solar Power Plant · Supply, Installation & Commissioning", system: true },
  vfd: { label: "Solar pump / VFD system", sections: ["investment", "scope", "bos", "warranty", "gst", "pump", "timeline", "payment", "customerScope", "exclusions", "commercial", "why", "agreement", "notes", "company", "acceptance"], subtitle: "{kw}KW Solar Pumping System with VFD · Supply, Installation & Commissioning", system: true },
  combo: { label: "Inverter + battery combo", sections: ["investment", "warranty", "backup", "gst", "commercial", "alternatives", "company", "acceptance"], subtitle: "Hybrid Inverter with Lithium Battery", system: false },
  inverter: { label: "Inverter only", sections: PRODUCT, subtitle: "Solar Inverter", system: false },
  battery: { label: "Battery only", sections: ["investment", "warranty", "backup", "gst", "commercial", "company", "acceptance"], subtitle: "Lithium Battery", system: false },
  panel: { label: "Solar panels only", sections: PRODUCT, subtitle: "Solar PV Modules", system: false },
  water_heater: { label: "Solar water heater", sections: ["investment", "warranty", "gst", "customerScope", "commercial", "company", "acceptance"], subtitle: "Solar Water Heater", system: false },
  street_light: { label: "Solar street light", sections: ["investment", "warranty", "gst", "commercial", "agreement", "photos", "company", "acceptance"], subtitle: "Solar Street Light", system: false },
  custom: { label: "Custom (pick sections)", sections: PLANT, subtitle: "", system: true },
};

export const sectionsFor = (L: QuoteLayout): SectionId[] => {
  const base = QUOTE_TYPES[L.quoteType ?? "hybrid"].sections;
  return ALL_SECTIONS.filter((id) => L.sections?.[id] ?? base.includes(id));
};

const kv = (k: string, v: string, x?: string): KV => ({ k, v, x });

const SYSTEM_WARRANTY = [kv("Solar PV Modules", "30 Yrs", "Linear power-output warranty from the manufacturer"), kv("Hybrid Inverter", "10 Yrs*", "Manufacturer product warranty"), kv("Lithium Battery", "10 Yrs", "Manufacturer warranty, subject to cycle terms")];
const PLANT_CUSTOMER_SCOPE = [
  kv("Roof & site readiness", "Shadow-free roof area of approx. {roof} sq. ft with safe access; roof repairs / waterproofing and removal of obstructions completed before installation."),
  kv("Power & water", "Electricity and water supply at site during installation."),
  kv("Storage & security", "Safe, covered space to store material on site from delivery until installation."),
  kv("Cable routing", "Permission for cable routing, wall drilling and conduit fixing between roof, inverter and main board."),
  kv("Earthing pits", "Accessible soil area near the building for 3 earthing pits."),
  kv("Internet", "Wi-Fi coverage at the inverter location for remote monitoring."),
  kv("Documents & approvals", "ID proof, latest electricity bill, property / society / landlord NOCs and DISCOM forms (if applicable), shared on time."),
];
const PLANT_EXCLUSIONS = [
  kv("Extra material at site", "Cable, conduit, structure or earthing beyond the quantities listed — DC cable ₹ 75 /m, AC cable ₹ 415 /m, structure ₹ 115 /kg."),
  kv("House wiring changes", "Modification of existing wiring, main distribution board upgrades, separation of backup circuits, or new / additional phase connection."),
  kv("Net-metering & DISCOM", "{netmeter}"),
  kv("Customer-supplied items", "If the customer provides any equipment (e.g. panels, inverter, battery or cables), the price will be revised accordingly; warranty, compatibility and performance of such items rest with the customer and its supplier, and our warranty does not extend to such items."),
  kv("Permits & approvals", "Society / landlord / municipal permissions, where required."),
  kv("Logistics", "Sites beyond 30km from Ranchi city limits, crane or scaffolding where manual lifting is not possible."),
  kv("AMC & monitoring", "Annual maintenance contract and paid monitoring subscriptions — available on request, quoted separately."),
];
const PLANT_COMMERCIAL = [
  kv("Project inclusions", "The total project cost includes the items listed in Sections 02–03, installation and commissioning, civil work/material, and transportation."),
  kv("Additional work", "Any additional features, accessories, civil work, electrical work or customisation outside the agreed scope will be chargeable extra after customer approval."),
  kv("Warranty conditions", "Warranty is governed by the respective manufacturer's standard policy. Free replacement applies only where a manufacturing defect is accepted by the manufacturer and is subject to applicable warranty terms."),
  kv("Warranty exclusions", "Warranty may not apply to physical damage, tampering or unauthorised opening, improper installation, misuse, negligence, external damage, or operation outside specified technical parameters."),
  kv("Protection & earthing", "Suitable ACDB/DCDB protection with correctly rated MCBs, fuses and SPDs, and proper earthing for the solar system, inverter, battery and lightning protection must be installed and maintained."),
  kv("Service visits", "If equipment or accessories are found tampered with or the issue is outside warranty, inspection, troubleshooting, repair and site-visit charges will be borne by the customer on an actual basis."),
  kv("GST & final billing", "The quoted amount is {total} including GST (breakup in Section {gstNo}). {netmeterShort} The final tax invoice will follow the GST law in force on the invoice date."),
];
const PRODUCT_COMMERCIAL = [
  kv("Transportation", "Extra, as applicable on actual basis."),
  kv("Additional work", "Additional features, accessories, or customizations requested beyond the standard scope shall be chargeable extra."),
  kv("Warranty conditions", "Free replacement shall be applicable only in case of manufacturing defects. Warranty shall become void in case of physical damage, tampering or unauthorized opening of the product seal, improper installation or misuse."),
  kv("Warranty claim", "Proper AC/DC protection box with suitable MCB, fuse and SPD, and proper earthing for inverter and battery, are mandatory."),
  kv("Service visits", "In case any unit or accessory is found tampered, service inspection and troubleshooting visit charges shall be borne by the customer on actual basis."),
  kv("Payment", "100% advance payment against Purchase Order (P.O.) prior to material dispatch."),
];
const AGREEMENT = [
  kv("Validity & prices", "This quotation is valid until {valid}. Prices may be revised after validity or if taxes, duties or statutory levies change."),
  kv("Acceptance", "A signed acceptance or Purchase Order together with the advance payment forms a binding agreement on these terms. Any change must be agreed in writing."),
  kv("Payments", "Payments are due as per the Payment Schedule. Dispatch and commissioning proceed only after the respective milestone payment."),
  kv("Title & risk", "Risk in the material passes to the customer on delivery at site. Ownership passes on receipt of full payment."),
  kv("Timelines", "Timelines are indicative. We are not responsible for delays caused by site readiness, customer approvals, DISCOM processes or supply constraints."),
  kv("Force majeure", "Neither party is liable for delay or failure caused by events beyond reasonable control, including natural calamities, epidemics, strikes, government action or supply disruption."),
  kv("Performance estimates", "Generation, savings, backup and ROI figures are estimates for guidance and are not guaranteed."),
  kv("Limitation of liability", "Our total liability is limited to the contract value. We are not liable for indirect or consequential loss, including loss of generation or income."),
  kv("Design & documents", "Drawings, designs and this quotation remain the property of Astral Solar and Engineering and may not be shared with third parties."),
  kv("Governing law & jurisdiction", "This agreement is governed by the laws of India. Courts at Ranchi, Jharkhand shall have exclusive jurisdiction."),
];

type Defaults = Required<Pick<PremiumSpec, "warranty" | "timeline" | "payments" | "customerScope" | "exclusions" | "commercial" | "why" | "commitments" | "agreement" | "notes" | "benefits" | "backupLoads">>;

const BASE: Defaults = {
  warranty: SYSTEM_WARRANTY,
  timeline: [
    kv("Order confirmation", "Signed acceptance / Purchase Order and advance received.", "70%"),
    kv("Site survey & design", "Roof measurement, shadow analysis, phase confirmation and final layout / SLD.", "—"),
    kv("Procurement & dispatch", "Equipment ordered, inspected and dispatched to site.", "20%"),
    kv("Installation", "Structure, modules, inverter, battery, cabling, earthing and lightning protection.", "—"),
    kv("Commissioning & handover", "Testing, configuration, app setup and customer demonstration.", "10%"),
  ],
  payments: [kv("Stage 1 · On order", "70", "Advance against Purchase Order (P.O.)"), kv("Stage 2 · Pre-dispatch", "20", "Before material dispatch"), kv("Stage 3 · Completion", "10", "Upon project completion")],
  customerScope: PLANT_CUSTOMER_SCOPE,
  exclusions: PLANT_EXCLUSIONS,
  commercial: PLANT_COMMERCIAL,
  why: [kv("Trusted brands", "Tier-1", "{brands}"), kv("Service response", "24-48 Hrs", "Local support team in Ranchi")],
  commitments: [
    kv("Single point of responsibility.", "One team from site survey and design to installation, commissioning and warranty support."),
    kv("Engineered, not assembled.", "Every system is designed for your roof, load and phase configuration, with proper protection and earthing."),
    kv("Transparent pricing.", "Clear scope, clear exclusions and no hidden charges — any extra work only after your written approval."),
  ],
  agreement: AGREEMENT,
  notes: [
    "The exact inverter model and phase configuration are to be confirmed with the customer after the site survey.",
    "The ACDB specification must be verified against the final inverter configuration.",
    "BOS quantities are indicative and subject to final site requirements.",
    "{netmeterShort}",
  ],
  benefits: [
    kv("Zero fuel cost.", "Sunlight is free — your electricity bill falls from day one."),
    kv("Low maintenance.", "No moving parts; only periodic cleaning and inspection."),
    kv("Proven technology.", "Tier-1 modules and inverters backed by long manufacturer warranties."),
    kv("Carbon credits / REC.", "Can be claimed based on the energy generated, subject to eligibility and the applicable scheme rules."),
  ],
  backupLoads: [kv("Essentials", "1000", "10 LED lights, 6 fans, TV, refrigerator, Wi-Fi router"), kv("Comfort", "3000", "Essentials + one 1.5-ton air-conditioner + water pump"), kv("Heavy", "6000", "Two air-conditioners + pump + kitchen appliances (short use)")],
};

const ONE_PAYMENT = [kv("Full payment · On order", "100", "Advance against Purchase Order (P.O.) prior to dispatch")];

const OVERRIDES: Partial<Record<QuoteType, Partial<Defaults>>> = {
  vfd: {
    warranty: [kv("Solar PV Modules", "30 Yrs", "Linear power-output warranty from the manufacturer"), kv("VFD / Pump Controller", "5 Yrs", "Manufacturer product warranty"), kv("Pump Set", "2 Yrs", "Manufacturer warranty against manufacturing defects")],
    customerScope: [kv("Borewell / water source", "Ready borewell or water source with depth and yield details shared before design."), ...PLANT_CUSTOMER_SCOPE.slice(1, 5)],
  },
  combo: {
    warranty: [kv("Hybrid Inverter", "5 Yrs", "Manufacturer product warranty"), kv("Lithium Battery", "10 Yrs", "Manufacturer warranty, subject to cycle terms"), kv("Combo offer", "10 Yrs", "Combined warranty on inverter & battery when purchased together in the same billing")],
    commercial: PRODUCT_COMMERCIAL,
    payments: ONE_PAYMENT,
  },
  inverter: { warranty: [kv("Solar Inverter", "5 Yrs", "Manufacturer product warranty")], commercial: PRODUCT_COMMERCIAL, payments: ONE_PAYMENT },
  battery: { warranty: [kv("Lithium Battery", "10 Yrs", "Manufacturer warranty, subject to cycle terms")], commercial: PRODUCT_COMMERCIAL, payments: ONE_PAYMENT },
  panel: { warranty: [kv("Product warranty", "12 Yrs", "Manufacturer product warranty"), kv("Performance", "30 Yrs", "Linear power-output warranty")], commercial: PRODUCT_COMMERCIAL, payments: ONE_PAYMENT },
  water_heater: {
    warranty: [kv("Inner tank", "10 Yrs", "Subject to the manufacturer's terms"), kv("Evacuated tubes", "Not covered", "Glass tubes are not covered against breakage")],
    customerScope: [
      kv("Delivery & transportation", "Charged extra as per actual cost (ex-warehouse Asansol)."),
      kv("Product lifting", "Arrangements and charges for lifting the product to the installation location are the customer's responsibility."),
      kv("Plumbing work", "Plumbing labour, pipes, fittings, connections and related materials are under the customer's scope."),
      kv("Additional work", "Any additional accessories, civil work, electrical work or services beyond the agreed scope will be charged extra with prior approval."),
    ],
    commercial: [kv("Payment terms", "100% advance payment before dispatch/delivery."), kv("Installation charges", "₹ 10 per litre."), kv("Guarantee claims", "Subject to the manufacturer's applicable terms and conditions."), kv("Optional item", "3kW heater coil for electricity backup @ Rs. 2,500/unit including GST.")],
    payments: ONE_PAYMENT,
  },
  street_light: {
    warranty: [kv("Standard warranty", "3 Yrs", "Against manufacturing defects"), kv("Optional upgrade", "5 Yrs", "Extended warranty available at extra cost per set")],
    commercial: [
      kv("Transportation", "Extra, as applicable on actual basis."),
      kv("Installation", "Installation charges excluded."),
      kv("Not covered", "Physical damage, theft, vandalism or accidents; improper handling, transportation or storage; tampering or unauthorised repair; fire, flood, lightning, storm or other natural calamities; electrical surge or improper installation; natural reduction in battery backup and LED lumen depreciation over time."),
      kv("Additional items", "Any foundation work, cabling, junction boxes, timers or other items not specifically mentioned shall be charged extra."),
      kv("Payment", "100% advance payment against confirmed Purchase Order (P.O.) before material dispatch."),
    ],
    agreement: [
      kv("Ownership", "Ownership of supplied material shall remain with the supplier until full payment is received."),
      kv("Returns", "Goods once sold shall not be taken back or exchanged."),
      kv("Jurisdiction", "Any dispute arising out of this quotation/order shall be subject to Ranchi jurisdiction only."),
    ],
    payments: ONE_PAYMENT,
  },
};

// Default premium text for a quote type, with the user's saved values on top.
export function premiumDefaults(type: QuoteType = "hybrid"): Defaults {
  return { ...BASE, ...OVERRIDES[type] };
}

export function resolvePremium(L: QuoteLayout): Defaults & PremiumSpec {
  const d = premiumDefaults(L.quoteType);
  const p = L.premium ?? {};
  const pick = <K extends keyof Defaults>(k: K) => (p[k]?.length ? p[k]! : d[k]);
  return {
    ...p,
    warranty: pick("warranty"), timeline: pick("timeline"), payments: pick("payments"), customerScope: pick("customerScope"), exclusions: pick("exclusions"),
    commercial: pick("commercial"), why: pick("why"), commitments: pick("commitments"), agreement: pick("agreement"), notes: pick("notes"), benefits: pick("benefits"), backupLoads: pick("backupLoads"),
  };
}

export const typeSubtitle = (L: QuoteLayout) => {
  const t = QUOTE_TYPES[L.quoteType ?? "hybrid"];
  const kw = L.premium?.kwp;
  return t.subtitle.replace("{kw}", kw ? String(kw) : "").trim();
};
