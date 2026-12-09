/**
 * Pure solar engineering & sales calculators. Used by the admin tool UIs and by the Copilot agent.
 * Every function is deterministic; assumptions are returned with the result so they can be shown.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
const r2 = (n: number) => Math.round(n * 100) / 100;
const up = (n: number, list: number[]) => list.find((x) => x >= n) ?? list[list.length - 1];

/* ---------------- Reference equipment (from the company's standard SLD) ---------------- */
export const VIKRAM_600 = { name: "Vikram Solar 600 Wp", wp: 600, voc: 52.8, vmp: 44.4, isc: 14.44, imp: 13.54, tempCoeffVoc: -0.27, lengthM: 2.278, widthM: 1.134, efficiency: 23.23 };
export const DEYE_HYBRID_1P = { maxDcV: 500, mpptMin: 125, mpptMax: 425, mppts: 2, maxIscPerMppt: 18, startV: 150 };

/* ---------------- String sizing ---------------- */
export function stringSizing(a: {
  modules: number;
  panel?: Partial<typeof VIKRAM_600>;
  inverter?: Partial<typeof DEYE_HYBRID_1P>;
  tminC?: number;
  tmaxC?: number;
}) {
  const p = { ...VIKRAM_600, ...a.panel };
  const inv = { ...DEYE_HYBRID_1P, ...a.inverter };
  const tmin = a.tminC ?? 5;
  const tmax = a.tmaxC ?? 70; // cell temperature on a hot Jharkhand roof
  const k = p.tempCoeffVoc / 100;
  const vocCold = p.voc * (1 + k * (tmin - 25));
  const vmpHot = p.vmp * (1 + k * (tmax - 25));
  const maxSeries = Math.floor(inv.maxDcV / vocCold);
  const minSeries = Math.ceil(inv.mpptMin / vmpHot);
  const options: { perString: number; strings: number; vocCold: number; vmpHot: number; ok: boolean; note: string }[] = [];
  for (let strings = 1; strings <= Math.max(1, inv.mppts * 2); strings++) {
    if (a.modules % strings) continue;
    const per = a.modules / strings;
    const vc = per * vocCold, vh = per * vmpHot;
    const parallelPerMppt = Math.ceil(strings / inv.mppts);
    const iscMppt = parallelPerMppt * p.isc * 1.25;
    const ok = per <= maxSeries && per >= minSeries && vh <= inv.mpptMax * 1.05 && iscMppt <= inv.maxIscPerMppt * 1.25 && strings <= inv.mppts * 2;
    const issues = [per > maxSeries && `Voc cold ${r1(vc)} V > ${inv.maxDcV} V`, per < minSeries && `Vmp hot ${r1(vh)} V below MPPT min ${inv.mpptMin} V`, iscMppt > inv.maxIscPerMppt * 1.25 && `Current per MPPT ${r1(iscMppt)} A too high`].filter(Boolean);
    options.push({ perString: per, strings, vocCold: r1(vc), vmpHot: r1(vh), ok, note: ok ? `${strings} string(s) × ${per} modules — 1 string per MPPT` : issues.join("; ") });
  }
  const best = options.filter((o) => o.ok).sort((x, y) => (x.strings <= inv.mppts ? 0 : 1) - (y.strings <= inv.mppts ? 0 : 1) || y.perString - x.perString)[0];
  return {
    modules: a.modules, dcKw: r2((a.modules * p.wp) / 1000), voc_cold_per_module: r2(vocCold), vmp_hot_per_module: r2(vmpHot),
    max_modules_in_series: maxSeries, min_modules_in_series: minSeries, recommended: best ?? null, options,
    assumptions: `Tmin ${tmin}°C, Tcell max ${tmax}°C, Voc coeff ${p.tempCoeffVoc}%/°C, inverter max ${inv.maxDcV} V, MPPT ${inv.mpptMin}–${inv.mpptMax} V`,
  };
}

