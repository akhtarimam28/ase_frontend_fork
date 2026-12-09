import type { SystemType } from "../../crm/lib/types";
import type { PaymentMode } from "./types";

export type DocType = "quotation" | "proforma" | "invoice" | "credit_note" | "delivery_challan";
export type DocStatus = "draft" | "sent" | "accepted" | "rejected" | "issued" | "partially_paid" | "paid" | "delivered" | "void";

export type Party = {
  name?: string;
  company?: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  gstin?: string;
  billingAddress?: string;
  shippingAddress?: string;
  state?: string;
  stateCode?: string;
};

export type Customer = Party & { _id: string; name: string; city?: string; pincode?: string; lead?: string; notes?: string; active: boolean };

export type DocItem = {
  product?: string | { _id: string; sku: string; name: string; category?: string; datasheets?: string[] } | null;
  description: string;
  hsn?: string;
  qty: number;
  unit?: string;
  rate: number;
  discountPct: number;
  gstRate: number;
  composite?: boolean;
  title?: string;
  specLines?: string[];
  warranty?: string;
  discountAmt?: number;
  optionGroup?: string;
  qtyDisplayOnly?: boolean;
  highlight?: Highlight;
  mrp?: number;
  subLines?: { group?: string; text: string; qty?: string }[];
  taxable?: number;
  taxAmount?: number;
  amount?: number;
};

export type TaxRow = { hsn: string; rate: number; taxable: number; cgst: number; sgst: number; igst: number };

export type SolarSpec = {
  kw?: number;
  systemType?: SystemType;
  segment?: string;
  panelWp?: number;
  panelCount?: number;
  panelName?: string;
  inverterName?: string;
  batteryName?: string;
  tariff?: number;
  annualUnits?: number;
  annualSavings?: number;
  subsidy?: number;
  netCost?: number;
  paybackYears?: number;
};

export type SalesDoc = {
  _id: string;
  type: DocType;
  docNo: string;
  date: string;
  validTill?: string | null;
  dueDate?: string | null;
  customerRef?: string | null;
  customer?: Party;
  placeOfSupply?: string;
  interState: boolean;
  items: DocItem[];
  discountPct: number;
  serviceGstRate?: number;
  subtotal: number;
  taxableTotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  taxTotal: number;
  roundOff: number;
  total: number;
  amountInWords: string;
  taxSummary: TaxRow[];
  amountPaid: number;
  amountCredited: number;
  status: DocStatus;
  issuedAt?: string;
  notes?: string;
  terms?: string;
  source?: { _id: string; type: DocType; docNo: string } | string | null;
  lead?: { _id: string; leadNo: string; name: string } | string | null;
  project?: { _id: string; projectNo: string } | string | null;
  kind: "product" | "solar";
  solarSpec?: SolarSpec;
  proposal?: { coverNote?: string; siteDetails?: string; roofType?: string; shadowFreeArea?: string };
  showPrices?: boolean;
  warehouse?: { _id: string; name: string } | string | null;
  stockPosted?: boolean;
  transport?: { vehicleNo?: string; transporter?: string; ewayBillNo?: string; driverName?: string; driverPhone?: string };
  reason?: string;
  quoteCode?: string;
  quoteLayout?: QuoteLayout;
  optionTotals?: { group: string; total: number }[];
  afterTaxDiscount?: number;
  createdAt: string;
};

export type Highlight = "" | "yellow" | "green" | "grey" | "cyan";
export type TermLine = { text: string; highlight?: Highlight; bold?: boolean; color?: "" | "red"; children?: TermLine[] };
export type QuoteColumnKey = "sl" | "desc" | "mrp" | "rate" | "discount" | "discounted" | "qty" | "taxable" | "gst" | "amount";
export type QuoteColumn = { key: QuoteColumnKey; label: string; show: boolean };
export type QuoteLayout = {
  columns?: QuoteColumn[];
  companyLabel?: string;
  boldRate?: boolean;
  subtitle?: string;
  pricingMode?: "lines" | "package" | "bundle";
  packageQty?: string;
  showGstSplit?: boolean;
  showDiscountCols?: boolean;
  hideGrandTotal?: boolean;
  highlightTotal?: Highlight;
  upgrades?: { label: string; delta: number; style?: "upgrade" | "note" }[];
  commercialTitle?: string;
  commercialTerms?: TermLine[];
  termsTitle?: string;
  terms?: TermLine[];
  bankOnOwnPage?: boolean;
  validDays?: number;
  closing?: { style?: "plain" | "underline" | "personal"; name?: string };
  // Print template: "classic" (QuotePrintClassic, default) or "premium" (Vrindavan navy/gold, QuotePrintPremium).
  template?: "classic" | "premium" | "teal";
  lang?: "en" | "hi";
  // Optional products listed under the total, not added to it (ref 0118).
  alternatives?: { text: string; price: number; gstRate: number }[];
  quoteType?: QuoteType;
  // Premium section on/off overrides; missing ids fall back to the quote type's default list.
  sections?: Partial<Record<SectionId, boolean>>;
  premium?: PremiumSpec;
};

