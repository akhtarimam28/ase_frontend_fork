export type ProductType = "hybrid" | "ongrid" | "water-heater" | "volta-battery" | "deye-battery" | "bos-rates";

export type InverterRow = {
  id: string;
  inverterRating: string;
  modelNo: string;
  dcInput: string;
  extraColumn: string;
  distributorPrice: number;
  dealerPrice: number;
  /** Manual overrides; when unset the value is calculated from the distributor price. */
  distGstPrice?: number;
  ourPrice?: number;
  ourGstPrice?: number;
  clientPrice?: number;
};

export type TermsAndConditions = {
  taxesAndFreight: string;
  warranty: string;
  technicalData: string;
  certifications: string;
  rms: string;
  pricesValidFrom: string;
};

export type ColumnLabels = {
  inverterRating: string;
  modelNo: string;
  dcInput: string;
  distributorPrice: string;
  dealerPrice: string;
  rms: string;
};

export const DEFAULT_COLUMN_LABELS: ColumnLabels = {
  inverterRating: "Inverter Rating",
  modelNo: "Deye Model No.",
  dcInput: "DC Input KW / No. of MPPT",
  distributorPrice: "Distributor Price",
  dealerPrice: "Dealer Price",
  rms: "RMS",
};

export type SupplierType = "Dealer" | "Distributor" | "Vendor" | "Company" | "";

export const SUPPLIER_TYPES: SupplierType[] = ["Dealer", "Distributor", "Vendor", "Company"];

// who gave us this price list
export type PriceSource = {
  supplierName: string;
  supplierType: SupplierType;
  location: string;
  contact: string;
  priceListDate: string;
};

export const EMPTY_SOURCE: PriceSource = { supplierName: "", supplierType: "", location: "", contact: "", priceListDate: "" };


export type ProductPricing = {
  type: ProductType;
  label: string;
  extraColumnLabel: string;
  columnLabels?: Partial<ColumnLabels>;
  hideDiscounts?: boolean;
  showClientPricing?: boolean;
  gstRate?: number;
  showDealerGst?: boolean;
  /** Our purchase discount off the Distributor Price, ex-GST (e.g. 0.05 = 5% below distributor). */
  ourDiscount?: number;
  /** Set on save once list settings are user-editable (see PricingAdmin). */
  settingsVersion?: number;
  /** Client selling price = Distributor Price + GST. */
  clientFromDistGst?: boolean;
  /** Client price is typed per row and excludes GST (e.g. batteries). */
  clientExGst?: boolean;
  /** Bumped when default row text is corrected; older saves get the corrected text on load. */
  dataRevision?: number;
  /** dataRevision at which the default prices replace saved ones (a new supplier price list). */
  priceRevision?: number;
  rows: InverterRow[];
  terms: TermsAndConditions;
  source: PriceSource;
};

export const GST_RATE = 0.05;

export const DISCOUNT_TIERS_NO_GST = [0.01, 0.02, 0.025];
export const DISCOUNT_TIERS_WITH_GST = [0.01, 0.02, 0.03];

export const CLIENT_MARGIN = 0.15;
export const INSTALL_RATE_RANCHI: [number, number] = [8, 10];
export const INSTALL_RATE_OUTSIDE: [number, number] = [12, 15];
export const TRANSPORT_RATE_PER_KM = 15;
export const TRANSPORT_ORIGIN = "Asansol";

export const STORAGE_KEY = "astral-admin-pricing-v2";

const HYBRID_TERMS: TermsAndConditions = {
  taxesAndFreight: "5% GST Extra (HSN: 85044090). Prices Ex Works Greater Noida, UP.",
  warranty: "5 Years (directly from Manufacturer). SPD & Fuses mandatory for warranty claims. Combo: Deye inverter + Deye battery (battery capacity ≥ inverter capacity) → 10 Years warranty on both inverter and battery.",
  technicalData: "Refer latest technical datasheet based on Model Numbers provided above.",
  certifications: "BIS & IEC certifications available wherever applicable. Same should be verified before ordering.",
  rms: "Wi Fi Inbuilt. If exchanged with GPRS, it shall be at extra cost.",
  pricesValidFrom: "1st April 2026",
};

const ONGRID_TERMS: TermsAndConditions = {
  taxesAndFreight: "5% GST Extra (HSN: 85044090). Prices Ex Works Greater Noida, UP.",
  warranty: "8 Years (directly from Manufacturer). SPD & Fuses mandatory for warranty claims.",
  technicalData: "Refer latest technical datasheet based on Model Numbers provided above.",
  certifications: "BIS & IEC certifications available wherever applicable. Same should be verified before ordering.",
  rms: "Wi Fi Inbuilt. If exchanged with GPRS, it shall be at extra cost.",
  pricesValidFrom: "1st April 2026",
};

