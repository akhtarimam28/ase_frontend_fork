"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import EnergyFlow from "./EnergyFlow";
import { Model, StreetLight, WaterHeater } from "./parts";
import { BatteryBay, Borewell, FarmField, GridPole, Inverter, InverterCorner, MotorPump, PanelArray, Pipe, Road, TankStand, VFDPanel } from "./site";
import World, { type Biome } from "./world";
import { ACUnit, EVCharger, Lounger, WaterSpray } from "./people";
import { DirtPath, FarmFence, FarmHouse, HayStack, LuxuryVilla, OfficeBlock, OverheadTank, Palm, RealTree, StreetScape, TOD, UtilityRoom } from "./luxury";
import type { LiveScene } from "../live/scenes";

export type TimeMode = "auto" | "sunrise" | "day" | "sunset" | "night";

const DC = "#38bdf8";
const AC = "#fbbf24";
const BATT = "#22c55e";
const WATER = "#60a5fa";
const HOT = "#fb923c";

type V3 = [number, number, number];
// Everything in a scene is shown at once; `night` lets an item react to the time of day.
// `when` = only during the day (people outdoors, pumps running) or only at night.
type Item = { node: (night: boolean) => ReactNode; at: V3; when?: "day" | "night" };
type Flow = { pts: V3[]; color: string; when?: "day" | "night"; ground?: boolean };
type Layout = { items: Item[]; flows: Flow[]; cam: V3; target: V3; zoom: [number, number]; ground?: string; biome: Biome };

const put = (node: ReactNode, at: V3 = [0, 0, 0], when?: Item["when"]): Item => ({ node: () => node, at, when });
const day = (node: ReactNode, at: V3 = [0, 0, 0]) => put(node, at, "day");

// Cable route along the ground: riser down → run along the surface (x then z) → riser up into the device.
const GY = 0.16;
const groundRoute = (a: V3, b: V3): V3[] => [a, [a[0], GY, a[2]], [b[0], GY, a[2]], [b[0], GY, b[2]], b];
const gflow = (a: V3, b: V3, color: string, when?: Flow["when"]): Flow => ({ pts: groundRoute(a, b), color, when, ground: true });
// Straight run along walls/roofs/poles (crisp corners; a trench is drawn only where it touches the ground).
const run = (pts: V3[], color: string, when?: Flow["when"]): Flow => ({ pts, color, when, ground: true });
const trees = (spots: V3[], s = 1.15): Item[] => spots.map((at, i) => put(<RealTree s={s} seed={i + 3} />, at));

