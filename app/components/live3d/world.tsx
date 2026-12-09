"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TOD } from "./luxury";

export type Biome = "villa" | "commercial" | "farm" | "street";
type Rect = { x0: number; z0: number; x1: number; z1: number };

const box = new THREE.BoxGeometry(1, 1, 1);
const rng = (seed: number) => {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
};
const inRect = (x: number, z: number, r: Rect, pad = 0) => x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad;

/* ---------------- Biome definitions ---------------- */
type Spec = {
  site: Rect; // keep clear: the solar site lives here
  roads: Rect[];
  grass: [string, string, string];
  lanes: { axis: "x" | "z"; at: number; dir: 1 | -1; from: number; to: number }[];
};
const LONG = 260;
const SPECS: Record<Biome, Spec> = {
  villa: {
    site: { x0: -15, z0: -13, x1: 15, z1: 18 },
    roads: [
      { x0: -LONG, z0: 20.5, x1: LONG, z1: 28 },
      { x0: -26, z0: -LONG, x1: -19, z1: 20.5 },
      { x0: 19, z0: -LONG, x1: 26, z1: 20.5 },
      { x0: -LONG, z0: -46, x1: LONG, z1: -40 },
    ],
    grass: ["#6f9a4a", "#7fa656", "#8b9a5a"],
    lanes: [
      { axis: "x", at: 22.6, dir: 1, from: -LONG, to: LONG },
      { axis: "x", at: 26, dir: -1, from: -LONG, to: LONG },
      { axis: "z", at: -21, dir: -1, from: -LONG, to: 20 },
    ],
  },
  commercial: {
    site: { x0: -15, z0: -10, x1: 15, z1: 16 },
    roads: [
      { x0: -LONG, z0: 18, x1: LONG, z1: 28 },
      { x0: -28, z0: -LONG, x1: -20, z1: 18 },
      { x0: 20, z0: -LONG, x1: 28, z1: 18 },
      { x0: -LONG, z0: -36, x1: LONG, z1: -28 },
    ],
    grass: ["#7c9a5e", "#86a366", "#93a070"],
    lanes: [
      { axis: "x", at: 20.5, dir: 1, from: -LONG, to: LONG },
      { axis: "x", at: 23.5, dir: 1, from: -LONG, to: LONG },
      { axis: "x", at: 25.5, dir: -1, from: -LONG, to: LONG },
      { axis: "z", at: -24, dir: 1, from: -LONG, to: 18 },
    ],
  },
  farm: {
    site: { x0: -24, z0: -32, x1: 23, z1: 15 },
    roads: [
      { x0: -LONG, z0: 17, x1: LONG, z1: 21 },
      { x0: 28, z0: -LONG, x1: 32, z1: 17 },
    ],
    grass: ["#7f9467", "#8ea06a", "#a29b62"],
    lanes: [{ axis: "x", at: 19, dir: 1, from: -LONG, to: LONG }],
  },
  street: {
    site: { x0: -17, z0: -50, x1: 17, z1: 12 },
    roads: [
      { x0: -3.5, z0: -LONG, x1: 3.5, z1: LONG },
      { x0: -LONG, z0: -64, x1: LONG, z1: -57 },
    ],
    grass: ["#719a4e", "#7fa65a", "#8a9b5e"],
    lanes: [
      { axis: "z", at: -1.7, dir: 1, from: -LONG, to: LONG },
      { axis: "z", at: 1.7, dir: -1, from: -LONG, to: LONG },
      { axis: "x", at: -60.5, dir: 1, from: -LONG, to: LONG },
    ],
  },
};
const onRoad = (x: number, z: number, s: Spec, pad = 3) => s.roads.some((r) => inRect(x, z, r, pad));

/* ---------------- Terrain: big ground with gentle hills away from the site ---------------- */
function Terrain({ spec }: { spec: Spec }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(900, 900, 150, 150);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const cols = new Float32Array(pos.count * 3);
    const c = [new THREE.Color(spec.grass[0]), new THREE.Color(spec.grass[1]), new THREE.Color(spec.grass[2])];
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i);
      const r = Math.hypot(x, z);
      const k = THREE.MathUtils.smoothstep(r, 90, 260);
      const h = k * (Math.sin(x * 0.018) * Math.sin(z * 0.022) * 9 + Math.sin(x * 0.045 + z * 0.031) * 3);
      pos.setY(i, onRoad(x, z, spec, 6) ? Math.min(h, 0) - 0.08 : h - 0.08);
      const n = (Math.sin(x * 0.11) + Math.sin(z * 0.13) + Math.sin((x + z) * 0.07)) / 3;
      tmp.copy(c[0]).lerp(c[1], (n + 1) / 2).lerp(c[2], Math.max(0, Math.sin(x * 0.03 - z * 0.02)) * 0.4);
      cols.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    g.computeVertexNormals();
    return g;
  }, [spec]);
  const night = useMemo(() => new THREE.Color("#3a4560"), []);
  useFrame(() => mat.current && mat.current.color.setRGB(1, 1, 1).lerp(night, TOD.n * 0.85));
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial ref={mat} vertexColors roughness={1} />
    </mesh>
  );
}