/* ---------------- Cable sizing (copper) ---------------- */
const SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95];
// Approximate current capacity (A) for copper PVC/XLPE single-core in conduit/air.
const AMPACITY: Record<number, number> = { 1.5: 16, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76, 25: 101, 35: 125, 50: 151, 70: 192, 95: 232 };
export function cableSizing(a: { current: number; lengthM: number; system: "dc" | "ac1" | "ac3"; voltage?: number; maxDropPct?: number }) {
  const rho = 0.0225; // Ω·mm²/m copper at ~70°C
  const v = a.voltage ?? (a.system === "dc" ? 400 : a.system === "ac1" ? 230 : 415);
  const maxDrop = a.maxDropPct ?? (a.system === "dc" ? 2 : 3);
  const factor = a.system === "ac3" ? Math.sqrt(3) : 2;
  const designI = a.current * 1.25;
  const rows = SIZES.map((s) => {
    const drop = (factor * a.lengthM * a.current * rho) / s;
    return { size_sqmm: s, drop_v: r2(drop), drop_pct: r2((drop / v) * 100), ampacity_a: AMPACITY[s] };
  });
  const derate = 0.8; // grouping / conduit / roof temperature
  const pick = rows.find((x) => x.drop_pct <= maxDrop && x.ampacity_a * derate >= designI) ?? rows[rows.length - 1];
  const min = a.system === "dc" ? 4 : 2.5; // practical minimum for solar DC / AC runs
  const size = Math.max(pick.size_sqmm, min);
  const chosen = rows.find((x) => x.size_sqmm === size)!;
  return {
    recommended_sqmm: size, voltage_drop_pct: chosen.drop_pct, design_current_a: r1(designI), max_drop_pct: maxDrop,
    cable: a.system === "dc" ? `${size} sq.mm Cu Flex Solar DC Cable (1 core)` : `${size} sq.mm Cu Flex AC Cable`,
    table: rows.slice(0, 7), assumptions: `Cu ρ=0.0225 Ω·mm²/m, one-way length ${a.lengthM} m, ${v} V, 1.25× current margin, 0.8 ampacity derating`,
  };
}

/* ---------------- Protection sizing ---------------- */
export function protectionSizing(a: { kw: number; phase?: 1 | 3; stringIsc?: number; strings?: number; acCurrent?: number; maxDcV?: number }) {
  const phase = a.phase ?? (a.kw > 10 ? 3 : 1);
  const isc = a.stringIsc ?? VIKRAM_600.isc;
  const iac = a.acCurrent ?? (phase === 1 ? (a.kw * 1000) / 230 : (a.kw * 1000) / (Math.sqrt(3) * 415));
  const fuse = up(isc * 1.56, [15, 20, 25, 32]);
  const mcb = up(iac * 1.25, [16, 20, 25, 32, 40, 50, 63, 80, 100, 125]);
  const dcV = a.maxDcV ?? (a.kw <= 10 ? 600 : 1000);
  return {
    dc_fuse: `${fuse} A gPV, 1000 V DC`, dc_spd: `Type 2, ${dcV} V DC`, ac_mcb: `${mcb} A, ${phase === 1 ? "2" : "4"} Pole, C-curve`,
    ac_spd: `Type 2, Uc ${phase === 1 ? "320" : "385"} V AC`, rccb: `${mcb} A, 300 mA (Type A)`,
    earthing: ["Structure / DCDB: 16 sq.mm CCA / Cu", "Inverter / ACDB: 16 sq.mm CCA / Cu", "Lightning arrester: 10 sq.mm Cu (separate pit)"],
    earth_pits: 3, lightning_arrester: a.kw <= 10 ? "1 × ESE/5-spike, 1000 mm" : "1–2 × ESE LA (as per roof area)",
    ac_current_a: r1(iac), assumptions: "Fuse = 1.56 × Isc; MCB = 1.25 × inverter AC current; values rounded up to standard ratings",
  };
}

/* ---------------- Site: roof, tilt, load ---------------- */
export function roofToKw(a: { areaSqft?: number; areaSqm?: number; utilisation?: number; panelWp?: number }) {
  const sqm = a.areaSqm ?? (a.areaSqft ? a.areaSqft * 0.0929 : 0);
  if (!sqm) return { error: "Give areaSqft or areaSqm" };
  const util = a.utilisation ?? 0.7; // walkways, setbacks, row spacing
  const panelArea = VIKRAM_600.lengthM * VIKRAM_600.widthM;
  const modules = Math.floor((sqm * util) / panelArea);
  const wp = a.panelWp ?? VIKRAM_600.wp;
  return { usable_area_sqm: r1(sqm * util), modules, max_kw: r2((modules * wp) / 1000), rule_of_thumb: "~80–100 sq.ft shadow-free area per kW", assumptions: `${Math.round(util * 100)}% usable, ${VIKRAM_600.lengthM}×${VIKRAM_600.widthM} m modules` };
}