/* ---- Luxury villa site: roof at 6.4 m, front wall z = +5, inverter corner (×1.2) at x = -3 ---- */
const H = 6.4;
const IX = -3;
const CX = IX - 0.95 * 1.2; // conduit / DCDB x
const roofToInverter: V3[] = [[0.6, H + 1.2, 2.6], [0.6, H + 0.22, 2.6], [CX, H + 0.22, 2.6], [CX, H + 0.22, 5.14], [CX, 2.0, 5.14]];
// Appliances around the villa (pool lounger, AC, EV).
const villaLife: Item[] = [
  put(<ACUnit rotation={[0, Math.PI / 2, 0]} />, [6.2, 1.0, -4.2]),
  put(<ACUnit rotation={[0, Math.PI / 2, 0]} />, [7.2, 4.3, -3.6]),
  put(<EVCharger cableTo={[2.1, 0.6, 0.45]} />, [-7.0, 0.1, 12.0]),
  put(<Lounger rotation={[0, -0.3, 0]} />, [6.9, 0.12, 12.3]),
];
const villaSite = (opts: { battery?: number; grid?: boolean; cam?: V3; target?: V3 }): Layout => {
  const bx = opts.battery === 2 ? IX - 2.7 : IX - 2.25;
  return {
    cam: opts.cam ?? [10, 8.5, 22],
    target: opts.target ?? [-0.5, 3, 4],
    zoom: [5, 170],
    biome: "villa",
    items: [
      put(<LuxuryVilla />),
      ...trees([[-11, 0, -4], [11, 0, -8], [-11.5, 0, 9], [-5, 0, -10], [6, 0, -11]]),
      put(<PanelArray cols={4} rowsHigh={4} legFront={1.2} />, [0.6, H, 0.4]),
      put(<WaterHeater />, [2.5, H - 0.05, -3.6]),
      { node: () => <InverterCorner hybrid={!!opts.battery} wallTop={H + 0.6} scale={1.2} />, at: [IX, 0, 5.02] },
      ...(opts.battery ? [put(<BatteryBay stacks={opts.battery} />, [bx, 0.12, 5.8])] : []),
      ...(opts.grid ? [put(<Model name="cabinet" scale={0.9} />, [-1.0, 0.12, 5.6]), put(<GridPole />, [-11, 0, 15.5])] : []),
      ...villaLife,
    ],
    flows: [
      run(roofToInverter, DC, "day"),
      run([[CX, 2.0, 5.14], [CX, 1.86, 5.3], [IX, 1.86, 5.34]], DC, "day"),
      run([[IX + 0.35, 1.86, 5.34], [IX + 1.14, 1.86, 5.3], [IX + 1.14, 2.0, 5.2]], AC),
      gflow([IX + 1.14, 1.5, 5.25], [3.0, 1.0, 5.15], AC), // → living room (TV, fan, lights)
      ...(opts.grid ? [gflow([-0.8, 0.6, 5.75], [-1.0, 0.6, 5.95], AC), { ...gflow([-1.0, 0.9, 5.95], [-11, 0.4, 15.6], BATT, "day"), pts: [...groundRoute([-1.0, 0.9, 5.95], [-11, 0.4, 15.6]), [-11, 7.4, 15.6] as V3] }] : []),
      // solar → appliances: AC units and EV charger, cabled through a ground trench
      { ...gflow([IX + 1.14, 1.5, 5.3], [6.5, 1.0, 5.6], AC), pts: [...groundRoute([IX + 1.14, 1.5, 5.3], [6.5, GY, 5.6]), [6.5, GY, -4.2] as V3, [6.3, 1.0, -4.2] as V3] },
      gflow([IX - 0.4, 1.3, 5.35], [-7.0, 1.15, 12.1], AC),
      ...(opts.battery
        ? ([
            gflow([IX - 0.3, 1.4, 5.3], [bx + 0.3, 1.0, 6.05], BATT, "day"),
            gflow([bx + 0.3, 1.0, 6.05], [IX - 0.3, 1.4, 5.3], BATT, "night"),
          ] as Flow[])
        : []),
    ],
  };
};