/* Distant hills / mountains on the horizon (hazy, no shadows). */
function Hills({ seed = 7 }: { seed?: number }) {
  const hills = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: 34 }, (_, i) => {
      const a = (i / 34) * Math.PI * 2 + r() * 0.15;
      const d = 330 + r() * 90;
      return { p: [Math.cos(a) * d, 0, Math.sin(a) * d] as [number, number, number], h: 35 + r() * 75, w: 70 + r() * 70, c: r() };
    });
  }, [seed]);
  const mats = useMemo(() => ["#7f9a8a", "#8aa393", "#93a9a3"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true })), []);
  return (
    <group>
      {hills.map((h, i) => (
        <mesh key={i} position={[h.p[0], h.h / 2 - 4, h.p[2]]} material={mats[i % 3]}>
          <coneGeometry args={[h.w, h.h, 7, 1]} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- Roads, footpaths, lane dashes ---------------- */
function Roads({ spec, dirt }: { spec: Spec; dirt?: boolean }) {
  const asphalt = useMemo(() => new THREE.MeshStandardMaterial({ color: dirt ? "#a08a66" : "#3c3f44", roughness: 0.95 }), [dirt]);
  const paint = useMemo(() => new THREE.MeshStandardMaterial({ color: "#efeee8", roughness: 0.7 }), []);
  const walk = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9c4ba", roughness: 0.9 }), []);
  const dashes = useRef<THREE.InstancedMesh>(null);
  const dashList = useMemo(() => {
    if (dirt) return [];
    const out: [number, number, boolean][] = [];
    for (const r of spec.roads) {
      const alongX = r.x1 - r.x0 > r.z1 - r.z0;
      const mid = alongX ? (r.z0 + r.z1) / 2 : (r.x0 + r.x1) / 2;
      const [a, b] = alongX ? [r.x0, r.x1] : [r.z0, r.z1];
      for (let t = a; t < b; t += 7) if (!inRect(alongX ? t : mid, alongX ? mid : t, spec.site)) out.push([alongX ? t : mid, alongX ? mid : t, alongX]);
    }
    return out;
  }, [spec, dirt]);
  useLayoutEffect(() => {
    if (!dashes.current) return;
    const m = new THREE.Matrix4();
    dashList.forEach(([x, z, ax], i) => dashes.current!.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0.05, z), new THREE.Quaternion(), new THREE.Vector3(ax ? 2.6 : 0.16, 0.012, ax ? 0.16 : 2.6))));
    dashes.current.instanceMatrix.needsUpdate = true;
  }, [dashList]);
  return (
    <group>
      {spec.roads.map((r, i) => {
        const alongX = r.x1 - r.x0 > r.z1 - r.z0;
        // footpath tiles (10 m) — skipped where another road crosses, so paths never run over a junction
        const tiles: [number, number, number][] = [];
        if (!dirt) {
          const [a0, a1] = alongX ? [r.x0, r.x1] : [r.z0, r.z1];
          for (let t = a0; t < a1; t += 10) {
            const mid = Math.min(t + 5, a1);
            for (const edge of alongX ? [r.z0 - 1, r.z1 + 1] : [r.x0 - 1, r.x1 + 1]) {
              const x = alongX ? mid : edge,
                z = alongX ? edge : mid;
              if (!spec.roads.some((o) => o !== r && inRect(x, z, o, 1.5))) tiles.push([x, z, Math.min(10, a1 - t)]);
            }
          }
        }
        return (
          <group key={i}>
            {/* crossing roads sit a few mm apart so junctions never z-fight */}
            <mesh geometry={box} material={asphalt} scale={[r.x1 - r.x0, 0.06, r.z1 - r.z0]} position={[(r.x0 + r.x1) / 2, alongX ? 0 : -0.008, (r.z0 + r.z1) / 2]} receiveShadow />
            {tiles.map(([x, z, len], k) => (
              <mesh key={k} geometry={box} material={walk} scale={alongX ? [len, 0.14, 2] : [2, 0.14, len]} position={[x, 0.02, z]} receiveShadow />
            ))}
          </group>
        );
      })}
      {dashList.length > 0 && <instancedMesh frustumCulled={false} ref={dashes} args={[box, paint, dashList.length]} />}
    </group>
  );
}

/* ---------------- Instanced trees ---------------- */
function Forest({ spec, count, seed, area = 230 }: { spec: Spec; count: number; seed: number; area?: number }) {
  const trunk = useRef<THREE.InstancedMesh>(null);
  const crown = useRef<THREE.InstancedMesh>(null);
  const crown2 = useRef<THREE.InstancedMesh>(null);
  const trees = useMemo(() => {
    const r = rng(seed);
    const out: { x: number; z: number; s: number; c: number }[] = [];
    let guard = 0;
    while (out.length < count && guard++ < count * 20) {
      // clustered: pick a cluster centre then scatter around it
      const cx = (r() - 0.5) * area * 2,
        cz = (r() - 0.5) * area * 2;
      for (let k = 0; k < 4 && out.length < count; k++) {
        const x = cx + (r() - 0.5) * 18,
          z = cz + (r() - 0.5) * 18;
        if (inRect(x, z, spec.site, 6) || onRoad(x, z, spec, 3)) continue;
        out.push({ x, z, s: 0.8 + r() * 0.9, c: r() });
      }
    }
    return out;
  }, [spec, count, seed, area]);
  const leaf = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.95 }), []);
  const bark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5d4734", roughness: 1 }), []);
  const ico = useMemo(() => new THREE.IcosahedronGeometry(1, 1), []);
  const cyl = useMemo(() => new THREE.CylinderGeometry(0.15, 0.25, 1, 7), []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      col = new THREE.Color();
    const greens = ["#3f6f2f", "#4d7f36", "#5a8c3c", "#36602a", "#6b9a45", "#4a7a3a"];
    trees.forEach((t, i) => {
      trunk.current!.setMatrixAt(i, m.compose(new THREE.Vector3(t.x, 1.6 * t.s, t.z), q, new THREE.Vector3(t.s, 3.2 * t.s, t.s)));
      crown.current!.setMatrixAt(i, m.compose(new THREE.Vector3(t.x, 4.2 * t.s, t.z), q, new THREE.Vector3(2.2 * t.s, 2.0 * t.s, 2.2 * t.s)));
      crown2.current!.setMatrixAt(i, m.compose(new THREE.Vector3(t.x + 0.7 * t.s, 5.3 * t.s, t.z - 0.4 * t.s), q, new THREE.Vector3(1.5 * t.s, 1.4 * t.s, 1.5 * t.s)));
      col.set(greens[Math.floor(t.c * greens.length)]);
      crown.current!.setColorAt(i, col);
      crown2.current!.setColorAt(i, col.offsetHSL(0, 0, 0.04));
    });
    [trunk, crown, crown2].forEach((r) => {
      r.current!.instanceMatrix.needsUpdate = true;
      if (r.current!.instanceColor) r.current!.instanceColor.needsUpdate = true;
    });
  }, [trees]);
  return (
    <group>
      <instancedMesh frustumCulled={false} ref={trunk} args={[cyl, bark, trees.length]} />
      <instancedMesh frustumCulled={false} ref={crown} args={[ico, leaf, trees.length]} />
      <instancedMesh frustumCulled={false} ref={crown2} args={[ico, leaf, trees.length]} />
    </group>
  );
}