export function tiltOrientation(a: { tiltDeg?: number; azimuthDeg?: number; shadePct?: number; latitude?: number }) {
  const lat = a.latitude ?? 23.35; // Ranchi
  const best = Math.round(lat * 0.87 + 3);
  const tilt = a.tiltDeg ?? best;
  const az = a.azimuthDeg ?? 180;
  const azLoss = Math.min(35, Math.abs(az - 180) * 0.12);
  const tiltLoss = Math.min(25, Math.abs(tilt - best) * 0.35);
  const shade = Math.min(100, a.shadePct ?? 0);
  const total = 100 - (100 - azLoss) * (1 - tiltLoss / 100) * (1 - shade / 100);
  return { optimal_tilt_deg: best, optimal_azimuth: "180° (true south)", your_tilt: tilt, your_azimuth: az, estimated_loss_pct: r1(total), verdict: total < 5 ? "Excellent" : total < 12 ? "Good" : total < 20 ? "Acceptable — consider re-orienting" : "Poor — redesign layout or remove shade" };
}

export function loadCalc(a: { appliances: { name: string; watt: number; qty?: number; hours?: number }[]; backupHours?: number; batteryV?: number; dod?: number }) {
  const rows = a.appliances.map((x) => ({ ...x, qty: x.qty ?? 1, hours: x.hours ?? 1, kwh: r2(((x.watt * (x.qty ?? 1) * (x.hours ?? 1)) / 1000)) }));
  const dailyKwh = r2(rows.reduce((s, x) => s + x.kwh, 0));
  const peakKw = r2(rows.reduce((s, x) => s + x.watt * x.qty, 0) / 1000);
  const backup = a.backupHours ?? 4;
  const avgKw = peakKw * 0.6;
  const batteryKwh = r2((avgKw * backup) / (a.dod ?? 0.9) / 0.95);
  const inverterKw = up(peakKw * 1.25, [3, 3.6, 5, 6, 8, 10, 12, 15, 20, 25, 30]);
  return { appliances: rows, daily_kwh: dailyKwh, peak_kw: peakKw, inverter_kw: inverterKw, battery_kwh_for_backup: batteryKwh, solar_kw_for_daily: r1(dailyKwh / 4.2), backup_hours: backup, assumptions: "60% diversity on backup load, DoD 90%, efficiency 95%, 4.2 units/kW/day" };
}

/* ---------------- Money: GST, proposal, EMI ---------------- */
export function gstCalc(a: { amount: number; rate: number; inclusive?: boolean; interState?: boolean }) {
  const base = a.inclusive ? a.amount / (1 + a.rate) : a.amount;
  const gst = base * a.rate;
  return {
    taxable: Math.round(base), gst: Math.round(gst), total: Math.round(base + gst), rate_pct: Math.round(a.rate * 100),
    split: a.interState ? { igst: Math.round(gst) } : { cgst: Math.round(gst / 2), sgst: Math.round(gst / 2) },
  };
}

export function emi(principal: number, ratePct: number, months: number) {
  const r = ratePct / 1200;
  return r ? Math.round((principal * r * (1 + r) ** months) / ((1 + r) ** months - 1)) : Math.round(principal / months);
}

export function proposalNumbers(a: { kw: number; systemCost: number; tariff?: number; subsidy?: number; genPerKwDay?: number; loanPct?: number; ratePct?: number; tenureYears?: number }) {
  const tariff = a.tariff ?? 7;
  const gen1 = a.kw * (a.genPerKwDay ?? 4.2) * 365;
  const net = a.systemCost - (a.subsidy ?? 0);
  let cum = 0, payback: number | null = null, total25 = 0;
  for (let y = 1; y <= 25; y++) {
    const s = gen1 * (1 - 0.005) ** (y - 1) * tariff * 1.03 ** (y - 1);
    total25 += s;
    cum += s;
    if (payback === null && cum >= net) payback = y - 1 + (net - (cum - s)) / s;
  }
  const loan = a.loanPct ? (net * a.loanPct) / 100 : 0;
  return {
    year1_units: Math.round(gen1), year1_savings: Math.round(gen1 * tariff), net_cost_after_subsidy: Math.round(net),
    payback_years: payback ? r1(payback) : null, savings_25y: Math.round(total25), roi_25y_pct: Math.round(((total25 - net) / net) * 100),
    co2_tonnes_25y: r1((gen1 * 25 * 0.82) / 1000), trees_equivalent: Math.round((gen1 * 25 * 0.82) / 21 / 25),
    ...(loan ? { loan_amount: Math.round(loan), emi: emi(loan, a.ratePct ?? 9.5, (a.tenureYears ?? 5) * 12), tenure_months: (a.tenureYears ?? 5) * 12 } : {}),
    assumptions: `${a.genPerKwDay ?? 4.2} units/kW/day, ₹${tariff}/unit +3%/yr, 0.5%/yr degradation, 0.82 kg CO₂/kWh`,
  };
}

