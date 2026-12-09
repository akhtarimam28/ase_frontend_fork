// NIC e-Invoice (IRP schema 1.1) and e-Way Bill bulk-upload JSON built from a saved SalesDoc.
// Nothing is sent anywhere: the admin downloads the file and uploads it on the government portal.
import type { CompanySettings, DocItem, SalesDoc } from "./sales";

const r2 = (n: number) => Math.round((Number(n) || 0) * 100) / 100;
const pin = (addr?: string) => Number(addr?.match(/\b(\d{6})\b/)?.[1] ?? 0);
const ddmmyyyy = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
};
const firstLine = (s?: string) => (s ?? "").split(/\n|,/)[0].trim().slice(0, 100) || "NA";
const UQC: Record<string, string> = { nos: "NOS", no: "NOS", "no.": "NOS", set: "SET", sets: "SET", mtr: "MTR", m: "MTR", kg: "KGS", job: "OTH", unit: "UNT", units: "UNT" };
const uqc = (u?: string) => UQC[(u ?? "nos").toLowerCase().replace(/[^a-z.]/g, "")] ?? "OTH";
const name = (i: DocItem) => (i.title || i.description.split("\n")[0]).slice(0, 300);
const COMPOSITE_GOODS = 0.7;

type Line = { desc: string; hsn: string; service: boolean; qty: number; unit: string; unitPrice: number; taxable: number; rate: number };

// One output line per item; composite (70:30) items become a goods line and a service line (SAC 995461).
function lines(d: SalesDoc, serviceRate = 0.18): Line[] {
  return d.items.flatMap((i): Line[] => {
    const taxable = Number(i.taxable) || 0;
    const qty = Number(i.qty) || 1;
    if (i.composite) {
      const g = taxable * COMPOSITE_GOODS;
      return [
        { desc: `${name(i)} (supply)`, hsn: i.hsn || "8541", service: false, qty, unit: uqc(i.unit), unitPrice: g / qty, taxable: g, rate: i.gstRate },
        { desc: `${name(i)} (installation services)`, hsn: "995461", service: true, qty: 1, unit: "OTH", unitPrice: taxable - g, taxable: taxable - g, rate: serviceRate },
      ];
    }
    const svc = /^99/.test(i.hsn ?? "");
    return [{ desc: name(i), hsn: i.hsn || "", service: svc, qty, unit: svc ? "OTH" : uqc(i.unit), unitPrice: taxable / qty, taxable, rate: i.gstRate }];
  });
}

export function einvoiceProblems(d: SalesDoc, s: CompanySettings): string[] {
  const p: string[] = [];
  if (d.type !== "invoice" && d.type !== "credit_note") p.push("Only invoices and credit notes can be e-invoiced.");
  if (!s.gstin) p.push("Company GSTIN missing (Settings).");
  if (!d.customer?.gstin) p.push("Customer GSTIN missing — e-invoice is only for B2B supplies.");
  if (!pin(s.address)) p.push("Company address has no 6-digit PIN code (Settings).");
  if (!pin(d.customer?.billingAddress)) p.push("Customer address has no 6-digit PIN code.");
  d.items.forEach((i, n) => { if (!i.hsn && !i.composite) p.push(`Line ${n + 1} (${name(i)}) has no HSN/SAC.`); });
  return p;
}

export function toEInvoice(d: SalesDoc, s: CompanySettings, serviceRate = 0.18) {
  const inter = d.interState;
  const items = lines(d, serviceRate).map((l, n) => {
    const tax = l.taxable * l.rate;
    return {
      SlNo: String(n + 1),
      PrdDesc: l.desc,
      IsServc: l.service ? "Y" : "N",
      HsnCd: l.hsn,
      Qty: r2(l.qty),
      Unit: l.unit,
      UnitPrice: r2(l.unitPrice),
      TotAmt: r2(l.taxable),
      Discount: 0,
      AssAmt: r2(l.taxable),
      GstRt: r2(l.rate * 100),
      IgstAmt: inter ? r2(tax) : 0,
      CgstAmt: inter ? 0 : r2(tax / 2),
      SgstAmt: inter ? 0 : r2(tax / 2),
      TotItemVal: r2(l.taxable + tax),
    };
  });
  const sum = (k: keyof (typeof items)[number]) => r2(items.reduce((a, i) => a + Number(i[k]), 0));
  const stcd = (gstin?: string, code?: string) => (gstin ?? "").slice(0, 2) || code || "";
  return {
    Version: "1.1",
    TranDtls: { TaxSch: "GST", SupTyp: "B2B", RegRev: "N", IgstOnIntra: "N" },
    DocDtls: { Typ: d.type === "credit_note" ? "CRN" : "INV", No: d.docNo.slice(0, 16), Dt: ddmmyyyy(d.date) },
    SellerDtls: { Gstin: s.gstin ?? "", LglNm: s.companyName, Addr1: firstLine(s.address), Loc: firstLine(s.state), Pin: pin(s.address), Stcd: stcd(s.gstin, s.stateCode), Ph: (s.phone ?? "").replace(/\D/g, "").slice(-10) || undefined, Em: s.email || undefined },
    BuyerDtls: {
      Gstin: d.customer?.gstin ?? "",
      LglNm: d.customer?.company || d.customer?.name || "",
      Pos: d.customer?.stateCode || stcd(d.customer?.gstin),
      Addr1: firstLine(d.customer?.billingAddress),
      Loc: firstLine(d.customer?.state),
      Pin: pin(d.customer?.billingAddress),
      Stcd: stcd(d.customer?.gstin, d.customer?.stateCode),
      Ph: (d.customer?.phone ?? "").replace(/\D/g, "").slice(-10) || undefined,
      Em: d.customer?.email || undefined,
    },
    ItemList: items,
    ValDtls: { AssVal: sum("AssAmt"), CgstVal: sum("CgstAmt"), SgstVal: sum("SgstAmt"), IgstVal: sum("IgstAmt"), RndOffAmt: r2(d.roundOff), TotInvVal: r2(d.total) },
  };
}