const HYBRID_ROWS: InverterRow[] = [
  { id: "h1", inverterRating: "3 KW/ 24V/ 1-Phase", modelNo: "SUN-3K-SG04LP1", dcInput: "3.9KW || 1MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 68999, dealerPrice: 72449 },
  { id: "h2", inverterRating: "3 KW/ 48V/ 1-Phase", modelNo: "SUN-3K-SG04LP1", dcInput: "3.9KW || 1MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 68999, dealerPrice: 72449 },
  { id: "h3", inverterRating: "3.6 KW/ 48V/ 1-Phase", modelNo: "SUN-3.6K-SG04LP1", dcInput: "4.6KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 75999, dealerPrice: 79799 },
  { id: "h4", inverterRating: "5 KW/ 48V/ 1-Phase", modelNo: "SUN-5K-SG04LP1", dcInput: "6.5KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 83499, dealerPrice: 87674 },
  { id: "h5", inverterRating: "6 KW/ 48V/ 1-Phase", modelNo: "SUN-6K-SG04LP1", dcInput: "7.8KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 87999, dealerPrice: 92399 },
  { id: "h6", inverterRating: "8 KW/ 48V/ 1-Phase", modelNo: "SUN-8K-SG05LP1", dcInput: "10.4KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 129399, dealerPrice: 135869 },
  { id: "h7", inverterRating: "5 KW/ 48V/ 3-Phase", modelNo: "SUN-5K-SG04LP3", dcInput: "6.5KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 158299, dealerPrice: 166214 },
  { id: "h8", inverterRating: "6 KW/ 48V/ 3-Phase", modelNo: "SUN-6K-SG04LP3", dcInput: "7.8KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 163699, dealerPrice: 171884 },
  { id: "h9", inverterRating: "8 KW/ 48V/ 3-Phase", modelNo: "SUN-8K-SG04LP3", dcInput: "10.4KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 166999, dealerPrice: 175349 },
  { id: "h10", inverterRating: "10 KW/ 48V/ 3-Phase", modelNo: "SUN-10K-SG04LP3", dcInput: "13KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 173799, dealerPrice: 182489 },
  { id: "h11", inverterRating: "12 KW/ 48V/ 3-Phase", modelNo: "SUN-12K-SG04LP3", dcInput: "15.6KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 178999, dealerPrice: 187949 },
  { id: "h12", inverterRating: "15 KW/ 48V/ 3-Phase", modelNo: "SUN-15K-SG05LP3", dcInput: "22.5KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 229999, dealerPrice: 241499 },
  { id: "h13", inverterRating: "20 KW/ 48V/ 3-Phase", modelNo: "SUN-20K-SG05LP3", dcInput: "30KW || 2MPPT", extraColumn: "Lead Acid as well as Lithium", distributorPrice: 299999, dealerPrice: 314999 },
  { id: "h14", inverterRating: "25 KW/ HV/ 3-Phase", modelNo: "SUN-25K-SG01HP3", dcInput: "32.5KW || 2MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 253999, dealerPrice: 266699 },
  { id: "h15", inverterRating: "30 KW/ HV/ 3-Phase", modelNo: "SUN-30K-SG01HP3", dcInput: "39KW || 3MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 416999, dealerPrice: 437849 },
  { id: "h16", inverterRating: "40 KW/ HV/ 3-Phase", modelNo: "SUN-40K-SG01HP3", dcInput: "52KW || 4MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 496999, dealerPrice: 521849 },
  { id: "h17", inverterRating: "50 KW/ HV/ 3-Phase", modelNo: "SUN-50K-SG01HP3", dcInput: "65KW || 4MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 552999, dealerPrice: 580649 },
  { id: "h18", inverterRating: "60 KW/ HV/ 3-Phase", modelNo: "SUN-60K-SG02HP3", dcInput: "90KW || 6MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 673799, dealerPrice: 707489 },
  { id: "h19", inverterRating: "80 KW/ HV/ 3-Phase", modelNo: "SUN-80K-SG02HP3", dcInput: "120KW || 6MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 769999, dealerPrice: 808499 },
  { id: "h20", inverterRating: "100 KW/ HV/ 3-Phase", modelNo: "SUN-100K-SG02HP3", dcInput: "160KW || 8MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 869999, dealerPrice: 913499 },
  { id: "h21", inverterRating: "125 KW/ HV/ 3-Phase", modelNo: "SUN-125K-SG02HP3", dcInput: "200KW || 8MPPT", extraColumn: "Works with Deye Lithium only", distributorPrice: 999999, dealerPrice: 1049999 },
];

// Export control: built in, but needs this extra device (one merged cell per range in the WattHut sheets).
const EC_CT_1P = "Feature Inbuilt · Extra CT Required (₹2,350 + 18% GST)";
const EC_METER_3P = "Feature Inbuilt · Extra Meter Required (₹8,500 + 18% GST)";
const EC_METER_CT_3P = "Feature Inbuilt · Extra Meter & 3 CT Required (₹10,500 + 18% GST)";
/** Earlier split values of that column, replaced on load for saves made before dataRevision 1. */
export const OLD_EXPORT_CONTROL = ["Feature Inbuilt", "Extra CT Required (2,350 +18% GST)", "Extra Meter Required (8,500 +18% GST)", "Extra Meter & 3 CT Required (10,500 +18% GST)"];

const ONGRID_ROWS: InverterRow[] = [
  { id: "o1", inverterRating: "1 KW/ 1P Micro", modelNo: "SUN-M100G4", dcInput: "1.4KW || 2MPPT", extraColumn: "Extra device required", distributorPrice: 10999, dealerPrice: 11549 },
  { id: "o2", inverterRating: "2.2 KW/ 1P Micro", modelNo: "SUN-M220G4", dcInput: "2.8KW || 4MPPT", extraColumn: "Extra device required", distributorPrice: 16999, dealerPrice: 17849 },
  { id: "o3", inverterRating: "1.5KW/ 1-Phase", modelNo: "SUN-1.5-G03", dcInput: "2KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 15599, dealerPrice: 16379 },
  { id: "o4", inverterRating: "2.2 KW/ 1-Phase", modelNo: "SUN-2.2-G03", dcInput: "2.8KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 15699, dealerPrice: 16484 },
  { id: "o5", inverterRating: "3 KW/ 1-Phase", modelNo: "SUN-3-G03", dcInput: "3.9KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 16149, dealerPrice: 16956 },
  { id: "o6", inverterRating: "3.3 KW/ 1-Phase", modelNo: "SUN-3.3-G03", dcInput: "4.3KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 16199, dealerPrice: 17009 },
  { id: "o7", inverterRating: "4 KW/ 1-Phase", modelNo: "SUN-4-G03", dcInput: "5.2KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 19999, dealerPrice: 20999 },
  { id: "o8", inverterRating: "5 KW/ 1-Phase", modelNo: "SUN-5-G03", dcInput: "6.2KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 27499, dealerPrice: 28874 },
  { id: "o9", inverterRating: "6 KW/ 1-Phase", modelNo: "SUN-6-G03", dcInput: "7.5KW || 1MPPT", extraColumn: EC_CT_1P, distributorPrice: 28299, dealerPrice: 29714 },
  { id: "o10", inverterRating: "5 KW/ 1-Phase", modelNo: "SUN-5-G03", dcInput: "6.2KW || 2MPPT", extraColumn: EC_CT_1P, distributorPrice: 28999, dealerPrice: 30449 },
  { id: "o11", inverterRating: "6 KW/ 1-Phase", modelNo: "SUN-6-G03", dcInput: "7.5KW || 2MPPT", extraColumn: EC_CT_1P, distributorPrice: 29799, dealerPrice: 31289 },
  { id: "o12", inverterRating: "5 KW/ 3-Phase", modelNo: "SUN-5-G03", dcInput: "6.2KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 42199, dealerPrice: 44309 },
  { id: "o13", inverterRating: "6 KW/ 3-Phase", modelNo: "SUN-6-G03", dcInput: "7.5KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 42799, dealerPrice: 44939 },
  { id: "o14", inverterRating: "7 KW/ 3-Phase", modelNo: "SUN-7-G03", dcInput: "9.1KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 44399, dealerPrice: 46619 },
  { id: "o15", inverterRating: "8 KW/ 3-Phase", modelNo: "SUN-8-G03", dcInput: "10.4KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 45099, dealerPrice: 47354 },
  { id: "o16", inverterRating: "10 KW/ 3-Phase", modelNo: "SUN-10-G03", dcInput: "13KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 45499, dealerPrice: 47774 },
  { id: "o17", inverterRating: "12 KW/ 3-Phase", modelNo: "SUN-12-G03", dcInput: "15.6KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 47599, dealerPrice: 49979 },
  { id: "o18", inverterRating: "15 KW/ 3-Phase", modelNo: "SUN-15-G05", dcInput: "19.5KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 56699, dealerPrice: 59534 },
  { id: "o19", inverterRating: "20 KW/ 3-Phase", modelNo: "SUN-20-G05", dcInput: "26KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 66999, dealerPrice: 70349 },
  { id: "o20", inverterRating: "25 KW/ 3-Phase", modelNo: "SUN-25-G05", dcInput: "32.5KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 72699, dealerPrice: 76334 },
  { id: "o21", inverterRating: "30 KW/ 3-Phase", modelNo: "SUN-30-G03", dcInput: "39KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 88999, dealerPrice: 93449 },
  { id: "o22", inverterRating: "33 KW/ 3-Phase", modelNo: "SUN-33-G03", dcInput: "42.9KW || 2MPPT", extraColumn: EC_METER_3P, distributorPrice: 91999, dealerPrice: 96599 },
  { id: "o23", inverterRating: "40 KW/ 3-Phase", modelNo: "SUN-40-G03", dcInput: "52KW || 3MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 119999, dealerPrice: 125999 },
  { id: "o24", inverterRating: "50 KW/ 3-Phase", modelNo: "SUN-50-G03", dcInput: "65KW || 4MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 131999, dealerPrice: 138599 },
  { id: "o25", inverterRating: "60 KW/ 3-Phase", modelNo: "SUN-60-G03", dcInput: "78KW || 4MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 154999, dealerPrice: 162749 },
  { id: "o26", inverterRating: "70 KW/ 3-Phase", modelNo: "SUN-70-G03", dcInput: "91KW || 4MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 202999, dealerPrice: 213149 },
  { id: "o27", inverterRating: "80 KW/ 3-Phase", modelNo: "SUN-80-G03", dcInput: "104KW || 4MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 209999, dealerPrice: 220499 },
  { id: "o28", inverterRating: "100 KW/ 3-Phase", modelNo: "SUN-100-G03", dcInput: "150KW || 6MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 250999, dealerPrice: 263549 },
  { id: "o29", inverterRating: "110 KW/ 3-Phase", modelNo: "SUN-110-G03", dcInput: "150KW || 6MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 259999, dealerPrice: 272999 },
  { id: "o30", inverterRating: "125 KW/ 3-Phase", modelNo: "SUN-125-G01P3", dcInput: "187.5KW || 8MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 309999, dealerPrice: 325499 },
  { id: "o31", inverterRating: "135 KW/ 3-Phase", modelNo: "SUN-135-G01P3", dcInput: "202.5KW || 8MPPT", extraColumn: EC_METER_CT_3P, distributorPrice: 315999, dealerPrice: 331799 },
];

const WATER_HEATER_TERMS: TermsAndConditions = {
  taxesAndFreight: "GST @ 5% extra on Invoice value. Prices Ex-Asansol. 100% advance payment before delivery. Transportation & Installation charges extra as per actual.",
  warranty: "10 years guarantee for ETC Glass Lined Classic Plus Model Solar Water Heaters.",
  technicalData: "ETC collector, 58-1800mm & 58-2100mm tubes, three coated vacuum tubes. Inner tank: Enamel Steel 2mm & 2.5mm with Glass Lined coating. 50mm PUF insulation. Outer tank powder coated. Frame angle 27° / 45°. Suitable for water hardness up to 4000 PPM. Assistant tank model to be installed if overhead tank height is more than 7 feet.",
  certifications: "MNRE (Govt. of India) approved. ISO 9001:2015, NSIC, BIS.",
  rms: "Price valid for 7 days from the effective date.",
  pricesValidFrom: "22nd October 2026",
};

const WATER_HEATER_ROWS: InverterRow[] = [
  { id: "w1", inverterRating: "110 LPD-58/1800", modelNo: "11 tubes", dcInput: "2", extraColumn: "39,461", distributorPrice: 15383, dealerPrice: 15083 },
  { id: "w2", inverterRating: "165 LPD-58/1800", modelNo: "16 tubes", dcInput: "3", extraColumn: "46,774", distributorPrice: 18270, dealerPrice: 17970 },
  { id: "w3", inverterRating: "200 LPD-58/1800", modelNo: "20 tubes", dcInput: "4", extraColumn: "53,472", distributorPrice: 20668, dealerPrice: 20368 },
  { id: "w4", inverterRating: "220 LPD-58/1800", modelNo: "21 tubes", dcInput: "5", extraColumn: "55,533", distributorPrice: 21244, dealerPrice: 20944 },
  { id: "w5", inverterRating: "270 LPD-58/1800", modelNo: "26 tubes", dcInput: "6", extraColumn: "63,533", distributorPrice: 24736, dealerPrice: 24436 },
  { id: "w6", inverterRating: "300 LPD-58/1800", modelNo: "30 tubes", dcInput: "7", extraColumn: "69,839", distributorPrice: 27906, dealerPrice: 27606 },
  { id: "w7", inverterRating: "500 LPD-58/2100", modelNo: "32 tubes", dcInput: "-", extraColumn: "85,752", distributorPrice: 35940, dealerPrice: 35640 },
  { id: "w8", inverterRating: "500 LPD-58/2100", modelNo: "38 tubes", dcInput: "10", extraColumn: "89,002", distributorPrice: 37216, dealerPrice: 36916 },
];

// Volta new dealer price list (Nov 2026). Customer Price = Dealer + 10%, the same markup as Volta's earlier sheet.
const VOLTA_ROWS: InverterRow[] = [
  { id: "v1", inverterRating: "12.8V", modelNo: "100AH", dcInput: "-", extraColumn: "LiFePO4", distributorPrice: 14750, dealerPrice: 16225 },
  { id: "v2", inverterRating: "12.8V", modelNo: "200AH", dcInput: "-", extraColumn: "LiFePO4", distributorPrice: 28000, dealerPrice: 30800 },
  { id: "v3", inverterRating: "25.6V", modelNo: "100AH", dcInput: "-", extraColumn: "LiFePO4", distributorPrice: 28000, dealerPrice: 30800 },
  { id: "v4", inverterRating: "25.6V", modelNo: "200AH", dcInput: "-", extraColumn: "LiFePO4", distributorPrice: 53000, dealerPrice: 58300 },
  { id: "v5", inverterRating: "48V", modelNo: "100AH", dcInput: "Master Slave", extraColumn: "LiFePO4", distributorPrice: 51000, dealerPrice: 56100 },
  { id: "v6", inverterRating: "51.2V", modelNo: "100AH", dcInput: "Master Slave", extraColumn: "LiFePO4", distributorPrice: 54000, dealerPrice: 59400 },
  { id: "v7", inverterRating: "48V", modelNo: "314AH", dcInput: "Master Slave", extraColumn: "LiFePO4", distributorPrice: 136000, dealerPrice: 149600 },
  { id: "v8", inverterRating: "51.2V", modelNo: "314AH", dcInput: "Master Slave", extraColumn: "LiFePO4", distributorPrice: 145000, dealerPrice: 159500 },
];

// Deye ESS lithium batteries, quoted by WattHut (Biplab, Ranchi). Our Price = our cost, Client Price = selling price.
const DEYE_BATTERY_ROWS: InverterRow[] = [
  { id: "db1", inverterRating: "LV 5 kW", modelNo: "SE-F5 Plus", dcInput: "51.2V 100Ah · 5.12 kWh", extraColumn: "LV · BMS Inbuilt", distributorPrice: 83000, dealerPrice: 0, ourPrice: 83000, clientPrice: 89000 },
  { id: "db2", inverterRating: "LV 12 kW", modelNo: "SE-F12", dcInput: "51.2V 230Ah · 11.8 kWh", extraColumn: "LV · BMS Inbuilt", distributorPrice: 185000, dealerPrice: 0, ourPrice: 185000, clientPrice: 195000 },
  { id: "db3", inverterRating: "LV 16 kW", modelNo: "SE-F16", dcInput: "51.2V 314Ah · 16 kWh", extraColumn: "LV · BMS Inbuilt", distributorPrice: 240000, dealerPrice: 0, ourPrice: 240000, clientPrice: 250000 },
  { id: "db4", inverterRating: "HV 5 kW", modelNo: "HV Module", dcInput: "51.2V 100Ah · 5.12 kWh", extraColumn: "HV · BMS Required (₹80,000 + 18% GST)", distributorPrice: 98000, dealerPrice: 0, ourPrice: 98000, clientPrice: 105000 },
  // WattHut catalogue items: prices awaited from WattHut.
  { id: "db5", inverterRating: "HV 25.6–87.04 kWh", modelNo: "BOS-G Pro", dcInput: "Rack-mount · LiFePO4", extraColumn: "HV Lithium Battery", distributorPrice: 0, dealerPrice: 0 },
  { id: "db6", inverterRating: "HV 7.68 kWh", modelNo: "BOS-A", dcInput: "38.4V 200Ah · Rack-mount", extraColumn: "HV Lithium Battery", distributorPrice: 0, dealerPrice: 0 },
  { id: "db7", inverterRating: "HV 214.5 kWh", modelNo: "BOS-B", dcInput: "768V 280Ah · Scalable clusters", extraColumn: "HV Lithium Battery", distributorPrice: 0, dealerPrice: 0 },
  { id: "db8", inverterRating: "100 kW – 2.5 MW", modelNo: "Deye BOS-B C&I ESS", dcInput: "Up to 3.44 MWh · 3-Phase", extraColumn: "C&I ESS Solution", distributorPrice: 0, dealerPrice: 0 },
  { id: "db9", inverterRating: "5.3 kWh", modelNo: "RW-F5.3-1H3", dcInput: "51.2V 100Ah · Stackable", extraColumn: "Residential ESS", distributorPrice: 0, dealerPrice: 0 },
  { id: "db10", inverterRating: "60 kW", modelNo: "GE-F60", dcInput: "3-Phase · 160–800V HV battery · 10 MPPT", extraColumn: "ESS Hybrid Inverter", distributorPrice: 0, dealerPrice: 0 },
  { id: "db11", inverterRating: "257.23 kWh", modelNo: "Outdoor BESS + 125 kW PCS", dcInput: "LiFePO4 · SmartAir cooling · Fire protection", extraColumn: "Outdoor BESS", distributorPrice: 0, dealerPrice: 0 },
];

// Deye distributor for both the hybrid and on-grid price lists (valid from 1 Apr 2026).
const WATTHUT: PriceSource = {
  supplierName: "WattHut Electronics Pvt. Ltd.",
  supplierType: "Distributor",
  location: "Plot No. 07, Udyog Kendra-1, Ecotech-III, Greater Noida, U.P. 201301",
  contact: "+91 98718 88176 · sales@watthut.com",
  priceListDate: "1st April 2026",
};

/** Brings an older saved line's row text up to date with corrected defaults, keeping prices and custom text. */
export function migrateRows(saved: ProductPricing, def: ProductPricing): ProductPricing {
  if ((saved.dataRevision ?? 0) >= (def.dataRevision ?? 0)) return saved;
  const rows = saved.rows.map((r) => {
    const d = def.rows.find((x) => x.id === r.id);
    return d && OLD_EXPORT_CONTROL.includes(r.extraColumn) ? { ...r, extraColumn: d.extraColumn } : r;
  });
  // A new supplier price list replaces the saved prices of the rows it covers.
  if (def.priceRevision && (saved.dataRevision ?? 0) < def.priceRevision)
    for (const [n, r] of rows.entries()) {
      const d = def.rows.find((x) => x.id === r.id);
      if (d) rows[n] = { ...r, distributorPrice: d.distributorPrice, dealerPrice: d.dealerPrice };
    }
  // Rows added to the defaults later (e.g. new catalogue items) are appended.
  for (const d of def.rows) if (!saved.rows.some((r) => r.id === d.id)) rows.push(d);
  // Combo-warranty note added to the defaults later.
  const terms = /combo/i.test(def.terms.warranty) && !/combo/i.test(saved.terms.warranty)
    ? { ...saved.terms, warranty: `${saved.terms.warranty} ${def.terms.warranty.slice(def.terms.warranty.search(/Combo/))}`.trim() }
    : saved.terms;
  const newList = !!def.priceRevision && (saved.dataRevision ?? 0) < def.priceRevision;
  return { ...saved, rows,
    terms: newList ? { ...terms, pricesValidFrom: def.terms.pricesValidFrom, rms: def.terms.rms } : terms,
    source: newList ? { ...saved.source, priceListDate: def.source.priceListDate } : saved.source,
    label: def.type === "deye-battery" ? def.label : saved.label, dataRevision: def.dataRevision };
}

// Balance-of-system & service rates used by the BOM / proposal builder. `extraColumn` is the BOM key.
// Rates start at 0 (not set) — the owner fills them in; nothing is assumed.
const BOS_ROWS: InverterRow[] = [
  ["r1", "Vikram Solar module", "per Wp", "panel_wp", 0.05],
  ["r2", "Module mounting structure (GI/HDG)", "per kW", "structure_kw", 0.05],
  ["r3", "DCDB with fuse & SPD", "per unit", "dcdb", 0.18],
  ["r4", "ACDB with MCB & SPD", "per unit", "acdb", 0.18],
  ["r5", "4 sq.mm Cu solar DC cable", "per metre", "dc_cable_m", 0.18],
  ["r6", "6 sq.mm Cu AC cable", "per metre", "ac_cable_m", 0.18],
  ["r7", "Earthing kit (chemical, per pit)", "per pit", "earthing_pit", 0.18],
  ["r8", "Lightning arrester", "per unit", "la", 0.18],
  ["r9", "Net meter / DISCOM charges", "per unit", "net_meter", 0.18],
  ["r10", "Installation, testing & commissioning", "per kW", "labour_kw", 0.18],
  ["r11", "Transport", "per job", "transport", 0.18],
].map(([id, item, unit, key, gst]) => ({ id: String(id), inverterRating: String(item), modelNo: String(unit), dcInput: `GST ${Math.round(Number(gst) * 100)}%`, extraColumn: String(key), distributorPrice: 0, dealerPrice: 0 }));

export const DEFAULT_PRODUCTS: ProductPricing[] = [
  {
    type: "hybrid",
    label: "Deye Hybrid Inverters (Residential & C&I)",
    extraColumnLabel: "Compatible Batteries",
    hideDiscounts: true,
    ourDiscount: 0.05,
    clientFromDistGst: true,
    rows: HYBRID_ROWS,
    terms: HYBRID_TERMS,
    dataRevision: 1,
    source: WATTHUT,
  },
  {
    type: "ongrid",
    label: "Deye On-Grid Inverters (Residential & C&I)",
    extraColumnLabel: "Export Control",
    dataRevision: 1,
    hideDiscounts: true,
    ourDiscount: 0.05,
    clientFromDistGst: true,
    rows: ONGRID_ROWS,
    terms: ONGRID_TERMS,
    source: WATTHUT,
  },
  {
    type: "water-heater",
    label: "Supreme Solar ETC Glass Lined Water Heaters (Classic Plus)",
    extraColumnLabel: "M.R.P",
    hideDiscounts: true,
    showClientPricing: true,
    columnLabels: {
      inverterRating: "Glass Lined System",
      modelNo: "No. of Tubes",
      dcInput: "No. of Users",
      distributorPrice: "Below 1 Lakh Price",
      dealerPrice: "Above 1 Lakh Price",
      rms: "Price Validity",
    },
    rows: WATER_HEATER_ROWS,
    terms: WATER_HEATER_TERMS,
    source: {
      supplierName: "Supreme Solar Projects Pvt. Ltd.",
      supplierType: "Company",
      location: "Branch: Arti Industries Pvt Ltd, DVC Sub Station Road, Kalipahari, Ningha, Asansol, Paschim Bardhaman, WB-713339",
      contact: "",
      priceListDate: "Ex-Asansol Price List, 22nd October 2026",
    },
  },


  {
    type: "volta-battery",
    dataRevision: 1,
    priceRevision: 1,
    label: "Volta Lithium Battery Packs (LiFePO4)",
    extraColumnLabel: "Chemistry",
    hideDiscounts: true,
    showDealerGst: true,
    gstRate: 0.18,
    columnLabels: {
      inverterRating: "Voltage",
      modelNo: "Amp-Hour",
      dcInput: "Type",
      distributorPrice: "Dealer Price",
      dealerPrice: "Customer Price",
      rms: "Battery",
    },
    rows: VOLTA_ROWS,
    terms: {
      taxesAndFreight: "18% GST extra. Transportation will be extra.",
      warranty: "5 Years Warranty.",
      technicalData: "The above prices are subject to change without prior notice.",
      certifications: "Any disputes are subject to Faridabad jurisdiction only.",
      rms: "Lithium Battery Packs (LiFePO4), prismatic cells (Highstar / Great Power), 4500 cycles at 80% DoD, IP65.",
      pricesValidFrom: "November 2026 (new price list)",
    },
    source: {
      supplierName: "Volta Lithium Hub Private Limited",
      supplierType: "Company",
      location: "Plot No. 13, Industrial Area, Dabua Pali Road, Near 17 No. Chungi, Faridabad (HR) 121004",
      contact: "+91 85120-44787, 99964-31366 | info@voltalithiumhub.com | voltalithiumhub.in",
      priceListDate: "New Dealer Price List, November 2026",
    },
  },
  {
    type: "deye-battery",
    clientExGst: true,
    label: "Deye Lithium Batteries & ESS",
    dataRevision: 1,
    extraColumnLabel: "Type / BMS",
    hideDiscounts: true,
    gstRate: 0.18,
    columnLabels: {
      inverterRating: "Capacity",
      modelNo: "Model No.",
      dcInput: "Specs",
      distributorPrice: "Cost Price",
      dealerPrice: "Dealer Price",
      rms: "Battery",
    },
    rows: DEYE_BATTERY_ROWS,
    terms: {
      taxesAndFreight: "18% GST Extra.",
      warranty: "SE-F5 Plus: 10 Years. SE-F12 / SE-F16: 5 Years (extendable to 10). LiFePO4, 6000+ cycles. Combo: Deye inverter + Deye battery (battery capacity ≥ inverter capacity) → 10 Years warranty on both inverter and battery.",
      technicalData: "HV BMS ₹80,000 + 18% GST (HV only; LV has BMS inbuilt). Rack (8) ₹20,000 + 18% GST, Rack (12) ₹25,000 + 18% GST.",
      certifications: "HV 5 kW bulk rate (7 pcs): ₹96,000 + 18% GST each.",
      rms: "Compatible with Deye hybrid inverters.",
      pricesValidFrom: "July 2026",
    },
    source: { ...WATTHUT, contact: "Biplab Salar (WattHut sales, Ranchi) · " + WATTHUT.contact, priceListDate: "WhatsApp quote, July 2026" },
  },
  {
    type: "bos-rates",
    label: "BOS & Services Rate Card",
    extraColumnLabel: "BOM key",
    hideDiscounts: true,
    clientExGst: true,
    gstRate: 0.18,
    columnLabels: { inverterRating: "Item", modelNo: "Unit", dcInput: "GST", distributorPrice: "Our cost", dealerPrice: "Dealer", rms: "Rate card" },
    rows: BOS_ROWS,
    terms: {
      taxesAndFreight: "Rates exclude GST; GST shown per item.",
      warranty: "As per manufacturer / workmanship 5 years.",
      technicalData: "Used by the BOM & proposal builder to price every line of a quotation.",
      certifications: "",
      rms: "Fill 'Our cost' and 'Client Price' for each item; leave 0 if not used.",
      pricesValidFrom: "",
    },
    source: { ...EMPTY_SOURCE },
  },
];

export function round(n: number): number {
  return Math.round(n);
}

export function computeDiscounted(distributorPrice: number, discount: number): number {
  return round(distributorPrice * (1 - discount));
}

export function computeDiscountedWithGst(distributorPrice: number, discount: number): number {
  return round(distributorPrice * (1 - discount) * (1 + GST_RATE));
}

export function computeWithGst(distributorPrice: number, gstRate: number = GST_RATE): number {
  return round(distributorPrice * (1 + gstRate));
}

/** Our purchase price: Distributor Price less our discount, without GST. */
export function computeOurPrice(distributorPrice: number, ourDiscount: number): number {
  return round(distributorPrice * (1 - ourDiscount));
}

export function computeOurPriceWithGst(distributorPrice: number, ourDiscount: number, gstRate: number = GST_RATE): number {
  return round(distributorPrice * (1 - ourDiscount) * (1 + gstRate));
}

/** Prices actually shown for a row: a typed override wins, otherwise the formula. */
export function effectivePrices(row: InverterRow, product: Pick<ProductPricing, "gstRate" | "ourDiscount" | "clientFromDistGst" | "clientExGst">) {
  const g = product.gstRate ?? GST_RATE;
  const distGst = row.distGstPrice ?? computeWithGst(row.distributorPrice, g);
  const our = row.ourPrice ?? (product.ourDiscount !== undefined ? computeOurPrice(row.distributorPrice, product.ourDiscount) : undefined);
  const ourGst = row.ourGstPrice ?? (our !== undefined ? round(our * (1 + g)) : undefined);
  const client = row.clientPrice ?? (product.clientFromDistGst ? computeWithGst(row.distributorPrice, g) : undefined);
  return {
    distGst,
    our,
    ourGst,
    client,
    manual: { distGst: row.distGstPrice !== undefined, our: row.ourPrice !== undefined, ourGst: row.ourGstPrice !== undefined, client: row.clientPrice !== undefined },
  };
}

export function computeClientPrice(price: number): number {
  return round(price * (1 + CLIENT_MARGIN));
}

export function computeClientPriceWithGst(price: number): number {
  return round(price * (1 + CLIENT_MARGIN) * (1 + GST_RATE));
}

// "110 LPD-58/1800" -> 110
export function parseLitres(systemName: string): number {
  const match = systemName.match(/(\d+(?:\.\d+)?)\s*LPD/i);
  return match ? Number(match[1]) : 0;
}

// Asansol to site and back
export function computeTransport(km: number): number {
  return round(km * 2 * TRANSPORT_RATE_PER_KM);
}