/* ---------------- BOM (quantities from engineering; prices only from the price list) ---------------- */
export type PriceRow = { line: string; model: string; rating: string; spec: string; kind: string; cost?: number; client?: number; dist?: number; gst: number };
export function buildBom(a: { kw: number; systemType: "ongrid" | "hybrid" | "offgrid"; phase?: 1 | 3; batteryKwh?: number; prices?: PriceRow[]; panelWp?: number; dcAcRatio?: number }) {
  const wp = a.panelWp ?? 600;
  // Company standard: ~1.2 DC/AC ratio (5 kW inverter → 10 × 600 Wp = 6 kWp), rounded to an even module count.
  const raw = Math.ceil((a.kw * (a.dcAcRatio ?? 1.2) * 1000) / wp);
  const modules = raw % 2 && raw > 3 ? raw + 1 : raw;
  const phase = a.phase ?? (a.kw > 10 ? 3 : 1);
  const s = stringSizing({ modules });
  const strings = s.recommended?.strings ?? Math.ceil(modules / 5);
  const prot = protectionSizing({ kw: a.kw, phase, strings });
  const prices = a.prices ?? [];
  const kwOf = (r: PriceRow) => Number(r.rating.match(/(\d+(?:\.\d+)?)\s*kw/i)?.[1] ?? 0);
  const phaseOf = (r: PriceRow) => (/3[- ]?phase|3P\b|LP3|G0\dP3/i.test(`${r.rating} ${r.model}`) ? 3 : 1);
  const invLine = a.systemType === "ongrid" ? /on-?grid/i : /hybrid/i;
  const inverter = prices.filter((r) => invLine.test(r.line) && phaseOf(r) === phase && kwOf(r) >= a.kw * 0.9).sort((x, y) => kwOf(x) - kwOf(y))[0];
  const needBattery = a.systemType !== "ongrid";
  const targetKwh = a.batteryKwh ?? (needBattery ? a.kw : 0);
  const batteries = prices.filter((r) => /deye.*batter/i.test(r.line) && /\bLV\b/.test(r.kind) && r.cost);
  const kwhOf = (r: PriceRow) => Number(r.spec.match(/(\d+(?:\.\d+)?)\s*kwh/i)?.[1] ?? 0);
  const battery = needBattery ? batteries.filter((b) => kwhOf(b) >= targetKwh * 0.98).sort((x, y) => kwhOf(x) - kwhOf(y))[0] ?? batteries.sort((x, y) => kwhOf(y) - kwhOf(x))[0] : undefined;
  const batQty = battery ? Math.max(1, Math.ceil(targetKwh / Math.max(1, kwhOf(battery)))) : 0;
  type Item = { item: string; qty: number; unit: string; gstRate: number; cost?: number; client?: number; note?: string; key?: string };
  // Rate card (BOS & services line in the price list): extraColumn holds the BOM key.
  const rate = (key: string) => prices.find((r) => /rate card/i.test(r.line) && r.kind === key && ((r.cost ?? r.dist ?? 0) > 0 || (r.client ?? 0) > 0));
  const items: Item[] = [
    { item: `Vikram Solar ${wp} Wp Mono PERC/TOPCon module`, qty: modules, unit: "Nos", gstRate: 0.05, note: "rate needed — not in price list" },
    inverter
      ? { item: `Deye ${inverter.rating} ${a.systemType === "ongrid" ? "On-Grid" : "Hybrid"} Inverter ${inverter.model}`, qty: 1, unit: "Nos", gstRate: inverter.gst, cost: inverter.cost, client: inverter.client }
      : { item: `Deye ${a.kw} kW ${a.systemType} inverter (${phase}-phase)`, qty: 1, unit: "Nos", gstRate: 0.05, note: "no matching model in price list" },
    ...(battery ? [{ item: `Deye Lithium Battery ${battery.rating} ${battery.model} (${battery.spec})`, qty: batQty, unit: "Nos", gstRate: battery.gst, cost: battery.cost, client: battery.client }] : []),
    { item: `Module mounting structure (GI/HDG), ${a.kw} kW`, qty: 1, unit: "Set", gstRate: 0.05, note: "rate needed" },
    { item: `DCDB ${strings > 1 ? `${strings}-in-${strings}-out` : "1-in-1-out"} with ${prot.dc_fuse} fuse & ${prot.dc_spd} SPD`, qty: 1, unit: "Nos", gstRate: 0.18, note: "rate needed" },
    { item: `ACDB ${phase === 1 ? "single phase" : "three phase"} with ${prot.ac_mcb} MCB & ${prot.ac_spd} SPD`, qty: 1, unit: "Nos", gstRate: 0.18, note: "rate needed" },
    { item: "4 sq.mm Cu Solar DC cable (red + black)", qty: Math.round(strings * 2 * 25), unit: "m", gstRate: 0.18, note: "rate needed; length estimated 25 m per string pair" },
    { item: "6 sq.mm Cu AC cable", qty: 30, unit: "m", gstRate: 0.18, note: "rate needed; estimate" },
    { item: "Earthing kit (chemical earthing, 16 sq.mm CCA / 10 sq.mm Cu for LA)", qty: prot.earth_pits, unit: "Set", gstRate: 0.18, note: "rate needed" },
    { item: `Lightning arrester (${prot.lightning_arrester})`, qty: 1, unit: "Nos", gstRate: 0.18, note: "rate needed" },
    ...(a.systemType === "ongrid" || a.systemType === "hybrid" ? [{ item: "Net meter (bidirectional) — DISCOM", qty: 1, unit: "Nos", gstRate: 0.18, note: "as per DISCOM" }] : []),
    { item: "Installation, testing & commissioning", qty: a.kw, unit: "kW", gstRate: 0.18, note: "rate needed" },
  ];
  // Price BOS lines from the rate card; per-Wp / per-kW / per-metre rates scale with quantity.
  const keyed: [RegExp, string, number][] = [
    [/^Vikram/, "panel_wp", wp], [/^Module mounting/, "structure_kw", a.kw], [/^DCDB/, "dcdb", 1], [/^ACDB/, "acdb", 1], [/^4 sq\.mm/, "dc_cable_m", 1],
    [/^6 sq\.mm/, "ac_cable_m", 1], [/^Earthing kit/, "earthing_pit", 1], [/^Lightning/, "la", 1], [/^Net meter/, "net_meter", 1], [/^Installation/, "labour_kw", 1],
  ];
  for (const it of items) {
    const k = keyed.find(([re]) => re.test(it.item));
    const r = k && rate(k[1]);
    if (r) {
      it.key = k![1];
      it.cost = (r.cost ?? r.dist ?? 0) * k![2] || undefined;
      it.client = (r.client ?? 0) * k![2] || undefined;
      it.gstRate = r.gst || it.gstRate;
      it.note = undefined;
    }
  }
  const tr = rate("transport");
  if (tr) items.push({ item: "Transport", qty: 1, unit: "Job", gstRate: tr.gst, cost: tr.cost ?? tr.dist, client: tr.client, key: "transport" });
  const priced = items.filter((i) => i.cost);
  return {
    kw: a.kw, system_type: a.systemType, phase, modules, strings: s.recommended ? `${s.recommended.strings} × ${s.recommended.perString}` : `${strings} strings`,
    items, known_cost_ex_gst: priced.reduce((x, i) => x + (i.cost ?? 0) * i.qty, 0), known_client_ex_gst: priced.reduce((x, i) => x + (i.client ?? 0) * i.qty, 0),
    missing_rates: items.filter((i) => !i.cost).map((i) => i.item),
    client_incl_gst: Math.round(items.filter((i) => i.client).reduce((x, i) => x + (i.client ?? 0) * i.qty * (1 + i.gstRate), 0)),
    margin_ex_gst: Math.round(items.filter((i) => i.client && i.cost).reduce((x, i) => x + ((i.client ?? 0) - (i.cost ?? 0)) * i.qty, 0)),
    combo_warranty: battery && inverter ? (kwhOf(battery) * batQty >= kwOf(inverter) ? "10-year warranty on inverter + battery (eligible)" : "Not eligible — battery kWh below inverter kW") : undefined,
    note: "Quantities are engineering estimates; only items with a price-list rate are priced. Ask the owner for missing rates.",
  };
}