/* ---- Farm (VFD / pumping): crops, tree line, farmhouse, hay, fence ---- */
const farmContext = (): Item[] => [
  put(<FarmField />, [0, 0, -6]),
  put(<DirtPath a={[-10.9, 0, 9.5]} b={[16, 0.03, 11]} />),
  put(<FarmHouse />, [16, 0, 4]),
  put(<HayStack />, [12.5, 0, -2.5]),
  put(<HayStack />, [14.3, 0, -1.2]),
  put(<FarmFence from={[-16, 0, 13]} to={[20, 0, 13]} />),
  put(<FarmFence from={[20, 0, 13]} to={[20, 0, -10]} />),
  ...trees(Array.from({ length: 11 }, (_, i): V3 => [-22 + i * 4.4 + (i % 2) * 1.2, 0, -26 - (i % 3) * 1.5]), 1.4),
  ...trees([[-16, 0, -3], [-17.5, 0, 7], [21.5, 0, -14], [-14, 0, -16]], 1.6),
];
const PUMP_OUT: V3 = [-6.58, 0.98, 6.5];
const vfdSite: Layout = {
  cam: [12, 10, 28],
  target: [-0.5, 1.2, 4.5],
  zoom: [5, 170],
  ground: "#7f9467",
  biome: "farm",
  items: [
    ...farmContext(),
    put(<PanelArray cols={5} rowsHigh={3} legFront={1.0} />, [0, 0, 2.5]),
    put(<VFDPanel />, [7.2, 0, 6.2]),
    put(<Borewell />, [-8.3, 0, 6.5]),
    put(<MotorPump />, [-7, 0, 6.5]),
    put(<Pipe pts={[[-8.3, 0.85, 6.5], [-8.3, 1.0, 6.5], [-7.8, 1.0, 6.5], [-7.8, 0.42, 6.5], [-7.45, 0.42, 6.5]]} r={0.07} />),
    put(<Pipe pts={[PUMP_OUT, [-6.58, 1.35, 6.5], [-11.3, 1.35, 6.5], [-11.6, 0.7, 6.2]]} r={0.07} />),
    day(<WaterSpray dir={[-0.2, -0.2, -1]} power={1.6} />, [-11.6, 0.65, 6.1]),
  ],
  flows: [
    gflow([2.9, 0.9, 4.55], [7.0, 0.8, 6.5], DC, "day"),
    gflow([7.0, 0.5, 6.55], [-6.6, 0.4, 6.8], AC, "day"),
    run([[-6.58, 1.45, 6.5], [-11.3, 1.45, 6.5], [-11.6, 0.7, 6.2], [-11.6, GY, 5.6], [-11.6, GY, -14]], WATER, "day"),
  ],
};
const pumpingSite: Layout = {
  cam: [15, 10, 24],
  target: [-2, 1.6, 3.5],
  zoom: [5, 170],
  ground: "#7f9467",
  biome: "farm",
  items: [
    ...farmContext(),
    put(<PanelArray cols={4} rowsHigh={3} legFront={1.0} />, [1, 0, 2.5]),
    put(<VFDPanel scale={0.85} />, [6.6, 0, 5.6]),
    put(<Borewell />, [-5.2, 0, 7]),
    put(<MotorPump />, [-4.0, 0, 8.4]),
    put(<TankStand />, [-9, 0, 3]),
    put(<Pipe pts={[[-5.2, 0.85, 7], [-5.2, 1.2, 7], [-9, 1.2, 7], [-9, 1.2, 3.95], [-9, 3.2, 3.95]]} r={0.07} />),
    put(<Pipe pts={[[-9.9, 3.4, 3], [-11.4, 3.4, 3], [-11.6, 0.6, 2.6]]} r={0.08} />),
    day(<WaterSpray dir={[-0.1, -0.2, -1]} power={1.8} count={200} />, [-11.6, 0.55, 2.5]),
  ],
  flows: [
    gflow([3.4, 0.9, 4.55], [6.6, 0.8, 5.9], DC, "day"),
    gflow([6.6, 0.5, 5.95], [-4.4, 0.4, 8.3], AC, "day"),
    run([[-5.2, 1.3, 7], [-9, 1.3, 7], [-9, 1.3, 3.95], [-9, 3.3, 3.95]], WATER, "day"),
    run([[-9.9, 3.5, 3], [-11.4, 3.5, 3], [-11.6, 0.6, 2.6], [-11.6, GY, 2.2], [-11.6, GY, -14]], WATER, "day"),
  ],
};

/* ---- Boulevard: lights on both sides, footpaths, lawns, trees ---- */
const LEFT = [0, -12, -24, -36];
const RIGHT = [-6, -18, -30, -42];
const streetSite: Layout = {
  cam: [7, 5.5, 13],
  target: [0, 2, -9],
  zoom: [4, 170],
  biome: "street",
  items: [
    put(<StreetScape />),
    ...LEFT.map((z): Item => ({ node: (n) => <StreetLight night={n} />, at: [-4.2, 0, z] })),
    ...RIGHT.map((z): Item => ({ node: (n) => <group rotation={[0, Math.PI, 0]}><StreetLight night={n} /></group>, at: [4.2, 0, z] })),
    ...trees([[-9, 0, -6], [9.5, 0, -12], [-9.5, 0, -20], [9.5, 0, -28], [-9, 0, -34], [9.5, 0, 0]], 1.2),
    put(<Palm />, [-8, 0, 4]),
  ],
  flows: [
    run([[-4.2, 4.15, 0.06], [-4.2, 2.8, 0.12]], DC, "day"),
    run([[-4.2, 2.8, 0.12], [-4.2, 3.86, 0.06], [-3.25, 3.8, 0.04]], BATT, "night"),
  ],
};

