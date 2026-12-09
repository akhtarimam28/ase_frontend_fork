// Presentation defaults and helpers for the "Astral Classic" quotation print (QuotePrintClassic).
import { inr2, stateByCode, STATES, type DocItem, type QuoteColumn, type QuoteColumnKey, type QuoteLayout, type SalesDoc, type TermLine } from "./sales";

const t = (text: string, extra: Partial<TermLine> = {}): TermLine => ({ text, ...extra });

// Page-2 terms used on every product quote (inverter / battery / combo).
export const PRODUCT_TERMS: TermLine[] = [
  t("Additional features, accessories, or customizations requested beyond the standard scope shall be chargeable extra."),
  t("Free replacement shall be applicable only in case of manufacturing defects. Warranty shall become void in case of:", {
    children: [t("Physical damage"), t("Tampering or unauthorized opening of the product seal"), t("Improper installation or misuse")],
  }),
  t("Warranty Claim Requirements:", {
    children: [t("Proper AC/DC Protection Box with suitable MCB, Fuse, and SPD is mandatory"), t("Proper Earthing arrangement for both inverter and battery is mandatory")],
  }),
  t("In case any unit or accessory is found tampered, service inspection and troubleshooting visit charges shall be borne by the customer on actual basis."),
  t("{{payment}}"),
  t("Kindly review the above quotation and provide your confirmation for further processing."),
  t("For any queries regarding this quotation, please feel free to contact."),
];

// Commercial terms for a solar plant / package quote.
export const SYSTEM_TERMS: TermLine[] = [
  t("Additional features, accessories, civil work, electrical work, or customizations requested beyond the standard scope shall be chargeable extra."),
  t("Free replacement shall be applicable only in case of manufacturing defects. Warranty shall become void in case of:", {
    children: [t("Physical damage"), t("Tampering or unauthorized opening of equipment"), t("Improper installation, misuse, negligence, or external damage")],
  }),
  t("Warranty Claim Requirements:", {
    children: [
      t("Proper ACDB/DCDB Protection with suitable MCB, Fuse, and SPD is mandatory."),
      t("Proper Earthing arrangement for Solar System, Inverter, and Battery is mandatory."),
      t("System must be operated within recommended technical parameters."),
    ],
  }),
  t("In case any equipment or accessory is found tampered, service inspection, troubleshooting, repair, or site visit charges shall be borne by the customer on actual basis."),
  t("{{payment}}"),
  t("Kindly review the above quotation and provide your confirmation for further processing."),
  t("For any queries regarding this quotation, please feel free to contact us."),
  t("Module warranty shall be applicable as per manufacturer's standard warranty policy."),
];

export const PAYMENT_PRESETS = [
  "Payment Terms: 100% Advance Payment against Purchase Order (P.O.) prior to material dispatch.",
  "Payment Terms: 50% Advance for Booking, Balance 50% Before Dispatch.",
  "Payment Terms: 60% Advance Payment against Purchase Order (P.O.) prior to product dispatch, 30% before installation and the rest 10% Immediately After Successful Installation & Commissioning.",
  "Payment Terms: 70% Advance Payment against Purchase Order (P.O.), 20% before material dispatch and rest 10% at the time of project completion.",
];

export const NOT_INCLUDED = "Installation, transportation, taxes, accessories, commissioning, or any other charges are not included unless specifically mentioned.";
export const NET_METERING = "Net metering charges extra as per project.";
export const TRANSPORT_OPTIONS = [
  "Transportation Charges: Free of cost till quotation validity.",
  "Transportation Charges: Extra, as applicable on actual basis.",
  "Transportation Charges: Included in project cost.",
];

// {{total}}, {{totalLabel}}, {{option:A}}, {{upgrade:0}} and {{payment}} are filled at print time.
export function defaultLayout(kind: "product" | "package"): QuoteLayout {
  if (kind === "package")
    return {
      pricingMode: "package",
      packageQty: "1 Set",
      commercialTitle: "General Terms",
      commercialTerms: [
        t("Total Project Cost (including GST): {{total}}", { highlight: "yellow" }),
        t("Scope of Supply:", { children: [t("{{scope}}")] }),
        t(TRANSPORT_OPTIONS[1]),
        t("Product Warranty:", { children: [t("{{warranties}}")] }),
      ],
      termsTitle: "Commercial Terms",
      terms: SYSTEM_TERMS.map((x) => (x.text === "{{payment}}" ? t(PAYMENT_PRESETS[3]) : x)),
      bankOnOwnPage: true,
      validDays: 7,
      closing: { style: "personal" },
    };
  return {
    pricingMode: "lines",
    showDiscountCols: true,
    commercialTitle: "Commercial Terms",
    commercialTerms: [
      t("{{totalLabel}}: {{total}}", { highlight: "green" }),
      t(NOT_INCLUDED),
      t("Product Warranty:", { children: [t("{{warranties}}")] }),
    ],
    termsTitle: "Terms & Conditions",
    terms: PRODUCT_TERMS.map((x) => (x.text === "{{payment}}" ? t(PAYMENT_PRESETS[0]) : x)),
    validDays: 7,
    closing: { style: "personal" },
  };
}