/* ---------------- Checklists ---------------- */
export const PAPERWORK_LABELS: Record<string, string> = {
  site_survey: "Site survey done", electricity_bill: "Latest electricity bill", id_proof: "ID proof (Aadhaar/PAN)", property_document: "Property / ownership document",
  pm_surya_ghar_application: "PM Surya Ghar portal application", discom_netmeter_application: "DISCOM net-meter application", quotation_accepted: "Quotation accepted / signed",
  advance_received: "Advance payment received", sld_drawing: "SLD drawing prepared", installation_done: "Installation completed", commissioning_report: "Commissioning report",
  netmeter_installed: "Net meter installed", subsidy_claimed: "Subsidy claim submitted", warranty_handover: "Warranty cards & handover",
};

export function installChecklist(systemType: "ongrid" | "hybrid" | "offgrid" = "ongrid") {
  return {
    before: ["Confirm final BOM & material dispatch", "Roof access, water & power at site", "Structure layout marked (south facing, shadow-free)", "Earth pit locations agreed", "Customer informed of shutdown window"],
    installation: [
      "Structure fixed, anchored & levelled; rust-proofing on cut ends", "Modules mounted with clamps & torque check", "String wiring with MC4, polarity checked",
      "DCDB mounted near inverter; fuses & SPD fitted", "Inverter mounted (ventilated, no direct sun/rain)", ...(systemType !== "ongrid" ? ["Battery installed, BMS comms cable to inverter, battery breaker"] : []),
      "ACDB with MCB/SPD; changeover where required", "3 earth pits (DC, AC, LA) with resistance < 5 Ω", "Lightning arrester at highest point, separate earth", "Cable dressing, conduits, labels & danger boards",
    ],
    commissioning: ["Measure Voc/Isc per string vs expected", "Insulation resistance test", "Earth resistance per pit", "Inverter grid settings & Wi-Fi monitoring set up", ...(systemType !== "ongrid" ? ["Battery type/charge settings, backup test"] : []), "Export/import test with net meter"],
    handover: ["Customer demo: app, shutdown procedure, cleaning", "Warranty cards & invoice handed", "Commissioning report signed", "Photos uploaded, subsidy/net-meter paperwork updated"],
  };
}

