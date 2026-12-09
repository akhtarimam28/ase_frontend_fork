// Shared, indicative savings maths for the calculator and the hero widget.
export const UNIT_RATE = 10; // ₹ per unit
export const UNITS_PER_KW_PER_MONTH = 120;
export const SAVINGS_FACTOR = 0.9;

export function estimate(bill: number) {
  const monthlyUnits = bill / UNIT_RATE;
  const systemSize = Math.max(1, Math.round((monthlyUnits / UNITS_PER_KW_PER_MONTH) * 10) / 10);
  const monthlySavings = Math.round(bill * SAVINGS_FACTOR);
  return { systemSize, monthlySavings, lifetimeSavings: monthlySavings * 12 * 25, subsidy: suryaGharSubsidy(systemSize) };
}

// PM Surya Ghar (residential): ₹30,000/kW for the first 2 kW, ₹18,000 for the 3rd kW, max ₹78,000.
export function suryaGharSubsidy(kw: number) {
  return Math.round(Math.min(kw, 2) * 30000 + Math.max(0, Math.min(kw, 3) - 2) * 18000);
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
