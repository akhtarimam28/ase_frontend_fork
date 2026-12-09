// Pure maths behind the premium ("Vrindavan") quotation: generation, savings, ROI/IRR, backup and environment.
// Defaults reproduce the 15 kWp reference quote ASE/26-27/212: 24,645 units, ₹1,72,515, payback 5.6 yrs, 481.7 t CO₂, 918 trees.

export const PREMIUM_DEFAULTS = { yieldPerKwp: 1643, tariff: 7, escalation: 0.03, degradation: 0.004, years: 25 };
export const CO2_PER_UNIT = 0.82; // kg CO₂ per grid kWh
export const CO2_PER_TREE_YEAR = 21; // kg CO₂ absorbed per tree per year
export const WATER_PER_UNIT = 1.6; // litres per kWh of thermal power
export const BATTERY_DOD = 0.9;
export const INVERTER_EFF = 0.95;

export type YearRow = { year: number; units: number; tariff: number; savings: number; cumulative: number };

export function generation({ kwp, yieldPerKwp = PREMIUM_DEFAULTS.yieldPerKwp, tariff = PREMIUM_DEFAULTS.tariff, escalation = PREMIUM_DEFAULTS.escalation, degradation = PREMIUM_DEFAULTS.degradation, years = PREMIUM_DEFAULTS.years }: {
  kwp: number; yieldPerKwp?: number; tariff?: number; escalation?: number; degradation?: number; years?: number;
}) {
  const annual = kwp * yieldPerKwp;
  const rows: YearRow[] = [];
  let cumulative = 0;
  for (let y = 1; y <= years; y++) {
    const units = annual * (1 - degradation) ** (y - 1);
    const t = tariff * (1 + escalation) ** (y - 1);
    const savings = units * t;
    cumulative += savings;
    rows.push({ year: y, units, tariff: t, savings, cumulative });
  }
  const lifetimeUnits = rows.reduce((a, r) => a + r.units, 0);
  return { annual, monthly: annual / 12, daily: annual / 365, year1Savings: annual * tariff, rows, lifetimeUnits, lifetimeSavings: cumulative };
}

// Years until cumulative savings cover the investment, interpolated inside the crossing year.
export function payback(rows: YearRow[], investment: number) {
  let prev = 0;
  for (const r of rows) {
    if (r.cumulative >= investment) return r.year - 1 + (investment - prev) / (r.cumulative - prev);
    prev = r.cumulative;
  }
  return null;
}

// IRR of −investment followed by the yearly savings, by bisection.
export function irr(investment: number, flows: number[]) {
  const npv = (rate: number) => flows.reduce((a, f, i) => a + f / (1 + rate) ** (i + 1), -investment);
  let lo = -0.99, hi = 1;
  if (npv(hi) > 0 || npv(lo) < 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (npv(mid) > 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

export function roi(investment: number, rows: YearRow[]) {
  const total = rows.at(-1)?.cumulative ?? 0;
  return {
    payback: investment > 0 ? payback(rows, investment) : null,
    lifetimeSavings: total,
    netGain: total - investment,
    roiPct: investment > 0 ? ((total - investment) / investment) * 100 : 0,
    irr: investment > 0 ? irr(investment, rows.map((r) => r.savings)) : null,
  };
}

export const usableKwh = (batteryKwh: number) => batteryKwh * BATTERY_DOD * INVERTER_EFF;
// "≈ 13 hrs" / "≈ 53 min"
export function backupLabel(usableWh: number, loadW: number) {
  if (!loadW) return "—";
  const h = usableWh / loadW;
  if (h < 1) return `≈ ${Math.round(h * 60)} min`;
  return `≈ ${h >= 10 ? Math.round(h) : Math.round(h * 10) / 10} hrs`;
}

export function environment(lifetimeUnits: number, years = PREMIUM_DEFAULTS.years) {
  const co2Kg = lifetimeUnits * CO2_PER_UNIT;
  return { co2Kg, co2T: co2Kg / 1000, trees: Math.round(co2Kg / (CO2_PER_TREE_YEAR * years)), waterKl: (lifetimeUnits * WATER_PER_UNIT) / 1000 };
}

// Rough solar-pump estimate: hydraulic energy per day from kWp, head and system efficiency.
export function pumpOutput({ kwp, head, lpd, yieldPerKwp = PREMIUM_DEFAULTS.yieldPerKwp }: { kwp: number; head?: number; lpd?: number; yieldPerKwp?: number }) {
  if (lpd) return lpd;
  if (!head) return null;
  const kwhDay = (kwp * yieldPerKwp) / 365;
  const eff = 0.45; // pump + VFD + wiring
  // E (kWh) = ρ g h V / 3.6e6 → V (litres) = E × 3.6e6 × eff / (9.81 × h)
  return Math.round((kwhDay * 3.6e6 * eff) / (9.81 * head));
}

export const lakh = (n: number) => `₹ ${(n / 1e5).toFixed(1)} L`;
export const inr0 = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));