export function commissioningReportTemplate(a: { customer: string; kw: number; systemType: string; modules: number; strings: string; inverter: string; battery?: string; date?: string }) {
  return [
    `COMMISSIONING REPORT — ${a.kw} kW ${a.systemType} solar plant`,
    `Customer: ${a.customer}    Date: ${a.date ?? new Date().toLocaleDateString("en-IN")}`,
    `Modules: ${a.modules} × Vikram 600 Wp    Strings: ${a.strings}`,
    `Inverter: ${a.inverter}${a.battery ? `    Battery: ${a.battery}` : ""}`,
    "",
    "String | Voc expected | Voc measured | Isc measured | Polarity OK",
    "S1     |              |              |              |",
    "S2     |              |              |              |",
    "",
    "Insulation resistance (MΩ): ______    Earth pit 1/2/3 (Ω): ___ / ___ / ___",
    "Inverter settings: Grid code ______  Export limit ______  Monitoring ID ______",
    "Net meter no.: ______    Generation reading at handover: ______ kWh",
    "",
    "Installer signature: __________    Customer signature: __________",
  ].join("\n");
}

/* ---------------- Layout: tilt, row spacing (no shade 9–3 on winter solstice), roof fit ---------------- */
const rad = (d: number) => (d * Math.PI) / 180;
export function rowSpacing(a: { latitude?: number; tiltDeg?: number; slopeLengthM?: number; hourAngleDeg?: number }) {
  const lat = a.latitude ?? 23.35;
  const tilt = a.tiltDeg ?? Math.round(lat * 0.87 + 3);
  const L = a.slopeLengthM ?? VIKRAM_600.lengthM; // portrait, one module up the slope
  const w = a.hourAngleDeg ?? 45; // 9 AM / 3 PM
  const dec = -23.45;
  const sinAlt = Math.sin(rad(lat)) * Math.sin(rad(dec)) + Math.cos(rad(lat)) * Math.cos(rad(dec)) * Math.cos(rad(w));
  const alt = Math.asin(sinAlt);
  const cosAz = (Math.sin(alt) * Math.sin(rad(lat)) - Math.sin(rad(dec))) / (Math.cos(alt) * Math.cos(rad(lat)));
  const height = L * Math.sin(rad(tilt));
  const base = L * Math.cos(rad(tilt));
  const shadow = (height / Math.tan(alt)) * Math.min(1, Math.abs(cosAz));
  const noonAlt = 90 - lat + dec;
  return {
    tilt_deg: tilt, sun_altitude_9am_deg: r1((alt * 180) / Math.PI), sun_altitude_noon_deg: r1(noonAlt),
    array_height_m: r2(height), shadow_m: r2(shadow), gap_m: r2(shadow), row_pitch_m: r2(base + shadow), gcr: r2(L / (base + shadow)),
    assumptions: `Winter solstice, no shade from 9 AM to 3 PM, latitude ${lat}°`,
  };
}

