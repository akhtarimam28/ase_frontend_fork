// SLD (single line diagram) scene model + auto-generator, modelled on the company's standard 5 kW hybrid drawing.
import { buildBom, protectionSizing, stringSizing, VIKRAM_600 } from "./calc";

export type CompType = "pv" | "dcdb" | "inverter" | "battery" | "acdb" | "netmeter" | "grid" | "changeover" | "load" | "la" | "earth" | "mcb" | "text";
export type WireKind = "dc_pos" | "dc_neg" | "ac" | "earth";
export type Comp = { id: string; type: CompType; x: number; y: number; label: string; sub?: string };
export type Wire = { id: string; from: { c: string; p: string }; to: { c: string; p: string }; kind: WireKind; label?: string };
export type Row = string[];
export type Scene = {
  components: Comp[];
  wires: Wire[];
  schedules: { bom: Row[]; cable: Row[]; earthing: Row[]; protection: Row[] };
  title: { project: string; client: string; address: string; drawnBy: string; checkedBy: string; drawingNo: string; date: string };
  meta: { kw: number; systemType: "ongrid" | "hybrid" | "offgrid"; phase: 1 | 3 };
};

/** Symbol sizes and port offsets (relative to the component's top-left). */
export const SYMBOLS: Record<CompType, { w: number; h: number; ports: Record<string, [number, number]>; name: string }> = {
  pv: { w: 260, h: 130, name: "PV array", ports: { pos: [260, 45], neg: [260, 85], earth: [130, 130] } },
  dcdb: { w: 150, h: 110, name: "DCDB", ports: { in_pos: [0, 40], in_neg: [0, 70], out_pos: [150, 40], out_neg: [150, 70], earth: [75, 110] } },
  inverter: { w: 180, h: 120, name: "Inverter", ports: { pv_pos: [0, 45], pv_neg: [0, 75], ac_in: [60, 120], ac_out: [120, 120], bat: [180, 60], earth: [90, 0] } },
  battery: { w: 160, h: 90, name: "Battery", ports: { pos: [50, 0], neg: [110, 0], earth: [160, 45] } },
  acdb: { w: 150, h: 100, name: "ACDB", ports: { in: [75, 0], out: [75, 100], earth: [150, 50] } },
  netmeter: { w: 100, h: 70, name: "Net meter", ports: { grid: [0, 35], load: [100, 35] } },
  grid: { w: 80, h: 80, name: "Utility grid", ports: { out: [80, 40] } },
  changeover: { w: 110, h: 70, name: "Changeover", ports: { solar: [110, 20], grid: [0, 35], out: [110, 55] } },
  load: { w: 110, h: 60, name: "Load", ports: { in: [0, 30] } },
  la: { w: 40, h: 150, name: "Lightning arrester", ports: { earth: [20, 150] } },
  earth: { w: 40, h: 40, name: "Earth pit", ports: { top: [20, 0] } },
  mcb: { w: 60, h: 50, name: "MCB", ports: { in: [30, 0], out: [30, 50] } },
  text: { w: 160, h: 30, name: "Text", ports: {} },
};

export const WIRE_COLOR: Record<WireKind, string> = { dc_pos: "#d32f2f", dc_neg: "#1f1f1f", ac: "#b45309", earth: "#16a34a" };

export function portPos(c: Comp, port: string): [number, number] {
  const p = SYMBOLS[c.type].ports[port] ?? [SYMBOLS[c.type].w / 2, SYMBOLS[c.type].h / 2];
  return [c.x + p[0], c.y + p[1]];
}

/** Orthogonal path: horizontal–vertical–horizontal through the midpoint. */
export function wirePath(a: [number, number], b: [number, number]) {
  const mx = Math.round((a[0] + b[0]) / 2);
  return `M${a[0]},${a[1]} H${mx} V${b[1]} H${b[0]}`;
}

const uid = () => Math.random().toString(36).slice(2, 9);