export type QuoteType = "ongrid" | "offgrid" | "hybrid" | "vfd" | "combo" | "inverter" | "battery" | "panel" | "water_heater" | "street_light" | "custom";
export type SectionId =
  | "investment" | "scope" | "bos" | "warranty" | "gst" | "generation" | "backup" | "pump" | "roi" | "environment"
  | "timeline" | "payment" | "customerScope" | "exclusions" | "commercial" | "why" | "agreement" | "notes" | "photos" | "alternatives" | "company" | "acceptance";
export type KV = { k: string; v: string; x?: string };
export type PremiumSpec = {
  kwp?: number;
  phase?: string;
  batteryKwh?: number;
  tariff?: number;
  yieldPerKwp?: number;
  escalation?: number;
  degradation?: number;
  gstMode?: "7030" | "itemwise";
  netMetering?: { included?: boolean; amount?: number };
  backupLoads?: KV[];
  images?: string[];
  photos?: string[];
  pumpHp?: number;
  pumpHead?: number;
  pumpLpd?: number;
  dieselLitresPerDay?: number;
  dieselPrice?: number;
  headline?: string;
  warranty?: KV[];
  timeline?: KV[];
  payments?: KV[];
  customerScope?: KV[];
  exclusions?: KV[];
  commercial?: KV[];
  why?: KV[];
  commitments?: KV[];
  agreement?: KV[];
  notes?: string[];
  benefits?: KV[];
};

export type CompanySettings = {
  companyName: string;
  tagline?: string;
  logoUrl?: string;
  address?: string;
  state?: string;
  stateCode?: string;
  gstin?: string;
  pan?: string;
  phone?: string;
  email?: string;
  website?: string;
  bank?: { name?: string; accountName?: string; accountNo?: string; ifsc?: string; branch?: string; upi?: string };
  signatory?: string;
  signatureUrl?: string;
  letterheadUrl?: string;
  prefixes: Record<string, string>;
  terms: Partial<Record<DocType, string>>;
  about?: string;
  solar: Record<string, number>;
};

export type SalesPayment = {
  _id: string;
  receiptNo?: string;
  amount: number;
  mode: PaymentMode;
  reference?: string;
  receivedAt: string;
  notes?: string;
  by?: { _id: string; name: string };
};

export type CertComponent = { name?: string; make?: string; model?: string; qty?: number; serials?: string; warrantyYears?: number; performanceWarrantyYears?: number };

export type Certificate = {
  _id: string;
  certNo: string;
  type: "completion" | "warranty";
  date: string;
  customer?: { name?: string; phone?: string; address?: string; state?: string };
  invoice?: { _id: string; docNo: string; date?: string } | string | null;
  project?: { _id: string; projectNo: string } | string | null;
  systemKw?: number;
  systemType?: string;
  installDate?: string | null;
  commissionDate?: string | null;
  discomAppNo?: string;
  consumerNo?: string;
  components: CertComponent[];
  workmanshipWarrantyYears?: number;
  notes?: string;
};

// URL slug ↔ document type, plus the labels used on screen and in print.
export const DOC_META: Record<DocType, { slug: string; label: string; plural: string; printTitle: string; draftTitle: string }> = {
  quotation: { slug: "quotations", label: "Quotation", plural: "Quotations", printTitle: "Quotation", draftTitle: "Quotation" },
  proforma: { slug: "proforma", label: "Proforma Invoice", plural: "Proforma Invoices", printTitle: "Proforma Invoice", draftTitle: "Proforma Invoice" },
  invoice: { slug: "invoices", label: "Tax Invoice", plural: "Bills / Tax Invoices", printTitle: "Tax Invoice", draftTitle: "Draft Invoice" },
  credit_note: { slug: "credit-notes", label: "Credit Note", plural: "Credit Notes", printTitle: "Credit Note", draftTitle: "Draft Credit Note" },
  delivery_challan: { slug: "challans", label: "Delivery Challan", plural: "Delivery Challans", printTitle: "Delivery Challan", draftTitle: "Delivery Challan (Draft)" },
};