export const itemName = (i: DocItem) => i.title || i.description.split("\n")[0];

// "Total Product Cost (Including GST) for Inverter + Battery Combo" — wording follows the item mix.
export function totalLabel(d: Pick<SalesDoc, "items">) {
  const names = d.items.map((i) => itemName(i).toLowerCase());
  const inv = names.some((n) => n.includes("inverter"));
  const bat = names.some((n) => n.includes("battery"));
  if (inv && bat) return "Total Product Cost (Including GST) for Inverter + Battery Combo";
  if (names.length === 1 && inv) return "Total Product Cost (Including GST) for Inverter";
  return "Total Product Cost (Including GST)";
}

// Subtitle such as "Deye 5KW/48V Hybrid Inverter and Battery", built from item titles.
export function autoSubtitle(d: Pick<SalesDoc, "items" | "quoteLayout">) {
  if (d.quoteLayout?.pricingMode === "package") {
    const kw = d.items.map((i) => itemName(i).match(/(\d+(?:\.\d+)?)\s*kw/i)?.[1]).find(Boolean);
    return `${kw ? `${kw}KW ` : ""}Hybrid Solar Power Plant`;
  }
  const first = d.items[0] ? itemName(d.items[0]).replace(/\s*solar\s*/i, " ").replace(/\s+/g, " ").trim() : "";
  const hasBattery = d.items.some((i) => /battery/i.test(itemName(i)));
  const hasInverter = d.items.some((i) => /inverter/i.test(itemName(i)));
  if (hasInverter && hasBattery) return `${first.replace(/inverter.*$/i, "Inverter")} and Battery`;
  return first;
}

export const closingName = (d: Pick<SalesDoc, "customer" | "quoteLayout">) => {
  if (d.quoteLayout?.closing?.name) return d.quoteLayout.closing.name;
  const c = d.customer;
  const who = c?.contactPerson || c?.name || c?.company || "";
  // "Mr. UMA KANT GUPTA" → "Mr. UMA"; "M/S Ceramics India" and other business names are kept whole.
  if (/^m\/s\b|pvt|ltd|llp|enterprises|solutions|traders|works|india\b/i.test(who)) return who;
  const m = who.match(/^((?:mr|mrs|ms|dr|shri|smt)\.?\s+)(\S+)/i);
  return m ? `${m[1]}${m[2]}` : who;
};

export const warrantyLines = (items: DocItem[]) =>
  items.filter((i) => i.warranty).map((i) => `${i.warranty} Warranty on ${itemName(i)}`);

// Fill tokens in one term line; list tokens ({{scope}}, {{warranties}}) expand into several lines.
export function expandTerms(lines: TermLine[] | undefined, d: SalesDoc): TermLine[] {
  const rs = (n: number) => `Rs. ${inr2(n)}/- only`;
  const fill = (s: string) =>
    s
      .replace(/\{\{totalLabel\}\}/g, totalLabel(d))
      .replace(/\{\{total\}\}/g, rs(d.total))
      .replace(/\{\{option:(\w+)\}\}/g, (_, g) => rs(d.optionTotals?.find((o) => o.group === g)?.total ?? 0))
      .replace(/\{\{upgrade:(\d+)\}\}/g, (_, n) => rs(d.total + (d.quoteLayout?.upgrades?.[Number(n)]?.delta ?? 0)));
  const out: TermLine[] = [];
  for (const l of lines ?? []) {
    if (l.text === "{{scope}}") {
      out.push(...d.items.map((i) => ({ text: itemName(i) })));
      continue;
    }
    if (l.text === "{{warranties}}") {
      out.push(...warrantyLines(d.items).map((text) => ({ ...l, text })));
      continue;
    }
    out.push({ ...l, text: fill(l.text), children: l.children ? expandTerms(l.children, d) : undefined });
  }
  return out;
}

