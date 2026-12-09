import { DEFAULT_PRODUCTS, STORAGE_KEY, computeClientPrice, effectivePrices, migrateRows, type ProductPricing } from "./data";
import type { PricingSnapshot } from "../../lib/agent/tools";

/** Same merge as the pricing page: saved edits win, new defaults (labels, source, ourDiscount) fill in. */
export function loadPricing(): ProductPricing[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PRODUCTS;
    const stored: ProductPricing[] = JSON.parse(raw);
    return DEFAULT_PRODUCTS.map((def) => {
      const found = stored.find((p) => p.type === def.type);
      const saved = found && migrateRows(found, def);
      if (!saved) return def;
      const source = saved.source?.supplierName ? saved.source : def.source;
      return saved.settingsVersion === 2 ? { ...saved, ourDiscount: saved.ourDiscount ?? def.ourDiscount, clientFromDistGst: saved.clientFromDistGst ?? def.clientFromDistGst, source } : { ...saved, label: def.label, ourDiscount: def.ourDiscount, source };
    });
  } catch {
    return DEFAULT_PRODUCTS;
  }
}


/** Compact copy of the live price lists that the AI Copilot reads (cost = what we pay, client = what we sell at). */
export function pricingSnapshot(products: ProductPricing[] = loadPricing()): PricingSnapshot {
  return {
    lines: products.map((p) => ({
      type: p.type,
      label: p.label,
      gst: p.gstRate ?? 0.05,
      rows: p.rows.map((r) => {
        const e = effectivePrices(r, p);
        const client = e.client !== undefined ? (p.clientExGst ? e.client : Math.round(e.client / (1 + (p.gstRate ?? 0.05)))) : p.type === "volta-battery" ? r.dealerPrice || undefined : p.showClientPricing ? computeClientPrice(r.distributorPrice) : undefined;
        return { model: r.modelNo, rating: r.inverterRating, spec: r.dcInput, kind: r.extraColumn, cost: e.our ?? (r.distributorPrice || undefined), client, dist: r.distributorPrice };
      }),
    })),
  };
}