/* ---------------- Instanced buildings (houses / villas / blocks) with night-lit windows ---------------- */
type Bld = { x: number; z: number; w: number; d: number; h: number; c: string; solar: boolean; face: number };
function Buildings({ list }: { list: Bld[] }) {
  const body = useRef<THREE.InstancedMesh>(null);
  const roof = useRef<THREE.InstancedMesh>(null);
  const lit = useRef<THREE.InstancedMesh>(null);
  const unlit = useRef<THREE.InstancedMesh>(null);
  const pv = useRef<THREE.InstancedMesh>(null);
  const whTank = useRef<THREE.InstancedMesh>(null);
  const whTubes = useRef<THREE.InstancedMesh>(null);
  const whM = useMemo(() => ({ tank: new THREE.MeshStandardMaterial({ color: "#eef0f2", metalness: 0.6, roughness: 0.3 }), tubes: new THREE.MeshStandardMaterial({ color: "#3b5068", metalness: 0.5, roughness: 0.2 }) }), []);
  const cylX = useMemo(() => new THREE.CylinderGeometry(0.28, 0.28, 1.8, 16).rotateZ(Math.PI / 2), []);
  // solar water heaters on about a third of the low-rise roofs
  const heaters = useMemo(() => list.filter((b, i) => b.h < 10 && i % 3 === 0), [list]);
  const bodyM = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.85 }), []);
  const roofM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9d4cb", roughness: 0.9 }), []);
  const litM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1d2732", emissive: new THREE.Color("#ffcf86"), emissiveIntensity: 0, roughness: 0.2, metalness: 0.4 }), []);
  const glassM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1d2732", roughness: 0.15, metalness: 0.5 }), []);
  const pvM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1b2c4a", roughness: 0.25, metalness: 0.4 }), []);
  // windows: one band per floor on the front face
  const bands = useMemo(() => {
    const out: { m: THREE.Matrix4; lit: boolean }[] = [];
    const r = rng(42);
    for (const b of list) {
      const floors = Math.max(1, Math.round(b.h / 3.2));
      for (let f = 0; f < floors; f++) {
        const y = 1.6 + f * 3.2;
        const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.face);
        const off = new THREE.Vector3(0, 0, b.d / 2 + 0.05).applyQuaternion(q);
        out.push({ m: new THREE.Matrix4().compose(new THREE.Vector3(b.x + off.x, y, b.z + off.z), q, new THREE.Vector3(b.w * 0.78, 1.3, 0.05)), lit: r() > 0.35 });
      }
    }
    return out;
  }, [list]);
  const litN = bands.filter((b) => b.lit).length;
  const pvN = list.filter((b) => b.solar).length;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(),
      col = new THREE.Color();
    let p = 0;
    list.forEach((b, i) => {
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.face);
      body.current!.setMatrixAt(i, m.compose(new THREE.Vector3(b.x, b.h / 2, b.z), q, new THREE.Vector3(b.w, b.h, b.d)));
      body.current!.setColorAt(i, col.set(b.c));
      roof.current!.setMatrixAt(i, m.compose(new THREE.Vector3(b.x, b.h + 0.15, b.z), q, new THREE.Vector3(b.w + 0.4, 0.3, b.d + 0.4)));
      if (b.solar && pv.current) pv.current.setMatrixAt(p++, m.compose(new THREE.Vector3(b.x, b.h + 0.55, b.z), q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.25)), new THREE.Vector3(b.w * 0.6, 0.06, b.d * 0.45)));
    });
    heaters.forEach((b, i) => {
      const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.face);
      const at = (lx: number, ly: number, lz: number) => new THREE.Vector3(lx, ly, lz).applyQuaternion(q).add(new THREE.Vector3(b.x, 0, b.z));
      whTank.current!.setMatrixAt(i, m.compose(at(b.w * 0.22, b.h + 1.3, -b.d * 0.3), q, new THREE.Vector3(1, 1, 1)));
      const tilt = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.7));
      whTubes.current!.setMatrixAt(i, m.compose(at(b.w * 0.22, b.h + 0.9, -b.d * 0.3 + 0.75), tilt, new THREE.Vector3(1.8, 0.05, 1.6)));
    });
    [whTank, whTubes].forEach((r2) => r2.current && (r2.current.instanceMatrix.needsUpdate = true));
    let li = 0,
      ui = 0;
    bands.forEach((b) => (b.lit ? lit.current!.setMatrixAt(li++, b.m) : unlit.current!.setMatrixAt(ui++, b.m)));
    [body, roof, lit, unlit, pv].forEach((r) => {
      if (!r.current) return;
      r.current.instanceMatrix.needsUpdate = true;
      if (r.current.instanceColor) r.current.instanceColor.needsUpdate = true;
    });
  }, [list, bands, heaters]);
  useFrame(() => (litM.emissiveIntensity = TOD.n * 1.8));
  return (
    <group>
      <instancedMesh frustumCulled={false} ref={body} args={[box, bodyM, list.length]} receiveShadow />
      <instancedMesh frustumCulled={false} ref={roof} args={[box, roofM, list.length]} />
      <instancedMesh frustumCulled={false} ref={lit} args={[box, litM, Math.max(1, litN)]} />
      <instancedMesh frustumCulled={false} ref={unlit} args={[box, glassM, Math.max(1, bands.length - litN)]} />
      {pvN > 0 && <instancedMesh frustumCulled={false} ref={pv} args={[box, pvM, pvN]} />}
      {heaters.length > 0 && (
        <>
          <instancedMesh frustumCulled={false} ref={whTank} args={[cylX, whM.tank, heaters.length]} />
          <instancedMesh frustumCulled={false} ref={whTubes} args={[box, whM.tubes, heaters.length]} />
        </>
      )}
    </group>
  );
}

