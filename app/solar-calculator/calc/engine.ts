// Solar sizing engine — pure functions, no UI. Rule of thumb: 1 kW of panels ≈ 4–5 units (kWh) per day.

export type FieldValue = number | string;
export type Values = Record<string, FieldValue>;

export type Field = {
  key: string;
  label: string;
  unit?: string;
  advanced?: boolean;
  /** Hidden in Advanced mode (replaced by finer inputs). */
  basicOnly?: boolean;
  /** Show only when another field has one of these values. */
  when?: { key: string; is: string[] };
  default: FieldValue;
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string; label: string }[];
};

export type Stat = { label: string; value: string; accent?: boolean };
export type Result = { headline: Stat; stats: Stat[]; notes: string[]; summary: Record<string, FieldValue> };

export type Service = {
  id: string;
  label: string;
  short: string;
  fields: Field[];
  compute: (v: Values, advanced: boolean) => Result;
};

export const GEN_PER_KW_DAY = 4.5;
export const ROOF_SQFT_PER_KW = 100;
const CO2_KG_PER_KWH = 0.82; // Indian grid emission factor
const DIESEL_L_PER_HP_HOUR = 0.25;
const DIESEL_PRICE = 90;

export const TARIFF = { domestic: 6.85, commercial: 7.5, industrial: 6.9, agriculture: 5 };

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const round = (n: number, d = 1) => Math.round(n * 10 ** d) / 10 ** d;
const num = (v: Values, k: string) => Number(v[k]) || 0;

/** PM Surya Ghar: ₹30k/kW for the first 2 kW, ₹18k for the 3rd kW, capped at ₹78k. */
export function pmSuryaGhar(kw: number) {
  return Math.min(78000, Math.min(kw, 2) * 30000 + Math.max(0, Math.min(kw, 3) - 2) * 18000);
}

/** Generation per kW per day, adjusted for sun hours and shading in Advanced mode. */
function genPerKw(v: Values, advanced: boolean) {
  if (!advanced) return GEN_PER_KW_DAY;
  return num(v, "sunHours") * 0.85 * (1 - num(v, "shading") / 100) || GEN_PER_KW_DAY;
}

function unitsFrom(v: Values, tariff: number) {
  const by = String(v.by);
  if (by === "units") return num(v, "units");
  if (by === "area") return (num(v, "area") / ROOF_SQFT_PER_KW) * GEN_PER_KW_DAY * 30;
  return num(v, "bill") / tariff;
}

const BY_FIELDS = (billDefault: number, unitsDefault: number): Field[] => [
  {
    key: "by",
    label: "Calculate using",
    default: "bill",
    options: [
      { value: "bill", label: "Monthly bill" },
      { value: "units", label: "Monthly units" },
      { value: "area", label: "Roof area" },
    ],
  },
  { key: "bill", label: "Monthly electricity bill", unit: "₹", default: billDefault, min: 0, step: 100, when: { key: "by", is: ["bill"] } },
  { key: "units", label: "Monthly consumption", unit: "kWh", default: unitsDefault, min: 0, step: 10, when: { key: "by", is: ["units"] } },
  { key: "area", label: "Shadow-free roof area", unit: "sq ft", default: 400, min: 0, step: 50, when: { key: "by", is: ["area"] } },
];

const ADV_PV: Field[] = [
  { key: "sunHours", label: "Peak sun hours", unit: "h/day", default: 5.2, min: 3, max: 7, step: 0.1, advanced: true },
  { key: "shading", label: "Shading / losses", unit: "%", default: 5, min: 0, max: 40, step: 1, advanced: true },
  { key: "panelW", label: "Panel wattage", unit: "Wp", default: 580, min: 300, max: 720, step: 10, advanced: true },
];