export function roofLayout(a: { roofLengthM: number; roofWidthM: number; setbackM?: number; obstructionPct?: number; tiltDeg?: number; flush?: boolean; panelWp?: number; latitude?: number }) {
  const sb = a.setbackM ?? 0.6;
  const L = Math.max(0, a.roofLengthM - 2 * sb); // east–west run
  const W = Math.max(0, a.roofWidthM - 2 * sb); // north–south depth
  const pw = VIKRAM_600.widthM, pl = VIKRAM_600.lengthM;
  const perRow = Math.floor(L / (pw + 0.02));
  let rows: number;
  let pitch: number;
  if (a.flush) {
    rows = Math.floor(W / (pl + 0.02));
    pitch = pl;
  } else {
    pitch = rowSpacing({ tiltDeg: a.tiltDeg, latitude: a.latitude }).row_pitch_m;
    rows = W >= pl ? 1 + Math.floor((W - pl * Math.cos(rad(a.tiltDeg ?? 23))) / pitch) : 0;
  }
  const modules = Math.floor(perRow * rows * (1 - (a.obstructionPct ?? 0) / 100));
  const kwp = r2((modules * (a.panelWp ?? VIKRAM_600.wp)) / 1000);
  return { modules, rows, modules_per_row: perRow, row_pitch_m: r2(pitch), kwp, roof_per_kw_sqm: kwp ? r1((a.roofLengthM * a.roofWidthM) / kwp) : null, layout: a.flush ? "flush-mounted" : "tilted rows, south-facing" };
}

/* ---------------- Battery bank & off-grid ---------------- */
export function batteryBank(a: { dailyKwh: number; autonomyDays?: number; systemV?: 12 | 24 | 48; dod?: number; chemistry?: "lifepo4" | "lead_acid"; batteryAh?: number; batteryV?: number; peakKw?: number }) {
  const lfp = (a.chemistry ?? "lifepo4") === "lifepo4";
  const dod = a.dod ?? (lfp ? 0.9 : 0.5);
  const eff = lfp ? 0.95 : 0.85;
  const days = a.autonomyDays ?? 1;
  // Deye LV lithium packs are 51.2 V → 48 V systems; lead-acid scales 12/24/48 V with load.
  const sysV = lfp ? 48 : a.systemV ?? (a.dailyKwh > 6 ? 48 : a.dailyKwh > 2.5 ? 24 : 12);
  const needKwh = (a.dailyKwh * days) / dod / eff;
  const cellV = a.batteryV ?? (lfp ? 51.2 : 12);
  const ah = a.batteryAh ?? (lfp ? 100 : 150);
  const series = Math.max(1, Math.round(sysV / cellV));
  const parallel = Math.max(1, Math.ceil((needKwh * 1000) / (series * cellV * ah)));
  const installed = r2((series * parallel * cellV * ah) / 1000);
  const pvKw = r2((a.dailyKwh / 4.2) * 1.25);
  return {
    required_kwh: r2(needKwh), system_voltage: sysV, battery: `${cellV} V ${ah} Ah ${lfp ? "LiFePO4" : "lead-acid"}`, series, parallel, total_batteries: series * parallel, installed_kwh: installed,
    pv_kw_for_recharge: pvKw, inverter_kw: a.peakKw ? up(a.peakKw * 1.25, [1, 2, 3, 3.6, 5, 6, 8, 10, 12, 15]) : undefined,
    deye_suggestion: lfp ? (installed <= 5.5 ? "Deye SE-F5 Plus (5.12 kWh)" : installed <= 12 ? "Deye SE-F12 (11.8 kWh)" : "Deye SE-F16 (16 kWh) or multiple") : undefined,
    assumptions: `DoD ${Math.round(dod * 100)}%, efficiency ${Math.round(eff * 100)}%, ${days} day(s) autonomy, PV sized at 1.25× daily energy / 4.2 units per kW`,
  };
}