/* ---- Three solar water heaters on the villa roof, on common cold/hot headers ---- */
const HXS = [-0.6, 1.6, 3.8];
const TZ = 0.65; // heater tank z (heater at z 1.2, tank at local −0.55)
const TY = H - 0.05 + 1.55; // tank centre height
const coldMain: V3[] = [[-1.98, H + 1.5, -2.4], [-1.98, H + 0.3, -2.4], [-1.98, H + 0.3, -0.1], [3.8, H + 0.3, -0.1]];
const coldRiser = (x: number): V3[] => [[x, H + 0.3, -0.1], [x, H + 0.3, TZ], [x, TY - 0.24, TZ]];
const hotDrop = (x: number): V3[] => [[x + 0.95, TY, TZ], [x + 1.0, TY, TZ], [x + 1.0, H + 0.5, TZ], [x + 1.0, H + 0.5, 1.0]];
const hotMain: V3[] = [[0.4, H + 0.5, 1.0], [5.6, H + 0.5, 1.0], [5.6, H + 0.5, 4.9], [5.6, H + 1.25, 4.9], [5.6, H + 1.25, 5.9], [5.6, GY, 5.9], [3.2, GY, 5.9], [3.2, 0.6, 5.1]];
const heaterSite: Layout = {
  cam: [12, 14, 17],
  target: [1.5, 5.5, 2],
  zoom: [4, 170],
  biome: "villa",
  items: [
    put(<LuxuryVilla />),
    ...trees([[-11, 0, -4], [11, 0, -8]]),
    put(<OverheadTank />, [-2.6, H, -2.4]),
    ...HXS.map((x) => put(<WaterHeater />, [x, H - 0.05, 1.2])),
    put(<Pipe pts={coldMain} r={0.05} />),
    ...HXS.map((x) => put(<Pipe pts={coldRiser(x)} r={0.04} />)),
    ...HXS.map((x) => put(<Pipe pts={hotDrop(x)} r={0.04} hot />)),
    put(<Pipe pts={hotMain} r={0.05} hot />),
    day(<WaterSpray steam count={60} color="#ffffff" />, [3.2, 0.7, 5.3]),
    ...villaLife,
  ],
  flows: [
    run([...coldMain], WATER),
    ...HXS.map((x) => run(coldRiser(x), WATER)),
    ...HXS.map((x) => run(hotDrop(x), HOT)),
    run(hotMain, HOT),
  ],
};

/* ---- Commercial: premium office block, roof 9.3 m, one big table + rooftop inverter wall ---- */
const RH = 9.3;
const rooftopSite: Layout = {
  cam: [28, 19, 30],
  target: [4, 5, 0],
  zoom: [8, 180],
  biome: "commercial",
  items: [
    put(<OfficeBlock />),
    ...trees([[-17, 0, 6], [17, 0, -10], [-16, 0, -12], [16, 0, 3]], 1.3),
    put(<PanelArray cols={7} rowsHigh={5} legFront={1.6} />, [1.8, RH, 1.8]),
    put(<UtilityRoom />, [15, 0, -2.5]),
    put(<InverterCorner wallTop={2.2} />, [15, 0.12, -0.98]),
    put(<Model name="cabinet" scale={0.9} />, [17.7, 0.12, -0.4]),
  ],
  flows: [
    // roof table → over the parapet → down the east facade → along the ground → plant room
    run([[9.4, RH + 1.4, 2.0], [9.4, RH + 0.25, 2.0], [10.6, RH + 0.25, 2.0], [10.6, RH + 1.1, 2.0], [11.25, RH + 1.1, 2.0], [11.25, GY, 2.0], [14.05, GY, 2.0], [14.05, GY, -0.82], [14.05, 1.75, -0.82]], DC, "day"),
    run([[14.05, 1.75, -0.82], [14.05, 1.6, -0.7], [15, 1.6, -0.68]], DC, "day"),
    run([[15.3, 1.6, -0.68], [15.95, 1.6, -0.7], [15.95, 1.75, -0.82]], AC),
    gflow([15.95, 1.45, -0.82], [17.7, 0.9, -0.2], AC),
    gflow([17.7, 0.9, 0.05], [11.3, 1.0, 6.5], AC),
  ],
};

