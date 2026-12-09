// Client copy of backend/src/utils/taxCalc.js for the live preview in the editor; keep both in sync.
import type { DocItem, TaxRow } from "./sales";

const r2 = (n: number) => Math.round(n * 100) / 100;
const GOODS_SHARE = 0.7;

const lineTaxable = (i: DocItem) => {
  const unit = Math.max(0, (Number(i.rate) || 0) - (Number(i.discountAmt) || 0));
  // qtyDisplayOnly: bundle rows print their own qty but are priced as one unit (rate 0 on the extra rows).
  const qty = i.qtyDisplayOnly ? 1 : Number(i.qty) || 0;
  return unit * qty * (1 - (Number(i.discountPct) || 0) / 100);
};

export function calcDoc({
  items,
  discountPct = 0,
  interState = false,
  serviceGstRate = 0.18,
  afterTaxDiscount = 0,
}: {
  items: DocItem[];
  discountPct?: number;
  interState?: boolean;
  serviceGstRate?: number;
  afterTaxDiscount?: number;
}) {
  const groups = [...new Set(items.map((i) => i.optionGroup || "").filter(Boolean))].sort();
  const counted = (i: DocItem) => !i.optionGroup || i.optionGroup === groups[0];
  const summary = new Map<string, { hsn: string; rate: number; taxable: number }>();
  const add = (hsn: string | undefined, rate: number, taxable: number, count: boolean) => {
    if (count) {
      const key = `${hsn ?? ""}|${rate}`;
      const row = summary.get(key) ?? { hsn: hsn ?? "", rate, taxable: 0 };
      row.taxable += taxable;
      summary.set(key, row);
    }
    return taxable * rate;
  };
  let subtotal = 0;
  let taxableTotal = 0;
  const lines = items.map((i) => {
    const count = counted(i);
    const gross = (i.qtyDisplayOnly ? 1 : Number(i.qty) || 0) * (Number(i.rate) || 0);
    const taxable = lineTaxable(i) * (1 - discountPct / 100);
    const tax = i.composite
      ? add(i.hsn, i.gstRate, taxable * GOODS_SHARE, count) + add("9954", serviceGstRate, taxable * (1 - GOODS_SHARE), count)
      : add(i.hsn, i.gstRate, taxable, count);
    if (count) {
      subtotal += gross;
      taxableTotal += taxable;
    }
    return { ...i, taxable: r2(taxable), taxAmount: r2(tax), amount: r2(taxable + tax) };
  });
  const taxSummary: TaxRow[] = [...summary.values()].map((s) => {
    const tax = s.taxable * s.rate;
    return { hsn: s.hsn, rate: s.rate, taxable: r2(s.taxable), cgst: interState ? 0 : r2(tax / 2), sgst: interState ? 0 : r2(tax / 2), igst: interState ? r2(tax) : 0 };
  });
  const cgst = r2(taxSummary.reduce((a, s) => a + s.cgst, 0));
  const sgst = r2(taxSummary.reduce((a, s) => a + s.sgst, 0));
  const igst = r2(taxSummary.reduce((a, s) => a + s.igst, 0));
  const exact = taxableTotal + cgst + sgst + igst;
  const rounded = Math.round(exact);
  const total = r2(rounded - (Number(afterTaxDiscount) || 0));
  const common = lines.filter((l) => !l.optionGroup).reduce((a, l) => a + l.amount, 0);
  const optionTotals = groups.map((g) => ({
    group: g,
    total: Math.round(common + lines.filter((l) => l.optionGroup === g).reduce((a, l) => a + l.amount, 0) - (Number(afterTaxDiscount) || 0)),
  }));
  return { items: lines, subtotal: r2(subtotal), taxableTotal: r2(taxableTotal), cgst, sgst, igst, taxTotal: r2(cgst + sgst + igst), roundOff: r2(rounded - exact), total, taxSummary, optionTotals };
}