export function generateSld(a: { kw: number; systemType: "ongrid" | "hybrid" | "offgrid"; phase?: 1 | 3; batteryKwh?: number; client?: string; address?: string; drawingNo?: string; drawnBy?: string }): Scene {
  const phase = a.phase ?? (a.kw > 10 ? 3 : 1);
  const bom = buildBom({ kw: a.kw, systemType: a.systemType, phase, batteryKwh: a.batteryKwh });
  const s = stringSizing({ modules: bom.modules });
  const rec = s.recommended;
  const prot = protectionSizing({ kw: a.kw, phase });
  const hasBattery = a.systemType !== "ongrid";
  const batKwh = a.batteryKwh ?? (hasBattery ? Math.max(5.12, a.kw) : 0);
  const invName = `${a.kw} kW Deye ${a.systemType === "ongrid" ? "On-Grid" : "Hybrid"} ${phase === 1 ? "Single" : "Three"} Phase Inverter`;
  const C = (type: CompType, x: number, y: number, label: string, sub?: string): Comp => ({ id: `${type}_${uid()}`, type, x, y, label, sub });
  const pv = C("pv", 140, 80, `PV Array — ${bom.modules} × Vikram ${VIKRAM_600.wp} Wp`, `${rec ? `${rec.strings} strings × ${rec.perString}` : ""} · Voc ${VIKRAM_600.voc} V · Isc ${VIKRAM_600.isc} A · ${((bom.modules * VIKRAM_600.wp) / 1000).toFixed(1)} kWp`);
  const dcdb = C("dcdb", 470, 90, `DCDB (${rec?.strings ?? 1}-in-${rec?.strings ?? 1}-out)`, `${prot.dc_fuse} fuse · ${prot.dc_spd} SPD`);
  const inv = C("inverter", 720, 85, invName, `Max PV ${phase === 1 ? 500 : 1000} Vdc`);
  const acdb = C("acdb", 560, 330, `ACDB (${phase === 1 ? "single" : "three"} phase)`, `${prot.ac_mcb} MCB · ${prot.ac_spd} SPD`);
  const meter = C("netmeter", 300, 360, "Net Meter (bidirectional)");
  const grid = C("grid", 130, 355, "Utility Grid");
  const co = C("changeover", 380, 500, "Changeover", "Solar I / Grid II");
  const load = C("load", 600, 505, "LOAD");
  const la = C("la", 40, 60, "LA");
  const e1 = C("earth", 30, 600, "Earth Pit 1", "LA");
  const e2 = C("earth", 170, 600, "Earth Pit 2", "DC");
  const e3 = C("earth", 960, 600, "Earth Pit 3", "AC");
  const comps = [pv, dcdb, inv, acdb, meter, grid, co, load, la, e1, e2, e3];
  let bat: Comp | null = null;
  if (hasBattery) {
    bat = C("battery", 760, 330, `${batKwh} kWh Deye Lithium Battery`, "LiFePO₄ 51.2 V");
    comps.push(bat);
  }
  const W = (f: Comp, fp: string, t: Comp, tp: string, kind: WireKind, label?: string): Wire => ({ id: `w_${uid()}`, from: { c: f.id, p: fp }, to: { c: t.id, p: tp }, kind, label });
  const wires: Wire[] = [
    W(pv, "pos", dcdb, "in_pos", "dc_pos", "4 sq.mm Cu DC"), W(pv, "neg", dcdb, "in_neg", "dc_neg"),
    W(dcdb, "out_pos", inv, "pv_pos", "dc_pos", "4 sq.mm Cu DC"), W(dcdb, "out_neg", inv, "pv_neg", "dc_neg"),
    W(inv, "ac_out", acdb, "in", "ac", "6 sq.mm Cu AC"), W(acdb, "out", co, "solar", "ac", "6 sq.mm Cu AC"),
    W(grid, "out", meter, "grid", "ac"), W(meter, "load", co, "grid", "ac"), W(co, "out", load, "in", "ac"),
    W(la, "earth", e1, "top", "earth", "10 sq.mm Cu"), W(pv, "earth", e2, "top", "earth", "16 sq.mm CCA"), W(dcdb, "earth", e2, "top", "earth"),
    W(acdb, "earth", e3, "top", "earth", "16 sq.mm CCA"), W(inv, "earth", e3, "top", "earth"),
  ];
  if (a.systemType !== "offgrid") wires.push(W(meter, "load", inv, "ac_in", "ac", "Grid input"));
  if (bat) wires.push(W(inv, "bat", bat, "pos", "dc_pos", "Battery cable"), W(inv, "bat", bat, "neg", "dc_neg"));
  const today = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");
  return {
    components: comps,
    wires,
    schedules: {
      bom: [
        ["PV modules", `Vikram ${VIKRAM_600.wp} W`, String(bom.modules)],
        ["Inverter", `Deye ${a.kw} kW ${a.systemType === "ongrid" ? "On-Grid" : "Hybrid"}`, "01"],
        ...(hasBattery ? [["Battery", `Deye ${batKwh} kWh LiFePO₄`, "01"]] : []),
        ["DCDB", "", "01"], ["ACDB", "", "01"], ["Earthing pit", "", String(prot.earth_pits).padStart(2, "0")], ["Lightning arrester", "", "01"],
      ],
      cable: [["PV to DCDB", "4 sq.mm Cu DC cable"], ["DCDB to inverter", "4 sq.mm Cu DC cable"], ["Inverter to ACDB", "6 sq.mm Cu AC cable"], ["ACDB to load", "6 sq.mm Cu AC cable"], ["Grid to inverter", "6 sq.mm Cu AC cable"]],
      earthing: [["Structure / DCDB earthing", "16 sq.mm CCA cable"], ["Inverter / ACDB earthing", "16 sq.mm CCA cable"], ["LA earthing", "10 sq.mm Cu cable"]],
      protection: [["DC fuse", prot.dc_fuse], ["DC SPD", prot.dc_spd], ["AC MCB", prot.ac_mcb], ["AC SPD", prot.ac_spd]],
    },
    title: { project: `${a.kw}kW ${a.systemType === "ongrid" ? "On-Grid" : a.systemType === "hybrid" ? "Hybrid" : "Off-Grid"} Solar Power Plant SLD & Wiring Diagram`, client: a.client ?? "", address: a.address ?? "", drawnBy: a.drawnBy ?? "", checkedBy: "ASTRAL SOLAR AND ENGINEERING", drawingNo: a.drawingNo ?? "", date: today },
    meta: { kw: a.kw, systemType: a.systemType, phase },
  };
}

export const blankComp = (type: CompType, x: number, y: number): Comp => ({ id: `${type}_${uid()}`, type, x, y, label: SYMBOLS[type].name });
export const newWire = (from: { c: string; p: string }, to: { c: string; p: string }, kind: WireKind): Wire => ({ id: `w_${uid()}`, from, to, kind });