export const typeFromSlug = (slug: string) => (Object.keys(DOC_META) as DocType[]).find((t) => DOC_META[t].slug === slug);
export const docHref = (d: { _id: string; type: DocType }) => `/admin/erp/sales/${DOC_META[d.type].slug}/${d._id}`;

export const DOC_STATUSES: { value: DocStatus; label: string; color: string }[] = [
  { value: "draft", label: "Draft", color: "bg-surface text-foreground/80" },
  { value: "sent", label: "Sent", color: "bg-sky-100 text-sky-700" },
  { value: "accepted", label: "Accepted", color: "bg-emerald-100 text-emerald-700" },
  { value: "rejected", label: "Rejected", color: "bg-red-100 text-red-700" },
  { value: "issued", label: "Issued", color: "bg-sky-100 text-sky-700" },
  { value: "partially_paid", label: "Part Paid", color: "bg-amber-100 text-amber-800" },
  { value: "paid", label: "Paid", color: "bg-emerald-100 text-emerald-700" },
  { value: "delivered", label: "Delivered", color: "bg-emerald-100 text-emerald-700" },
  { value: "void", label: "Void", color: "bg-red-100 text-red-700" },
];

// Manual status actions per type; mirrors STATUS_FLOW in backend/src/routes/salesDocs.js.
export const STATUS_ACTIONS: Record<DocType, Partial<Record<DocStatus, { to: DocStatus; label: string; danger?: boolean }[]>>> = {
  quotation: {
    draft: [{ to: "sent", label: "Mark Sent" }],
    sent: [{ to: "accepted", label: "Accepted" }, { to: "rejected", label: "Rejected", danger: true }],
    rejected: [{ to: "sent", label: "Re-open" }],
  },
  proforma: { draft: [{ to: "sent", label: "Mark Sent" }], sent: [{ to: "accepted", label: "Accepted" }] },
  invoice: { draft: [{ to: "issued", label: "Issue Invoice" }] },
  credit_note: { draft: [{ to: "issued", label: "Issue Credit Note" }] },
  delivery_challan: { draft: [{ to: "issued", label: "Dispatch" }], issued: [{ to: "delivered", label: "Mark Delivered" }] },
};
export const canVoid = (d: SalesDoc) =>
  d.status !== "void" &&
  ((d.type === "invoice" && d.status === "issued") ||
    (d.type === "credit_note" && d.status === "issued") ||
    (d.type === "delivery_challan" && d.status !== "delivered") ||
    (["quotation", "proforma"].includes(d.type) && d.status !== "draft"));

export const GST_RATES = [0, 0.05, 0.12, 0.18, 0.28];

// GST state codes (first two digits of a GSTIN).
export const STATES: { code: string; name: string }[] = [
  ["01", "Jammu & Kashmir"], ["02", "Himachal Pradesh"], ["03", "Punjab"], ["04", "Chandigarh"], ["05", "Uttarakhand"],
  ["06", "Haryana"], ["07", "Delhi"], ["08", "Rajasthan"], ["09", "Uttar Pradesh"], ["10", "Bihar"], ["11", "Sikkim"],
  ["12", "Arunachal Pradesh"], ["13", "Nagaland"], ["14", "Manipur"], ["15", "Mizoram"], ["16", "Tripura"], ["17", "Meghalaya"],
  ["18", "Assam"], ["19", "West Bengal"], ["20", "Jharkhand"], ["21", "Odisha"], ["22", "Chhattisgarh"], ["23", "Madhya Pradesh"],
  ["24", "Gujarat"], ["26", "Dadra & Nagar Haveli and Daman & Diu"], ["27", "Maharashtra"], ["29", "Karnataka"], ["30", "Goa"],
  ["31", "Lakshadweep"], ["32", "Kerala"], ["33", "Tamil Nadu"], ["34", "Puducherry"], ["35", "Andaman & Nicobar"],
  ["36", "Telangana"], ["37", "Andhra Pradesh"], ["38", "Ladakh"],
].map(([code, name]) => ({ code, name }));
export const stateByCode = (code?: string) => STATES.find((s) => s.code === code);

export const pct = (rate: number) => `${Math.round(rate * 1000) / 10}%`;
export const inr2 = (n?: number) => (n == null ? "—" : new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n));