function gridTied(v: Values, advanced: boolean, o: { tariff: number; costPerKw: number; subsidy: boolean; offset?: number }) {
  const tariff = advanced ? num(v, "tariff") || o.tariff : o.tariff;
  const monthlyUnits = unitsFrom(v, tariff) * (o.offset ?? 1);
  const g = genPerKw(v, advanced);
  let kw = Math.max(1, round(monthlyUnits / 30 / g));
  if (String(v.by) === "area") kw = Math.max(1, round(num(v, "area") / ROOF_SQFT_PER_KW));
  const panelW = advanced ? num(v, "panelW") || 580 : 580;
  const panels = Math.ceil((kw * 1000) / panelW);
  const genMonth = kw * g * 30;
  const saveMonth = Math.min(genMonth, unitsFrom(v, tariff) || genMonth) * tariff;
  const cost = kw * o.costPerKw;
  const subsidy = o.subsidy ? pmSuryaGhar(kw) : 0;
  const net = cost - subsidy;
  const payback = saveMonth ? net / (saveMonth * 12) : 0;
  const life = saveMonth * 12 * 25 * 0.9 - net; // ~0.5%/yr degradation averaged
  return {
    kw, panels, genMonth, saveMonth, cost, subsidy, net, payback, life, tariff,
    roof: kw * ROOF_SQFT_PER_KW,
    co2: (genMonth * 12 * CO2_KG_PER_KWH) / 1000,
  };
}

function gridResult(r: ReturnType<typeof gridTied>, notes: string[]): Result {
  return {
    headline: { label: "Recommended system", value: `${r.kw} kW` },
    stats: [
      { label: "Monthly savings", value: inr(r.saveMonth), accent: true },
      { label: "Units generated / month", value: `${Math.round(r.genMonth)} kWh` },
      { label: "Panels", value: `${r.panels}` },
      { label: "Roof area needed", value: `${Math.round(r.roof)} sq ft` },
      { label: "Estimated cost", value: inr(r.cost) },
      ...(r.subsidy ? [{ label: "PM Surya Ghar subsidy", value: `– ${inr(r.subsidy)}`, accent: true }] : []),
      { label: "Net cost", value: inr(r.net) },
      { label: "Payback", value: `${round(r.payback)} years` },
      { label: "25-year savings", value: inr(r.life) },
      { label: "CO₂ avoided / year", value: `${round(r.co2)} t` },
    ],
    notes,
    summary: {
      system_kw: r.kw, panels: r.panels, monthly_units: Math.round(r.genMonth), monthly_savings: Math.round(r.saveMonth),
      cost: Math.round(r.cost), subsidy: r.subsidy, net_cost: Math.round(r.net), payback_years: round(r.payback), tariff: r.tariff,
    },
  };
}

const APPLIANCES = [
  { key: "fans", label: "Ceiling fans", w: 75, h: 10, def: 3 },
  { key: "lights", label: "LED lights", w: 12, h: 6, def: 6 },
  { key: "tv", label: "TV", w: 100, h: 5, def: 1 },
  { key: "fridge", label: "Refrigerator", w: 150, h: 10, def: 1 },
  { key: "ac", label: "1.5-ton AC", w: 1500, h: 6, def: 0 },
  { key: "pumpMotor", label: "1 HP water motor", w: 750, h: 1, def: 1 },
];