const HOUSE_COLS = ["#f2ede4", "#e9dccb", "#f3e3c3", "#dfe7ea", "#efe0d8", "#e2d6c2", "#f5f1ea", "#d8c8b0"];
function townAlongRoads(spec: Spec, seed: number, opts: { n: number; minH: number; maxH: number; size: [number, number]; spacing: number; setback: number }) {
  const r = rng(seed);
  const out: Bld[] = [];
  for (const road of spec.roads) {
    const alongX = road.x1 - road.x0 > road.z1 - road.z0;
    const [a, b] = alongX ? [Math.max(road.x0, -210), Math.min(road.x1, 210)] : [Math.max(road.z0, -210), Math.min(road.z1, 210)];
    for (let t = a; t < b; t += opts.spacing + r() * opts.spacing * 0.6) {
      for (const side of [-1, 1]) {
        if (r() < 0.25) continue;
        const w = opts.size[0] + r() * opts.size[1],
          d = opts.size[0] + r() * opts.size[1];
        const edge = alongX ? (side < 0 ? road.z0 : road.z1) : side < 0 ? road.x0 : road.x1;
        const off = edge + side * (opts.setback + d / 2);
        const x = alongX ? t : off,
          z = alongX ? off : t;
        if (inRect(x, z, spec.site, 4) || onRoad(x, z, spec, 1) || out.some((o) => Math.abs(o.x - x) < (o.w + w) / 2 + 1 && Math.abs(o.z - z) < (o.d + d) / 2 + 1)) continue;
        const face = alongX ? (side < 0 ? 0 : Math.PI) : side < 0 ? Math.PI / 2 : -Math.PI / 2;
        out.push({ x, z, w, d, h: opts.minH + r() * (opts.maxH - opts.minH), c: HOUSE_COLS[Math.floor(r() * HOUSE_COLS.length)], solar: r() < 0.45, face });
        if (out.length >= opts.n) return out;
      }
    }
  }
  return out;
}