const LAYOUTS: Record<string, Layout> = {
  "on-grid-solar-systems": villaSite({ grid: true }),
  "hybrid-solar-systems": villaSite({ battery: 1, grid: true }),
  "off-grid-solar-systems": villaSite({ battery: 1 }),
  "rooftop-solar-systems": rooftopSite,
  "solar-energy-storage-battery-systems": villaSite({ battery: 2, cam: [6, 8, 21], target: [-2.5, 3, 4] }),
  "solar-vfd-system": vfdSite,
  "solar-pumping-system": pumpingSite,
  "solar-street-light": streetSite,
  "solar-water-heater": heaterSite,
};

/* ---- Time of day: sunrise → day → sunset → dusk → night → pre-dawn (36 s loop) or a pinned time ---- */
const CYCLE = 36;
// [loop fraction, clock hour] keyframes; hours past 24 wrap
const KEYS: [number, number][] = [[0, 5.5], [0.08, 7], [0.5, 17], [0.6, 18.9], [0.65, 19.8], [0.92, 28], [1, 29.5]];
const PIN: Record<Exclude<TimeMode, "auto">, number> = { sunrise: 6.35, day: 12.5, sunset: 17.75, night: 23 };
function hourAt(t: number) {
  const p = (t % CYCLE) / CYCLE;
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [p0, h0] = KEYS[i],
      [p1, h1] = KEYS[i + 1];
    if (p <= p1) return (h0 + ((p - p0) / (p1 - p0)) * (h1 - h0)) % 24;
  }
  return 5.5;
}
export function phaseOf(h: number) {
  if (h >= 5 && h < 7.5) return { icon: "🌅", name: "Sunrise" };
  if (h >= 7.5 && h < 17) return { icon: "☀", name: "Day" };
  if (h >= 17 && h < 19.5) return { icon: "🌇", name: "Sunset" };
  return { icon: "🌙", name: "Night" };
}
const fmt = (h: number) => {
  const hh = Math.floor(h),
    mm = Math.floor((h - hh) * 60 / 15) * 15;
  return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${hh < 12 ? "AM" : "PM"}`;
};

// Sky colours by sun elevation e (−1…1). Morning twilight is pinker, evening redder.
const C = (h: string) => new THREE.Color(h);
const SKY = {
  nightZ: C("#030714"), nightH: C("#0c1630"),
  twiZ: C("#1d2556"), twiHm: C("#ff9a7a"), twiHe: C("#ff6b35"),
  goldZ: C("#4a77bf"), goldH: C("#ffbf80"),
  dayZ: C("#3c79cf"), dayH: C("#cfe3f2"),
  sunDay: C("#fff6e0"), sunLow: C("#ff8a3c"), moon: C("#9fb4ff"),
};
const sstep = THREE.MathUtils.smoothstep;
function skyColors(e: number, morning: boolean, zen: THREE.Color, hor: THREE.Color) {
  const twiH = morning ? SKY.twiHm : SKY.twiHe;
  if (e < -0.18) {
    zen.copy(SKY.nightZ);
    hor.copy(SKY.nightH);
  } else if (e < 0) {
    const k = sstep(e, -0.18, 0);
    zen.copy(SKY.nightZ).lerp(SKY.twiZ, k);
    hor.copy(SKY.nightH).lerp(twiH, k);
  } else if (e < 0.22) {
    const k = sstep(e, 0, 0.22);
    zen.copy(SKY.twiZ).lerp(SKY.goldZ, k);
    hor.copy(twiH).lerp(SKY.goldH, k);
  } else {
    const k = sstep(e, 0.22, 0.5);
    zen.copy(SKY.goldZ).lerp(SKY.dayZ, k);
    hor.copy(SKY.goldH).lerp(SKY.dayH, k);
  }
}

const skyVert = `varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position,1.0)).xyz - cameraPosition); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const skyFrag = `
uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunVis; varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHor, uZen, pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, uHor * 0.55, smoothstep(0.0, -0.25, h));
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunCol * (pow(s, 900.0) * 6.0 + pow(s, 40.0) * 0.55 + pow(s, 6.0) * 0.18) * uSunVis;
  gl_FragColor = vec4(col, 1.0);
}`;