// GSTIN: 15 chars, state code + PAN + entity + Z + checksum (mod-36).
const CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export function gstinProblem(gstin?: string, state?: string, address?: string): string | null {
  if (!gstin) return null;
  const g = gstin.trim().toUpperCase();
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) return "GSTIN format looks wrong (should be 15 characters, e.g. 20ABCDE1234F1Z5).";
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const p = CH.indexOf(g[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(p / 36) + (p % 36);
  }
  if (CH[(36 - (sum % 36)) % 36] !== g[14]) return "GSTIN checksum is invalid — check for a typo.";
  const st = stateByCode(g.slice(0, 2));
  const where = `${state ?? ""} ${address ?? ""}`.toLowerCase();
  const named = STATES.find((s) => where.includes(s.name.toLowerCase()));
  if (st && named && named.code !== st.code) return `GSTIN is registered in ${st.name} (${st.code}) but the address is in ${named.name}. Was it copied from another customer?`;
  return null;
}

// ---- Table columns -------------------------------------------------------------------------------
const LABELS: Record<QuoteColumnKey, string> = {
  sl: "Sl. No.",
  desc: "Description",
  mrp: "MRP",
  gst: "GST",
  rate: "Rate",
  discount: "Discount",
  discounted: "Discounted Price",
  qty: "Qty",
  taxable: "Amount",
  amount: "Amount",
};
const cols = (order: QuoteColumnKey[], labels: Partial<Record<QuoteColumnKey, string>> = {}): QuoteColumn[] => {
  const all: QuoteColumnKey[] = ["sl", "desc", "mrp", "rate", "discount", "discounted", "qty", "taxable", "gst", "amount"];
  return [...order, ...all.filter((k) => !order.includes(k))].map((key) => ({ key, label: labels[key] ?? LABELS[key], show: order.includes(key) }));
};

// Column layouts seen on real Astral quotes.
export const COLUMN_PRESETS: { name: string; columns: QuoteColumn[] }[] = [
  { name: "Rate · Qty · Discount · Discounted · Amount", columns: cols(["sl", "desc", "rate", "qty", "discount", "discounted", "amount"]) },
  { name: "Rate · Discount · Discounted · Qty · Amount", columns: cols(["sl", "desc", "rate", "discount", "discounted", "qty", "amount"]) },
  { name: "Rate · Qty · Amount", columns: cols(["sl", "desc", "rate", "qty", "amount"]) },
  { name: "Qty · Rate · Amount", columns: cols(["sl", "desc", "qty", "rate", "amount"]) },
  { name: "Qty · Amount", columns: cols(["sl", "desc", "qty", "amount"]) },
  { name: "Rate · Quantity · Amount · Amount incl. GST", columns: cols(["sl", "desc", "rate", "qty", "taxable", "amount"], { qty: "Quantity" }) },
  { name: "Water heater: MRP · Rate excl. GST · Qty · Amount · GST · Total", columns: cols(["sl", "desc", "mrp", "rate", "qty", "taxable", "gst", "amount"], { rate: "Rate / Unit (Excl. GST)", taxable: "Amount (Excl. GST)", amount: "Total Amount (Incl. GST)" }) },
];

// Columns for a quote; quotes saved before columns existed fall back to the old discount-column switch.
export function resolveColumns(L: QuoteLayout, items: DocItem[]): QuoteColumn[] {
  if (L.columns?.length) return L.columns;
  const disc = L.showDiscountCols ?? items.some((i) => i.discountAmt || i.discountPct);
  return (disc ? COLUMN_PRESETS[0] : COLUMN_PRESETS[2]).columns;
}

// Solar water heater terms (0160, 0163): no free-replacement or protection-box lines.
export const WATER_HEATER_TERMS: TermLine[] = [
  t("Additional features, accessories, or customizations requested beyond the standard scope shall be chargeable extra."),
  t("Warranty shall become void in case of:", { children: [t("Physical damage"), t("Tampering or unauthorized opening of the product seal"), t("Improper installation or misuse")] }),
  t("In case any unit or accessory is found tampered, service inspection and troubleshooting visit charges shall be borne by the customer on actual basis."),
  t(PAYMENT_PRESETS[0]),
  t("Kindly review the above quotation and provide your confirmation for further processing."),
  t("For any queries regarding this quotation, please feel free to contact."),
];

// Single inverter (0159, 0161, 0164): earthing line mentions the inverter only.
export const INVERTER_TERMS: TermLine[] = PRODUCT_TERMS.map((x) =>
  x.text === "Warranty Claim Requirements:"
    ? { ...x, children: [t("Proper AC/DC Protection Box with suitable MCB, Fuse, and SPD is mandatory"), t("Proper Earthing arrangements for inverter is mandatory")] }
    : x
);

export const DELIVERY_LINE = "Delivery time: 12 – 15 working days after payment reflects in account";
export const EX_FACTORY_LINE = "Transportation as per actual (ex-factory Bangalore)";