/* ---------------- Traffic: cars with head/tail lights ---------------- */
const CAR_COLS = ["#c0392b", "#f4f4f4", "#1f2a36", "#2f5d8a", "#7f8c8d", "#e3b23c", "#2e7d5b"].map((c) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.6, roughness: 0.3, clearcoat: 1 }));
const glass = new THREE.MeshStandardMaterial({ color: "#1b232c", roughness: 0.1, metalness: 0.5 });
const tyre = new THREE.MeshStandardMaterial({ color: "#151515", roughness: 0.8 });
const head = new THREE.MeshStandardMaterial({ color: "#fffbe8", emissive: new THREE.Color("#fff1c2"), emissiveIntensity: 0.2, toneMapped: false });
const tail = new THREE.MeshStandardMaterial({ color: "#5a0d0d", emissive: new THREE.Color("#ff2a2a"), emissiveIntensity: 0.2, toneMapped: false });

export function Car({ color = 0, tractor = false }: { color?: number; tractor?: boolean }) {
  if (tractor)
    return (
      <group>
        <mesh geometry={box} material={CAR_COLS[2 + 4]} scale={[1.4, 1.0, 2.4]} position={[0, 1.1, 0]} castShadow />
        <mesh geometry={box} material={glass} scale={[1.2, 0.9, 1.0]} position={[0, 2.0, -0.4]} />
        {[[-0.8, 0.75, -0.7, 0.75], [0.8, 0.75, -0.7, 0.75], [-0.75, 0.45, 0.9, 0.45], [0.75, 0.45, 0.9, 0.45]].map(([x, y, z, rr], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[0, 0, Math.PI / 2]} material={tyre}>
            <cylinderGeometry args={[rr, rr, 0.4, 18]} />
          </mesh>
        ))}
      </group>
    );
  const body = CAR_COLS[color % CAR_COLS.length];
  return (
    <group>
      <mesh geometry={box} material={body} scale={[1.8, 0.6, 4.3]} position={[0, 0.62, 0]} castShadow />
      <mesh geometry={box} material={glass} scale={[1.6, 0.5, 2.2]} position={[0, 1.15, -0.15]} castShadow />
      {[-0.82, 0.82].flatMap((x) =>
        [-1.35, 1.35].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.33, z]} rotation={[0, 0, Math.PI / 2]} material={tyre}>
            <cylinderGeometry args={[0.33, 0.33, 0.22, 16]} />
          </mesh>
        )),
      )}
      {[-0.6, 0.6].map((x) => (
        <group key={x}>
          <mesh geometry={box} material={head} scale={[0.35, 0.12, 0.04]} position={[x, 0.68, 2.16]} />
          <mesh geometry={box} material={tail} scale={[0.35, 0.12, 0.04]} position={[x, 0.7, -2.16]} />
        </group>
      ))}
    </group>
  );
}