function DayCycle({ mode, onNight, onClock }: { mode: TimeMode; onNight: (n: boolean) => void; onClock: (label: string) => void }) {
  const { scene } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const fog = useRef<THREE.Fog>(null);
  const sunDisc = useRef<THREE.Mesh>(null);
  const moonDisc = useRef<THREE.Mesh>(null);
  const stars = useRef<THREE.Points>(null);
  const hour = useRef<number | null>(null);
  const t0 = useRef<number | null>(null);
  const was = useRef(false);
  const lastLabel = useRef("");
  const tmp = useMemo(() => ({ dir: new THREE.Vector3(), zen: new THREE.Color(), hor: new THREE.Color(), sc: new THREE.Color() }), []);
  const uniforms = useMemo(() => ({ uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uSunVis: { value: 1 } }), []);
  const starGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(1200 * 3);
    for (let i = 0; i < 1200; i++) {
      const u = Math.random() * Math.PI * 2,
        v = Math.acos(Math.random() * 0.95);
      p.set([Math.sin(v) * Math.cos(u) * 800, Math.cos(v) * 800, Math.sin(v) * Math.sin(u) * 800], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);

  useFrame(({ clock, camera }, dt) => {
    if (t0.current === null) t0.current = clock.elapsedTime;
    const target = mode === "auto" ? hourAt(clock.elapsedTime - t0.current) : PIN[mode];
    if (hour.current === null) hour.current = target;
    // move along the clock the short way round
    let diff = ((target - hour.current + 36) % 24) - 12;
    if (mode === "auto" && Math.abs(diff) < 1) diff = target - hour.current;
    hour.current = (hour.current + diff * Math.min(1, dt * (mode === "auto" ? 20 : 2.5)) + 24) % 24;
    const h = hour.current;

    // sun: rises in the east (−x), noon overhead, sets in the west (+x)
    const a = ((h - 6) / 12) * Math.PI;
    tmp.dir.set(-Math.cos(a), Math.sin(a), -0.38).normalize();
    const e = tmp.dir.y;
    const n = 1 - sstep(e, -0.1, 0.12);
    TOD.n = n;
    skyColors(e, h < 12, tmp.zen, tmp.hor);
    tmp.sc.copy(SKY.sunLow).lerp(SKY.sunDay, sstep(e, 0.02, 0.35));

    uniforms.uZen.value.copy(tmp.zen);
    uniforms.uHor.value.copy(tmp.hor);
    uniforms.uSunDir.value.copy(tmp.dir);
    uniforms.uSunCol.value.copy(tmp.sc);
    uniforms.uSunVis.value = sstep(e, -0.06, 0.03);

    if (sunDisc.current) {
      sunDisc.current.position.copy(camera.position).addScaledVector(tmp.dir, 700);
      sunDisc.current.visible = e > -0.06;
      (sunDisc.current.material as THREE.MeshBasicMaterial).color.copy(tmp.sc).multiplyScalar(2.2);
    }
    if (moonDisc.current) {
      moonDisc.current.position.copy(camera.position).addScaledVector(tmp.dir, -700).setY(Math.max(120, camera.position.y + 260 * n));
      moonDisc.current.visible = n > 0.3;
    }
    if (stars.current) {
      stars.current.position.copy(camera.position);
      (stars.current.material as THREE.PointsMaterial).opacity = sstep(n, 0.5, 1) * 0.9;
    }
    if (sun.current) {
      if (e > -0.02) {
        sun.current.position.copy(tmp.dir).multiplyScalar(80);
        sun.current.color.copy(tmp.sc);
        sun.current.intensity = THREE.MathUtils.lerp(0.35, 2.9, sstep(e, 0, 0.4));
      } else {
        sun.current.position.set(30, 60, -40); // moonlight
        sun.current.color.copy(SKY.moon);
        sun.current.intensity = 0.25;
      }
    }
    if (hemi.current) {
      hemi.current.intensity = THREE.MathUtils.lerp(0.62, 0.2, n);
      hemi.current.color.copy(tmp.zen).lerp(SKY.dayH, 0.5);
    }
    if (fog.current) fog.current.color.copy(tmp.hor);
    scene.environmentIntensity = THREE.MathUtils.lerp(1, 0.08, n) * (0.75 + 0.25 * sstep(e, 0, 0.3));

    const isNight = n > 0.5;
    if (isNight !== was.current) {
      was.current = isNight;
      onNight(isNight);
    }
    const ph = phaseOf(h);
    const label = `${ph.icon} ${ph.name} · ${fmt(h)}`;
    if (label !== lastLabel.current) {
      lastLabel.current = label;
      onClock(label);
    }
  });

  return (
    <>
      <mesh scale={900} renderOrder={-10} frustumCulled={false}>
        <sphereGeometry args={[1, 32, 16]} />
        <shaderMaterial side={THREE.BackSide} depthWrite={false} depthTest={false} fog={false} uniforms={uniforms} vertexShader={skyVert} fragmentShader={skyFrag} />
      </mesh>
      <mesh ref={sunDisc} frustumCulled={false}>
        <sphereGeometry args={[11, 24, 16]} />
        <meshBasicMaterial toneMapped={false} fog={false} />
      </mesh>
      <mesh ref={moonDisc} frustumCulled={false}>
        <sphereGeometry args={[8, 24, 16]} />
        <meshBasicMaterial color="#eef1f8" toneMapped={false} fog={false} />
      </mesh>
      <points ref={stars} geometry={starGeo} frustumCulled={false}>
        <pointsMaterial color="#ffffff" size={1.6} sizeAttenuation={false} transparent opacity={0} depthWrite={false} fog={false} />
      </points>
      <fog ref={fog} attach="fog" args={["#cfd9e2", 140, 620]} />
      <hemisphereLight ref={hemi} args={["#dfeeff", "#6f7d5c", 0.6]} />
      <directionalLight
        ref={sun}
        position={[22, 30, 14]}
        intensity={2.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.04}
        shadow-camera-left={-32}
        shadow-camera-right={32}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-camera-far={160}
      />
    </>
  );
}

// Cable trench: a shallow concrete-edged strip under every run along the ground.
const trenchMat = new THREE.MeshStandardMaterial({ color: "#6b5d4d", roughness: 1 });
const trenchBox = new THREE.BoxGeometry(1, 1, 1);
function Trench({ pts }: { pts: V3[] }) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i],
      b = pts[i + 1];
    if (a[1] > GY + 0.01 || b[1] > GY + 0.01) continue;
    const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
    if (len < 0.05) continue;
    segs.push(
      <mesh
        key={i}
        geometry={trenchBox}
        material={trenchMat}
        position={[(a[0] + b[0]) / 2, GY - 0.03, (a[2] + b[2]) / 2]}
        rotation={[0, -Math.atan2(b[2] - a[2], b[0] - a[0]), 0]}
        scale={[len + 0.3, 0.04, 0.32]}
        receiveShadow
      />,
    );
  }
  return <>{segs}</>;
}