export const SERVICES: Service[] = [
  {
    id: "residential",
    label: "Home rooftop",
    short: "On-grid rooftop for homes with PM Surya Ghar subsidy",
    fields: [
      ...BY_FIELDS(3000, 400),
      { key: "tariff", label: "Unit cost", unit: "₹/kWh", default: TARIFF.domestic, min: 1, max: 20, step: 0.1, advanced: true },
      ...ADV_PV,
    ],
    compute: (v, adv) =>
      gridResult(gridTied(v, adv, { tariff: TARIFF.domestic, costPerKw: 55000, subsidy: true }), [
        "Subsidy under PM Surya Ghar applies to residential on-grid systems up to 3 kW (max ₹78,000).",
      ]),
  },
  {
    id: "commercial",
    label: "Commercial",
    short: "Shops, offices, hotels, hospitals and schools",
    fields: [
      ...BY_FIELDS(25000, 3500),
      { key: "daytime", label: "Daytime usage", unit: "%", default: 75, min: 20, max: 100, step: 5, advanced: true },
      { key: "tariff", label: "Unit cost", unit: "₹/kWh", default: TARIFF.commercial, min: 1, max: 20, step: 0.1, advanced: true },
      ...ADV_PV,
    ],
    compute: (v, adv) =>
      gridResult(gridTied(v, adv, { tariff: TARIFF.commercial, costPerKw: 48000, subsidy: false, offset: adv ? num(v, "daytime") / 100 : 1 }), [
        "Businesses can claim accelerated depreciation on solar assets — ask your CA.",
      ]),
  },
  {
    id: "industrial",
    label: "Industrial",
    short: "Factories, mills and warehouses",
    fields: [
      ...BY_FIELDS(200000, 30000),
      {
        key: "roofType", label: "Mounting", default: "shed", advanced: true,
        options: [{ value: "shed", label: "Tin shed" }, { value: "rcc", label: "RCC roof" }, { value: "ground", label: "Ground mount" }],
      },
      { key: "tariff", label: "Unit cost", unit: "₹/kWh", default: TARIFF.industrial, min: 1, max: 20, step: 0.1, advanced: true },
      ...ADV_PV,
    ],
    compute: (v, adv) => {
      const costPerKw = !adv ? 42000 : v.roofType === "rcc" ? 46000 : v.roofType === "ground" ? 40000 : 42000;
      return gridResult(gridTied(v, adv, { tariff: TARIFF.industrial, costPerKw, subsidy: false }), [
        "Large plants can also use open-access / captive models — talk to our EPC team.",
      ]);
    },
  },
  {
    id: "hybrid",
    label: "Hybrid / Off-grid",
    short: "Battery backup for power cuts or no-grid sites",
    fields: [
      { key: "load", label: "Load to back up", unit: "W", default: 1200, min: 100, step: 50, basicOnly: true },
      { key: "backup", label: "Backup hours needed", unit: "h", default: 4, min: 1, max: 24, step: 1, basicOnly: true },
      ...APPLIANCES.map((a): Field => ({ key: a.key, label: `${a.label} (${a.w} W)`, unit: "qty", default: a.def, min: 0, max: 50, step: 1, advanced: true })),
      { key: "autonomy", label: "Cloudy-day autonomy", unit: "days", default: 1, min: 1, max: 3, step: 1, advanced: true },
      { key: "dod", label: "Battery depth of discharge", unit: "%", default: 90, min: 50, max: 95, step: 5, advanced: true },
      { key: "volt", label: "Battery voltage", unit: "V", default: 48, options: [{ value: "24", label: "24 V" }, { value: "48", label: "48 V" }], advanced: true },
    ],
    compute: (v, adv) => {
      let loadW = num(v, "load");
      let dailyWh = loadW * num(v, "backup");
      if (adv) {
        loadW = APPLIANCES.reduce((s, a) => s + num(v, a.key) * a.w, 0);
        dailyWh = APPLIANCES.reduce((s, a) => s + num(v, a.key) * a.w * a.h, 0);
      }
      const dod = adv ? num(v, "dod") / 100 : 0.9;
      const days = adv ? num(v, "autonomy") : 1;
      const volt = adv ? Number(v.volt) : 48;
      const backupWh = adv ? dailyWh : loadW * num(v, "backup");
      const batteryKwh = round((backupWh * days) / dod / 1000);
      const kw = Math.max(1, round(dailyWh / 1000 / GEN_PER_KW_DAY / 0.85));
      const kva = Math.max(1, Math.ceil((loadW * 1.25) / 1000));
      const cost = kw * 60000 + batteryKwh * 18000;
      return {
        headline: { label: "Recommended system", value: `${kw} kW + ${batteryKwh} kWh` },
        stats: [
          { label: "Inverter size", value: `${kva} kVA` },
          { label: "Battery capacity", value: `${batteryKwh} kWh`, accent: true },
          { label: "Battery (Ah)", value: `${Math.ceil((batteryKwh * 1000) / volt)} Ah @ ${volt} V` },
          { label: "Connected load", value: `${Math.round(loadW)} W` },
          { label: "Daily energy need", value: `${round(dailyWh / 1000)} kWh` },
          { label: "Estimated cost", value: inr(cost) },
        ],
        notes: ["LiFePO4 lithium batteries recommended for 6,000+ cycles. Hybrid systems on-grid also get net-metering."],
        summary: { system_kw: kw, battery_kwh: batteryKwh, inverter_kva: kva, load_w: Math.round(loadW), cost: Math.round(cost) },
      };
    },
  },
  {
    id: "pump",
    label: "Solar pump / VFD",
    short: "Irrigation and borewell pumps — PM-KUSUM eligible",
    fields: [
      { key: "hp", label: "Pump rating", unit: "HP", default: 5, min: 1, max: 100, step: 0.5 },
      { key: "hours", label: "Hours of running per day", unit: "h", default: 6, min: 1, max: 10, step: 1, advanced: true },
      { key: "head", label: "Total head", unit: "m", default: 50, min: 5, max: 300, step: 5, advanced: true },
      { key: "dieselHours", label: "Current diesel pump hours / day", unit: "h", default: 5, min: 0, max: 16, step: 1, advanced: true },
    ],
    compute: (v, adv) => {
      const hp = num(v, "hp");
      const kw = round(hp * 0.746 * 1.3);
      const hours = adv ? num(v, "hours") : 6;
      const head = adv ? num(v, "head") : 50;
      // Hydraulic: Q (m³/h) = P(kW)·η·367 / head, with ~45% wire-to-water efficiency.
      const litresDay = Math.round(((hp * 0.746 * 0.45 * 367) / head) * hours * 1000);
      const dieselDay = (adv ? num(v, "dieselHours") : 5) * hp * DIESEL_L_PER_HP_HOUR;
      const cost = kw * 60000;
      return {
        headline: { label: "Solar array needed", value: `${kw} kW` },
        stats: [
          { label: "Water output / day", value: `${litresDay.toLocaleString("en-IN")} L`, accent: true },
          { label: "Panels (580 Wp)", value: `${Math.ceil((kw * 1000) / 580)}` },
          { label: "Diesel saved / year", value: `${Math.round(dieselDay * 300).toLocaleString("en-IN")} L` },
          { label: "Fuel savings / year", value: inr(dieselDay * 300 * DIESEL_PRICE), accent: true },
          { label: "Estimated cost", value: inr(cost) },
          { label: "Controller", value: hp > 10 ? "Solar VFD (3-phase)" : "Solar pump controller" },
        ],
        notes: ["Farmers can get up to 60% central + state support under PM-KUSUM (Component B / C)."],
        summary: { pump_hp: hp, system_kw: kw, litres_per_day: litresDay, cost: Math.round(cost) },
      };
    },
  },
  {
    id: "water-heater",
    label: "Water heater",
    short: "ETC / FPC solar geysers for homes and hotels",
    fields: [
      { key: "people", label: "People using hot water", unit: "persons", default: 4, min: 1, max: 500, step: 1 },
      { key: "lpp", label: "Hot water per person", unit: "L/day", default: 40, min: 20, max: 100, step: 5, advanced: true },
      { key: "type", label: "Collector type", default: "etc", options: [{ value: "etc", label: "ETC (evacuated tube)" }, { value: "fpc", label: "FPC (flat plate)" }], advanced: true },
      { key: "tariff", label: "Unit cost", unit: "₹/kWh", default: TARIFF.domestic, min: 1, max: 20, step: 0.1, advanced: true },
    ],
    compute: (v, adv) => {
      const lpd = Math.ceil((num(v, "people") * (adv ? num(v, "lpp") : 40)) / 50) * 50;
      // Heating water by 35 °C ≈ 0.041 kWh per litre (incl. geyser losses); ~300 sunny days.
      const unitsYear = Math.round(lpd * 0.041 * 300);
      const tariff = adv ? num(v, "tariff") : TARIFF.domestic;
      const cost = lpd * (adv && v.type === "fpc" ? 180 : 130);
      return {
        headline: { label: "Recommended tank", value: `${lpd} LPD` },
        stats: [
          { label: "Electricity saved / year", value: `${unitsYear.toLocaleString("en-IN")} kWh` },
          { label: "Bill savings / year", value: inr(unitsYear * tariff), accent: true },
          { label: "Estimated cost", value: inr(cost) },
          { label: "Payback", value: `${round(cost / (unitsYear * tariff || 1))} years` },
        ],
        notes: ["ETC suits Jharkhand's cooler winters; FPC is better for hard water."],
        summary: { tank_lpd: lpd, units_saved_year: unitsYear, cost: Math.round(cost) },
      };
    },
  },
  {
    id: "street-light",
    label: "Street light",
    short: "All-in-one LED street lights for roads and campuses",
    fields: [
      { key: "poles", label: "Number of poles", unit: "poles", default: 10, min: 1, max: 1000, step: 1 },
      { key: "lampW", label: "LED lamp", unit: "W", default: 30, min: 9, max: 120, step: 3, advanced: true },
      { key: "hours", label: "Lighting hours / night", unit: "h", default: 12, min: 6, max: 14, step: 1, advanced: true },
    ],
    compute: (v, adv) => {
      const poles = num(v, "poles");
      const w = adv ? num(v, "lampW") : 30;
      const h = adv ? num(v, "hours") : 12;
      const whNight = w * h * 0.7; // dimming profile
      const panelW = Math.ceil((whNight / GEN_PER_KW_DAY / 0.75) / 10) * 10;
      const ah = Math.ceil((whNight * 1.5) / 12.8 / 0.9);
      const unit = 6000 + w * 350;
      return {
        headline: { label: "Per pole", value: `${panelW} Wp + ${ah} Ah` },
        stats: [
          { label: "LED lamp", value: `${w} W` },
          { label: "Battery (12.8 V LiFePO4)", value: `${ah} Ah` },
          { label: "Grid units avoided / year", value: `${Math.round((w * h * 365 * poles) / 1000).toLocaleString("en-IN")} kWh`, accent: true },
          { label: "Estimated cost", value: inr(unit * poles) },
        ],
        notes: ["Includes 1.5 nights of battery autonomy. Pole and foundation priced separately."],
        summary: { poles, lamp_w: w, panel_wp: panelW, battery_ah: ah, cost: Math.round(unit * poles) },
      };
    },
  },
  {
    id: "storage",
    label: "Battery storage",
    short: "Lithium storage for homes, business and industry",
    fields: [
      { key: "kwh", label: "Energy to store per day", unit: "kWh", default: 10, min: 1, max: 5000, step: 1 },
      { key: "dod", label: "Depth of discharge", unit: "%", default: 90, min: 50, max: 95, step: 5, advanced: true },
      { key: "volt", label: "System voltage", unit: "V", default: 48, options: [{ value: "48", label: "48 V" }, { value: "51.2", label: "51.2 V" }, { value: "400", label: "HV 400 V" }], advanced: true },
    ],
    compute: (v, adv) => {
      const need = num(v, "kwh");
      const dod = adv ? num(v, "dod") / 100 : 0.9;
      const volt = adv ? Number(v.volt) : 48;
      const cap = round(need / dod);
      const modules = Math.ceil(cap / 5.12);
      return {
        headline: { label: "Battery capacity", value: `${cap} kWh` },
        stats: [
          { label: "5.12 kWh modules", value: `${modules}` },
          { label: "Capacity (Ah)", value: `${Math.ceil((cap * 1000) / volt)} Ah @ ${volt} V` },
          { label: "Solar to recharge", value: `${Math.max(1, round(need / GEN_PER_KW_DAY / 0.85))} kW`, accent: true },
          { label: "Estimated cost", value: inr(modules * 5.12 * 18000) },
        ],
        notes: ["LiFePO4 chemistry, 6,000+ cycles, 10-year typical warranty."],
        summary: { battery_kwh: cap, modules, cost: Math.round(modules * 5.12 * 18000) },
      };
    },
  },
];

export const defaultsFor = (s: Service): Values => Object.fromEntries(s.fields.map((f) => [f.key, f.default]));