function Traffic({ spec, perLane = 4, tractor = false }: { spec: Spec; perLane?: number; tractor?: boolean }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const cars = useMemo(() => {
    const out: { lane: Spec["lanes"][number]; off: number; speed: number; color: number }[] = [];
    spec.lanes.forEach((lane, li) => {
      for (let k = 0; k < perLane; k++) out.push({ lane, off: k / perLane + li * 0.13, speed: tractor ? 4 : 9 + ((k * 7 + li * 3) % 6), color: k + li * 2 });
    });
    return out;
  }, [spec, perLane, tractor]);
  useFrame(({ clock }) => {
    head.emissiveIntensity = 0.2 + TOD.n * 6;
    tail.emissiveIntensity = 0.2 + TOD.n * 3;
    cars.forEach((c, i) => {
      const g = refs.current[i];
      if (!g) return;
      g.visible = !(TOD.n > 0.6 && i % 2 === 1);
      const L = c.lane.to - c.lane.from;
      const u = (((clock.elapsedTime * c.speed) / L + c.off) % 1 + 1) % 1;
      const t = c.lane.dir > 0 ? c.lane.from + u * L : c.lane.to - u * L;
      if (c.lane.axis === "x") g.position.set(t, 0, c.lane.at);
      else g.position.set(c.lane.at, 0, t);
      g.rotation.y = c.lane.axis === "x" ? (c.lane.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : c.lane.dir > 0 ? 0 : Math.PI;
    });
  });
  return (
    <group>
      {cars.map((c, i) => (
        <group key={i} ref={(el) => void (refs.current[i] = el)}>
          <Car color={c.color} tractor={tractor} />
        </group>
      ))}
    </group>
  );
}

/* ---------------- Solar street lights along every road (instanced; glow + light-pool, no real lights) ---------------- */
function RoadLamps({ spec, skipNear }: { spec: Spec; skipNear?: Rect }) {
  const parts = {
    pole: useRef<THREE.InstancedMesh>(null),
    arm: useRef<THREE.InstancedMesh>(null),
    head: useRef<THREE.InstancedMesh>(null),
    led: useRef<THREE.InstancedMesh>(null),
    pv: useRef<THREE.InstancedMesh>(null),
    batt: useRef<THREE.InstancedMesh>(null),
    pool: useRef<THREE.InstancedMesh>(null),
  };
  // [x, z, armAngle] — both sides of every road, staggered, the full visible length
  const pts = useMemo(() => {
    const out: [number, number, number][] = [];
    for (const r of spec.roads) {
      const alongX = r.x1 - r.x0 > r.z1 - r.z0;
      const [a, b] = alongX ? [Math.max(r.x0, -220), Math.min(r.x1, 220)] : [Math.max(r.z0, -220), Math.min(r.z1, 220)];
      for (const side of [-1, 1]) {
        for (let t = a + (side > 0 ? 9 : 0); t < b; t += 18) {
          const edge = alongX ? (side < 0 ? r.z0 - 0.7 : r.z1 + 0.7) : side < 0 ? r.x0 - 0.7 : r.x1 + 0.7;
          const x = alongX ? t : edge,
            z = alongX ? edge : t;
          if (inRect(x, z, spec.site, 1) || (skipNear && inRect(x, z, skipNear, 2))) continue;
          if (spec.roads.some((o) => o !== r && inRect(x, z, o, 0.2))) continue; // not in a junction
          // arm points over the road
          const ang = alongX ? (side < 0 ? Math.PI / 2 : -Math.PI / 2) : side < 0 ? 0 : Math.PI;
          out.push([x, z, ang]);
        }
      }
    }
    return out;
  }, [spec, skipNear]);

  const M = useMemo(
    () => ({
      pole: new THREE.MeshStandardMaterial({ color: "#9ea6ae", metalness: 0.85, roughness: 0.35 }),
      head: new THREE.MeshStandardMaterial({ color: "#3a3f46", metalness: 0.6, roughness: 0.35 }),
      led: new THREE.MeshStandardMaterial({ color: "#fff6dc", emissive: new THREE.Color("#ffe7b0"), emissiveIntensity: 0, toneMapped: false }),
      pv: new THREE.MeshStandardMaterial({ color: "#1b2c4a", metalness: 0.4, roughness: 0.25 }),
      batt: new THREE.MeshStandardMaterial({ color: "#e6e9ed", metalness: 0.4, roughness: 0.35 }),
      pool: new THREE.MeshBasicMaterial({ color: "#ffd98a", transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4 }),
    }),
    [],
  );
  const disc = useMemo(() => new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4(),
      v = new THREE.Vector3(),
      sc = new THREE.Vector3(),
      q = new THREE.Quaternion(),
      up = new THREE.Vector3(0, 1, 0);
    const local = (x: number, z: number, ang: number, lx: number, ly: number, lz: number) => {
      const c = Math.cos(ang),
        s2 = Math.sin(ang);
      return v.set(x + lz * s2 + lx * c, ly, z + lz * c - lx * s2);
    };
    pts.forEach(([x, z, ang], i) => {
      q.setFromAxisAngle(up, ang);
      const set = (r: React.RefObject<THREE.InstancedMesh | null>, pos: THREE.Vector3, s3: [number, number, number], extra?: THREE.Quaternion) => {
        m.compose(pos, extra ? q.clone().multiply(extra) : q, sc.set(...s3));
        r.current!.setMatrixAt(i, m);
      };
      set(parts.pole, local(x, z, ang, 0, 2.6, 0), [0.11, 5.2, 0.11]);
      set(parts.arm, local(x, z, ang, 0, 5.05, 0.6), [0.06, 0.06, 1.2]);
      set(parts.head, local(x, z, ang, 0, 4.98, 1.25), [0.3, 0.09, 0.7]);
      set(parts.led, local(x, z, ang, 0, 4.92, 1.25), [0.24, 0.02, 0.6]);
      set(parts.pv, local(x, z, ang, 0, 5.55, -0.1), [0.75, 0.04, 1.2], new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.4));
      set(parts.batt, local(x, z, ang, 0, 3.3, -0.12), [0.24, 0.42, 0.14]);
      set(parts.pool, local(x, z, ang, 0, 0.065, 1.9), [3.6, 1, 3.6]);
    });
    Object.values(parts).forEach((r) => r.current && (r.current.instanceMatrix.needsUpdate = true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pts]);

  useFrame(() => {
    M.led.emissiveIntensity = 0.1 + TOD.n * 9;
    M.pool.opacity = TOD.n * 0.32;
  });
  const n = pts.length;
  return (
    <group>
      <instancedMesh frustumCulled={false} ref={parts.pole} args={[box, M.pole, n]} />
      <instancedMesh frustumCulled={false} ref={parts.arm} args={[box, M.pole, n]} />
      <instancedMesh frustumCulled={false} ref={parts.head} args={[box, M.head, n]} />
      <instancedMesh frustumCulled={false} ref={parts.led} args={[box, M.led, n]} />
      <instancedMesh frustumCulled={false} ref={parts.pv} args={[box, M.pv, n]} />
      <instancedMesh frustumCulled={false} ref={parts.batt} args={[box, M.batt, n]} />
      <instancedMesh frustumCulled={false} ref={parts.pool} args={[disc, M.pool, n]} renderOrder={1} />
    </group>
  );
}

/* ---------------- Sky life: drifting clouds & circling birds ---------------- */
function Clouds() {
  const g = useRef<THREE.Group>(null);
  const puffs = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: 14 }, () => ({ x: (r() - 0.5) * 600, y: 70 + r() * 40, z: -150 - r() * 250, s: 8 + r() * 10 }));
  }, []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: 0.92 }), []);
  useFrame((_, dt) => {
    if (!g.current) return;
    mat.opacity = 0.92 - TOD.n * 0.7;
    g.current.children.forEach((c) => {
      c.position.x += dt * 2.5;
      if (c.position.x > 320) c.position.x = -320;
    });
  });
  return (
    <group ref={g}>
      {puffs.map((p, i) => (
        <group key={i} position={[p.x, p.y, p.z]} scale={p.s}>
          {[[0, 0, 0, 1], [1, 0.2, 0, 0.8], [-1, 0.1, 0.2, 0.75], [0.4, 0.5, -0.2, 0.7]].map(([x, y, z, r], k) => (
            <mesh key={k} position={[x, y, z]} material={mat}>
              <sphereGeometry args={[r, 10, 8]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Birds() {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#2b2b2b", side: THREE.DoubleSide }), []);
  const birds = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ r: 25 + i * 4, h: 28 + (i % 3) * 5, sp: 0.15 + (i % 4) * 0.03, ph: i * 0.7 })), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    birds.forEach((b, i) => {
      const g = refs.current[i];
      if (!g) return;
      const a = t * b.sp + b.ph;
      g.position.set(Math.cos(a) * b.r, b.h + Math.sin(t + i) * 1.5, Math.sin(a) * b.r - 20);
      g.rotation.y = -a;
      const flap = Math.sin(t * 9 + i) * 0.6;
      (g.children[0] as THREE.Mesh).rotation.z = flap;
      (g.children[1] as THREE.Mesh).rotation.z = -flap;
      g.visible = TOD.n < 0.6;
    });
  });
  return (
    <group>
      {birds.map((_, i) => (
        <group key={i} ref={(el) => void (refs.current[i] = el)}>
          <mesh material={mat} position={[-0.35, 0, 0]}>
            <planeGeometry args={[0.7, 0.18]} />
          </mesh>
          <mesh material={mat} position={[0.35, 0, 0]}>
            <planeGeometry args={[0.7, 0.18]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------------- Rural extras: patchwork fields, village huts, pond ---------------- */
function Patchwork({ spec }: { spec: Spec }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cells = useMemo(() => {
    const r = rng(5);
    const out: { x: number; z: number; w: number; d: number; c: string }[] = [];
    const crops = ["#6f9a44", "#9cae4e", "#c7b35a", "#5f8a3a", "#a7c25c", "#8a6f45", "#b9c46a"];
    for (let x = -200; x < 200; x += 26)
      for (let z = -200; z < 200; z += 26) {
        const w = 22 + r() * 3,
          d = 22 + r() * 3;
        if (inRect(x, z, spec.site, 8) || onRoad(x, z, spec, 14) || r() < 0.15) continue;
        out.push({ x, z, w, d, c: crops[Math.floor(r() * crops.length)] });
      }
    return out;
  }, [spec]);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 1 }), []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      col = new THREE.Color();
    cells.forEach((c, i) => {
      ref.current!.setMatrixAt(i, m.compose(new THREE.Vector3(c.x, 0.02, c.z), q, new THREE.Vector3(c.w, 0.12, c.d)));
      ref.current!.setColorAt(i, col.set(c.c));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [cells]);
  useFrame(() => mat.color.setRGB(1, 1, 1).lerp(new THREE.Color("#3a4560"), TOD.n * 0.85));
  return <instancedMesh frustumCulled={false} ref={ref} args={[box, mat, cells.length]} receiveShadow />;
}

function Village({ at }: { at: [number, number] }) {
  const huts = useMemo(() => {
    const r = rng(3);
    return Array.from({ length: 14 }, () => ({ x: at[0] + (r() - 0.5) * 40, z: at[1] + (r() - 0.5) * 30, s: 0.8 + r() * 0.5 }));
  }, [at]);
  const wall = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9c2a0", roughness: 1 }), []);
  const roof = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8a4b30", roughness: 0.9 }), []);
  return (
    <group>
      {huts.map((h, i) => (
        <group key={i} position={[h.x, 0, h.z]} scale={h.s}>
          <mesh geometry={box} material={wall} scale={[4, 2.6, 3.4]} position={[0, 1.3, 0]} castShadow />
          <mesh position={[0, 3.3, 0]} rotation={[0, 0, Math.PI / 2]} material={roof} castShadow>
            <cylinderGeometry args={[1.5, 1.5, 4.4, 3]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Pond({ at, r = 18 }: { at: [number, number]; r?: number }) {
  return (
    <group position={[at[0], 0.05, at[1]]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[r + 1.5, 40]} />
        <meshStandardMaterial color="#9c8f6e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[r, 40]} />
        <meshPhysicalMaterial color="#3d8fae" roughness={0.05} metalness={0.2} clearcoat={1} />
      </mesh>
    </group>
  );
}

/* ---------------- The world per biome ---------------- */
export default function World({ biome }: { biome: Biome }) {
  const spec = SPECS[biome];
  const small = typeof window !== "undefined" && window.innerWidth < 768;
  const k = small ? 0.5 : 1;
  const town = useMemo(() => {
    if (biome === "farm") return [];
    if (biome === "commercial")
      return [
        ...townAlongRoads(spec, 21, { n: Math.round(40 * k), minH: 12, maxH: 42, size: [12, 10], spacing: 26, setback: 6 }),
        ...townAlongRoads(spec, 22, { n: Math.round(20 * k), minH: 6, maxH: 12, size: [9, 6], spacing: 18, setback: 30 }),
      ];
    return [
      ...townAlongRoads(spec, 31, { n: Math.round(60 * k), minH: 3.4, maxH: 7.2, size: [8, 5], spacing: 15, setback: 6 }),
      ...townAlongRoads(spec, 32, { n: Math.round(10 * k), minH: 18, maxH: 34, size: [16, 6], spacing: 60, setback: 40 }),
    ];
  }, [biome, spec, k]);

  return (
    <group>
      <Terrain spec={spec} />
      <Hills />
      <Roads spec={spec} dirt={biome === "farm"} />
      {biome === "farm" && (
        <>
          <Patchwork spec={spec} />
          <Village at={[-80, 55]} />
          <Village at={[90, -90]} />
          <Pond at={[55, -60]} />
        </>
      )}
      {biome === "villa" && <Pond at={[70, -80]} r={22} />}
      {town.length > 0 && <Buildings list={town} />}
      <Forest spec={spec} count={Math.round((biome === "farm" ? 260 : 220) * k)} seed={biome.length * 13} />
      <RoadLamps spec={spec} skipNear={biome === "street" ? { x0: -6, z0: -45, x1: 6, z1: 3 } : undefined} />
      <Traffic spec={spec} perLane={biome === "farm" ? 1 : biome === "commercial" ? 5 : 3} tractor={biome === "farm"} />
      <Clouds />
      <Birds />
    </group>
  );
}