// Semi-open world: free to look around, but the orbit target stays within the neighbourhood.
function PanClamp() {
  const controls = useThree((s) => s.controls) as unknown as { target: THREE.Vector3 } | null;
  useFrame(() => {
    if (!controls) return;
    const t = controls.target;
    const r = Math.hypot(t.x, t.z);
    if (r > 110) t.multiplyScalar(110 / r);
    t.y = THREE.MathUtils.clamp(t.y, 0, 25);
  });
  return null;
}

function Scene({ scene, mode, onClock }: { scene: LiveScene; mode: TimeMode; onClock: (l: string) => void }) {
  const L = LAYOUTS[scene.slug] ?? LAYOUTS["on-grid-solar-systems"];
  const [night, setNight] = useState(false);
  const [spin, setSpin] = useState(true);
  const idle = useRef<number | undefined>(undefined);
  const { camera } = useThree();

  // One persistent canvas: reset the camera whenever a new system is shown.
  useEffect(() => {
    camera.position.set(...L.cam);
    camera.lookAt(...L.target);
  }, [camera, L]);

  return (
    <>
      {/* HDRI for reflections/lighting only — the visible sky is the animated dome */}
      <Environment files="/models/sky_1k.hdr" />
      <DayCycle mode={mode} onNight={setNight} onClock={onClock} />
      <World biome={L.biome} />
      <PanClamp />

      {L.items.map((it, i) =>
        !it.when || it.when === (night ? "night" : "day") ? (
          <group key={i} position={it.at}>
            {it.node(night)}
          </group>
        ) : null,
      )}
      {L.flows.filter((f) => f.ground).map((f, i) => (
        <Trench key={`t${i}`} pts={f.pts} />
      ))}

      {/* stable keys: day/night only fades flows in/out instead of rebuilding them */}
      {L.flows.map((f, i) => (
        <EnergyFlow key={i} points={f.pts} color={f.color} straight={f.ground} visible={!f.when || f.when === (night ? "night" : "day")} />
      ))}

      <OrbitControls
        makeDefault
        target={L.target}
        enableZoom
        zoomSpeed={0.8}
        minDistance={L.zoom[0]}
        maxDistance={L.zoom[1]}
        enablePan
        screenSpacePanning
        panSpeed={0.6}
        minPolarAngle={0.35}
        maxPolarAngle={1.42}
        enableDamping
        autoRotate={spin}
        autoRotateSpeed={0.3}
        onStart={() => {
          setSpin(false);
          window.clearTimeout(idle.current);
        }}
        onEnd={() => {
          idle.current = window.setTimeout(() => setSpin(true), 4000);
        }}
      />
    </>
  );
}