/* ---------------- Bill & load analysis (ported from Solar OS loadprofile) ---------------- */
export const HOURS = Array.from({ length: 24 }, (_, h) => h);
export const LOAD_PRESETS: Record<string, { label: string; weights: number[] }> = {
  home: { label: "Home (evening peak)", weights: [0.5, 0.4, 0.4, 0.4, 0.4, 0.5, 0.8, 1.0, 0.9, 0.7, 0.6, 0.6, 0.7, 0.7, 0.6, 0.6, 0.7, 1.0, 1.6, 1.9, 1.8, 1.5, 1.0, 0.7] },
  shop: { label: "Shop / Office (9 to 7)", weights: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.3, 0.5, 1.0, 1.6, 1.8, 1.9, 1.8, 1.7, 1.8, 1.9, 1.8, 1.5, 1.0, 0.6, 0.3, 0.2, 0.2, 0.2] },
  school: { label: "School / College (day only)", weights: [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.6, 1.6, 2.0, 2.1, 2.1, 2.0, 1.9, 1.4, 0.7, 0.3, 0.2, 0.2, 0.2, 0.1, 0.1, 0.1, 0.1] },
  factory: { label: "Factory (two shifts)", weights: [0.6, 0.6, 0.6, 0.6, 0.6, 1.2, 1.8, 2.0, 2.0, 2.0, 2.0, 1.9, 1.8, 2.0, 2.0, 2.0, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4, 0.9, 0.7] },
  hotel: { label: "Hotel (morning + night peaks)", weights: [1.0, 0.9, 0.9, 0.9, 0.9, 1.1, 1.5, 1.8, 1.6, 1.2, 1.0, 1.0, 1.2, 1.2, 1.0, 1.0, 1.1, 1.4, 1.9, 2.2, 2.2, 1.9, 1.5, 1.2] },
};
const YIELD = 4.2;
const SOLAR_SHAPE = (() => {
  const raw = HOURS.map((h) => (h >= 6 && h < 18 ? Math.sin((Math.PI * (h + 0.5 - 6)) / 12) : 0));
  const sum = raw.reduce((x, y) => x + y, 0);
  return raw.map((v) => v / sum);
})();
export const solarCurve = (kw: number) => SOLAR_SHAPE.map((f) => kw * YIELD * f);
export function loadFromWeights(weights: number[], monthlyUnits: number) {
  const sum = weights.reduce((x, y) => x + y, 0) || 1;
  return weights.map((w) => (w / sum) * (monthlyUnits / 30));
}
export function parseIntervals(text: string): { weights?: number[]; error?: string } {
  const nums = text.split(/[\s,;]+/).filter(Boolean).map(Number);
  if (!nums.length) return { error: "Paste 24, 48 or 96 values." };
  if (nums.some((n) => !Number.isFinite(n) || n < 0)) return { error: "Only non-negative numbers are allowed." };
  if (nums.length % 24 !== 0 || nums.length > 96) return { error: `${nums.length} values — need 24 (hourly), 48 (30-min) or 96 (15-min).` };
  const per = nums.length / 24;
  const weights = HOURS.map((h) => nums.slice(h * per, h * per + per).reduce((x, y) => x + y, 0));
  return weights.some((w) => w > 0) ? { weights } : { error: "All values are zero." };
}
export function fitSolar(load: number[], kw: number) {
  const gen = solarCurve(kw);
  const generated = gen.reduce((x, y) => x + y, 0);
  const used = gen.reduce((x, g, h) => x + Math.min(g, load[h]), 0);
  const total = load.reduce((x, y) => x + y, 0);
  return { kw: r2(kw), generated: r2(generated), usedOnSite: r2(used), exported: r2(generated - used), usedPct: generated ? r1((used / generated) * 100) : 0, coveragePct: total ? r1((used / total) * 100) : 0 };
}
/** Largest array (in whole 600 Wp panels) whose on-site use stays ≥ minUsedPct. */
export function largestSize(load: number[], minUsedPct: number) {
  const total = load.reduce((x, y) => x + y, 0);
  const maxPanels = Math.ceil((total * 1.6) / YIELD / 0.6);
  let best = 1;
  for (let n = 1; n <= maxPanels; n++) {
    if (fitSolar(load, n * 0.6).usedPct >= minUsedPct) best = n;
    else break;
  }
  return r2(best * 0.6);
}
export function billAnalysis(a: { monthlyUnits?: number; monthlyBill?: number; tariff?: number; sanctionedKw?: number; fixedCharge?: number; segment?: string }) {
  const tariff = a.tariff ?? (a.monthlyBill && a.monthlyUnits ? (a.monthlyBill - (a.fixedCharge ?? 0)) / a.monthlyUnits : 7);
  const units = a.monthlyUnits ?? (a.monthlyBill ? (a.monthlyBill - (a.fixedCharge ?? 0)) / tariff : 0);
  if (!units) return { error: "Need monthly units or bill" };
  const billKw = Math.ceil((units / (YIELD * 30)) * 2) / 2;
  const kw = a.sanctionedKw ? Math.min(billKw, a.sanctionedKw) : billKw;
  const gen = kw * YIELD * 30;
  const saving = Math.min(units, gen) * tariff;
  return {
    effective_tariff: r2(tariff), monthly_units: Math.round(units), annual_units: Math.round(units * 12), suggested_kw: kw, capped_by_sanctioned_load: Boolean(a.sanctionedKw && billKw > a.sanctionedKw),
    monthly_generation: Math.round(gen), monthly_saving: Math.round(saving), annual_saving: Math.round(saving * 12), bill_after_solar: Math.round(Math.max(0, (units - gen) * tariff + (a.fixedCharge ?? 0))),
    note: a.sanctionedKw && billKw > a.sanctionedKw ? `Bill needs ${billKw} kW but sanctioned load is ${a.sanctionedKw} kW — apply for load enhancement or cap at sanctioned load.` : undefined,
  };
}