export function ewayProblems(d: SalesDoc, s: CompanySettings): string[] {
  const p: string[] = [];
  if (!s.gstin) p.push("Company GSTIN missing (Settings).");
  if (!pin(s.address)) p.push("Company address has no 6-digit PIN code (Settings).");
  if (!pin(d.customer?.shippingAddress || d.customer?.billingAddress)) p.push("Delivery address has no 6-digit PIN code.");
  d.items.forEach((i, n) => { if (!i.hsn && !i.composite) p.push(`Line ${n + 1} (${name(i)}) has no HSN.`); });
  return p;
}

// e-Way Bill bulk upload ("billLists"); goods lines only. transDistance 0 → the portal computes it from the PINs.
export function toEwayBill(d: SalesDoc, s: CompanySettings, serviceRate = 0.18) {
  const inter = d.interState;
  const goods = lines(d, serviceRate).filter((l) => !l.service);
  const itemList = goods.map((l, n) => ({
    itemNo: n + 1,
    productName: l.desc.slice(0, 100),
    productDesc: l.desc.slice(0, 100),
    hsnCode: Number(l.hsn) || 0,
    quantity: r2(l.qty),
    qtyUnit: l.unit,
    taxableAmount: r2(l.taxable),
    sgstRate: inter ? 0 : r2((l.rate * 100) / 2),
    cgstRate: inter ? 0 : r2((l.rate * 100) / 2),
    igstRate: inter ? r2(l.rate * 100) : 0,
    cessRate: 0,
  }));
  const taxable = r2(goods.reduce((a, l) => a + l.taxable, 0));
  const tax = goods.reduce((a, l) => a + l.taxable * l.rate, 0);
  const t = d.transport ?? {};
  const shipTo = d.customer?.shippingAddress || d.customer?.billingAddress;
  const st = (gstin?: string, code?: string) => Number((gstin ?? "").slice(0, 2) || code || 0);
  return {
    version: "1.0.0621",
    billLists: [{
      userGstin: s.gstin ?? "",
      supplyType: "O",
      subSupplyType: 1,
      docType: d.type === "delivery_challan" ? "CHL" : "INV",
      docNo: d.docNo.slice(0, 16),
      docDate: ddmmyyyy(d.date),
      transType: 1,
      fromGstin: s.gstin ?? "",
      fromTrdName: s.companyName,
      fromAddr1: firstLine(s.address),
      fromPlace: firstLine(s.state),
      fromPincode: pin(s.address),
      fromStateCode: st(s.gstin, s.stateCode),
      actualFromStateCode: st(s.gstin, s.stateCode),
      toGstin: d.customer?.gstin || "URP",
      toTrdName: d.customer?.company || d.customer?.name || "",
      toAddr1: firstLine(shipTo),
      toPlace: firstLine(d.customer?.state),
      toPincode: pin(shipTo),
      toStateCode: st(d.customer?.gstin, d.customer?.stateCode) || 99,
      actualToStateCode: st(d.customer?.gstin, d.customer?.stateCode) || 99,
      totalValue: taxable,
      cgstValue: inter ? 0 : r2(tax / 2),
      sgstValue: inter ? 0 : r2(tax / 2),
      igstValue: inter ? r2(tax) : 0,
      cessValue: 0,
      totInvValue: r2(taxable + tax),
      transMode: 1,
      transDistance: 0,
      transporterName: t.transporter || "",
      vehicleNo: (t.vehicleNo || "").replace(/\s|-/g, "").toUpperCase(),
      vehicleType: "R",
      itemList,
    }],
  };
}

export function downloadJson(filename: string, data: unknown) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