export default function Showcase3D({ scene, mode, active }: { scene: LiveScene; mode: TimeMode; active: boolean }) {
  const L = LAYOUTS[scene.slug] ?? LAYOUTS["on-grid-solar-systems"];
  // Veil briefly covers a system switch, then fades out (state-driven, no CSS keyframes needed).
  const [veil, setVeil] = useState(true);
  const [clock, setClock] = useState("");
  useEffect(() => {
    setVeil(true);
    const t = window.setTimeout(() => setVeil(false), 250);
    return () => window.clearTimeout(t);
  }, [scene.slug]);
  return (
    <>
      {/* neutral sky until WebGL's first frame — never the old photo */}
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-[#b9cfe2] to-[#dfe6d8]" />
      <Canvas
        shadows="soft"
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: L.cam, fov: 38, near: 0.3, far: 1000 }}
        gl={{ antialias: true, logarithmicDepthBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
        className="absolute inset-0 touch-none"
      >
        <Suspense fallback={null}>
          <Scene key={scene.slug} scene={scene} mode={mode} onClock={setClock} />
        </Suspense>
      </Canvas>
      {/* quick veil so a system switch cross-fades instead of popping */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 bg-[#cfdbe6] transition-opacity duration-500 ${veil ? "opacity-100" : "opacity-0"}`} />
      {clock && (
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">{clock}</span>
      )}
      <span className="live-hint pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/45 px-3 py-1 text-[0.6875rem] text-white/90 backdrop-blur">
        Scroll / pinch to zoom · drag to rotate
      </span>
    </>
  );
}
