"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { CeilingFan, InteriorLight, Sofa, TV } from "./people";
import * as THREE from "three";

type G = ThreeElements["group"];
type V3 = [number, number, number];

/* Shared "time of day": 0 = full day, 1 = full night. Written by the scene's day cycle every frame. */
export const TOD = { n: 0 };

const box = new THREE.BoxGeometry(1, 1, 1);
const M = {
  render: new THREE.MeshStandardMaterial({ color: "#f3f1ec", roughness: 0.85 }),
  concrete: new THREE.MeshStandardMaterial({ color: "#c9c6bf", roughness: 0.9 }),
  stone: new THREE.MeshStandardMaterial({ color: "#d9d2c4", roughness: 0.8 }),
  teak: new THREE.MeshStandardMaterial({ color: "#8a5a36", roughness: 0.62 }),
  black: new THREE.MeshStandardMaterial({ color: "#1b1d20", metalness: 0.6, roughness: 0.35 }),
  lawn: new THREE.MeshStandardMaterial({ color: "#6f9a4a", roughness: 1 }),
  drive: new THREE.MeshStandardMaterial({ color: "#8f8a82", roughness: 0.95 }),
  railing: new THREE.MeshStandardMaterial({ color: "#cfe3ee", roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35, depthWrite: false }),
  water: new THREE.MeshStandardMaterial({ color: "#3fb6d9", roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.72, depthWrite: false }),
  poolTile: new THREE.MeshStandardMaterial({ color: "#7fd1e6", roughness: 0.4 }),
  car: new THREE.MeshPhysicalMaterial({ color: "#1f2a36", metalness: 0.7, roughness: 0.25, clearcoat: 1 }),
  trunk: new THREE.MeshStandardMaterial({ color: "#5d4734", roughness: 1 }),
  hay: new THREE.MeshStandardMaterial({ color: "#c9a95a", roughness: 1 }),
  tileRoof: new THREE.MeshStandardMaterial({ color: "#9c4a33", roughness: 0.8 }),
  path: new THREE.MeshStandardMaterial({ color: "#b9a585", roughness: 1 }),
  clearGlass: new THREE.MeshStandardMaterial({ color: "#9fb6c4", roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.22, depthWrite: false }),
  // (railing glass below is also transparent → depthWrite off to avoid sorting flicker)
  floorWood: new THREE.MeshStandardMaterial({ color: "#b98d62", roughness: 0.6 }),
  curtain: new THREE.MeshPhysicalMaterial({ color: "#5a7489", metalness: 0.4, roughness: 0.08, clearcoat: 1 }),
};
// Night-glow materials: intensity follows TOD.n (see useNightGlow).
const GLOW = {
  window: new THREE.MeshStandardMaterial({ color: "#1a242e", roughness: 0.08, metalness: 0.65, envMapIntensity: 1.2, emissive: new THREE.Color("#ffc977"), emissiveIntensity: 0 }),
  lamp: new THREE.MeshStandardMaterial({ color: "#fff3d6", emissive: new THREE.Color("#ffd78f"), emissiveIntensity: 0, toneMapped: false }),
  pool: new THREE.MeshStandardMaterial({ color: "#5fc8e6", emissive: new THREE.Color("#38d2ff"), emissiveIntensity: 0, toneMapped: false }),
};
const LEAVES = ["#3f6f2f", "#4d7f36", "#5a8c3c", "#36602a", "#6b9a45"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 }));

/** Call once per scene: ramps all night-glow materials with the time of day. */
export function useNightGlow() {
  useFrame(() => {
    const n = TOD.n;
    GLOW.window.emissiveIntensity = n * 1.6;
    GLOW.lamp.emissiveIntensity = n * 6;
    GLOW.pool.emissiveIntensity = n * 2.5;
  });
}

function B({ s, p, m, r }: { s: V3; p: V3; m: THREE.Material; r?: V3 }) {
  return <mesh geometry={box} material={m} scale={s} position={p} rotation={r} castShadow receiveShadow />;
}
// Box from min/max corners (easier to read for architecture).
function BX({ a, b, m }: { a: V3; b: V3; m: THREE.Material }) {
  return <B s={[b[0] - a[0], b[1] - a[1], b[2] - a[2]]} p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} m={m} />;
}

/** Night light that fades in with TOD (one per important spot only — lights are expensive). */
function NightLight({ p, color = "#ffd28a", max = 8, distance = 9 }: { p: V3; color?: string; max?: number; distance?: number }) {
  const l = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (l.current) l.current.intensity = TOD.n * max;
  });
  return <pointLight ref={l} position={p} color={color} distance={distance} decay={1.6} intensity={0} />;
}

/* ---------------- Trees & planting ---------------- */
export function RealTree({ s = 1, seed = 1, ...props }: { s?: number; seed?: number } & G) {
  const blobs = useMemo(() => {
    let x = seed * 9301 + 49297;
    const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 7 }, () => ({
      p: [(rnd() - 0.5) * 2.2, 3.1 + rnd() * 1.6, (rnd() - 0.5) * 2.2] as V3,
      r: 0.9 + rnd() * 0.8,
      m: LEAVES[Math.floor(rnd() * LEAVES.length)],
    }));
  }, [seed]);
  return (
    <group {...props} scale={s}>
      <mesh position={[0, 1.5, 0]} castShadow material={M.trunk}>
        <cylinderGeometry args={[0.14, 0.24, 3, 10]} />
      </mesh>
      {[0.6, -0.5].map((a, i) => (
        <mesh key={i} position={[a * 0.5, 2.7, 0]} rotation={[0, 0, a]} castShadow material={M.trunk}>
          <cylinderGeometry args={[0.06, 0.1, 1.4, 8]} />
        </mesh>
      ))}
      {blobs.map((b, i) => (
        <mesh key={i} position={b.p} castShadow material={b.m}>
          <icosahedronGeometry args={[b.r, 2]} />
        </mesh>
      ))}
    </group>
  );
}

export function Palm({ s = 1, ...props }: { s?: number } & G) {
  const leaf = LEAVES[1];
  return (
    <group {...props} scale={s}>
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[Math.sin(i * 0.18) * 0.25, 0.4 + i * 0.6, 0]} rotation={[0, 0, -0.05]} castShadow material={M.trunk}>
          <cylinderGeometry args={[0.13 - i * 0.006, 0.15 - i * 0.006, 0.62, 10]} />
        </mesh>
      ))}
      {/* drooping fronds: long flattened cones radiating from the crown */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <group key={i} position={[0.45, 4.9, 0]} rotation={[0, a, 0]}>
            <mesh position={[1.05, -0.25, 0]} rotation={[0, 0, -Math.PI / 2 - 0.35]} scale={[1, 1, 0.12]} castShadow material={leaf}>
              <coneGeometry args={[0.32, 2.3, 6]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Shrub({ s = 1, ...props }: { s?: number } & G) {
  return (
    <group {...props} scale={s}>
      {[[0, 0.35, 0, 0.5], [0.35, 0.3, 0.15, 0.38], [-0.3, 0.28, -0.1, 0.36]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow material={LEAVES[(i + 2) % 5]}>
          <icosahedronGeometry args={[r, 1]} />
        </mesh>
      ))}
    </group>
  );
}

function Bollard({ p }: { p: V3 }) {
  return (
    <group position={p}>
      <B s={[0.12, 0.7, 0.12]} p={[0, 0.35, 0]} m={M.black} />
      <mesh position={[0, 0.66, 0]} geometry={box} scale={[0.13, 0.08, 0.13]} material={GLOW.lamp} />
    </group>
  );
}

/* ---------------- Luxury villa: 12 x 10 ground floor, roof at 6.2, front wall z = +5 ----------------
   Left part of the ground-floor front (x -6…-1.4) stays a solid wall for the inverter corner. */
export function LuxuryVilla({ terrace = true, ...props }: { terrace?: boolean } & G) {
  useNightGlow();
  const mullions = (x0: number, x1: number, y0: number, y1: number, z: number, n: number) =>
    Array.from({ length: n + 1 }, (_, i) => <B key={`${x0}${y0}${i}`} s={[0.05, y1 - y0, 0.06]} p={[x0 + ((x1 - x0) * i) / n, (y0 + y1) / 2, z]} m={M.black} />);
  return (
    <group {...props}>
      {/* ground floor: solid left wing + open-plan living room behind clear glass (right) */}
      <BX a={[-6, 0, -5]} b={[-1.2, 3.1, 5]} m={M.render} />
      <BX a={[-1.2, 0, -5]} b={[6, 3.1, 0.9]} m={M.render} />
      <BX a={[-1.2, 0, 0.9]} b={[6, 0.12, 5]} m={M.floorWood} />
      <BX a={[5.85, 0.12, 0.9]} b={[6, 3.1, 5]} m={M.render} />
      <BX a={[-1.2, 0.15, 5.0]} b={[5.6, 2.95, 5.02]} m={M.clearGlass} />
      {/* living room with TV — all running on solar */}
      <TV position={[2.2, 1.55, 0.95]} />
      <Sofa position={[2.2, 0.12, 3.5]} rotation={[0, Math.PI, 0]} />
      <CeilingFan position={[2.2, 2.75, 3]} />
      <InteriorLight p={[2.2, 2.6, 3]} />
      {mullions(-1.2, 5.6, 0.15, 2.95, 5.05, 5)}
      <BX a={[-6, 0, 4.98]} b={[-4.7, 3.1, 5.06]} m={M.teak} />
      {/* side glazing */}
      <BX a={[6.02, 0.3, -3.5]} b={[6.05, 2.8, 0.8]} m={GLOW.window} />
      {/* floor slab with deep overhang */}
      <BX a={[-6.4, 3.1, -5.3]} b={[7.4, 3.35, 5.7]} m={M.render} />
      {/* upper floor: cantilevers to the right */}
      <BX a={[-4, 3.35, -5]} b={[7, 6.2, 5]} m={M.render} />
      <BX a={[0.2, 3.55, 5.02]} b={[6.8, 6.0, 5.05]} m={GLOW.window} />
      {mullions(0.2, 6.8, 3.55, 6.0, 5.05, 4)}
      <BX a={[-4, 3.35, 4.98]} b={[0.2, 6.2, 5.06]} m={M.teak} />
      {/* glass balcony rail on the overhang */}
      <BX a={[0, 3.35, 5.62]} b={[7.3, 4.35, 5.66]} m={M.railing} />
      {/* roof slab + glass railing */}
      <BX a={[-4.2, 6.2, -5.2]} b={[7.2, 6.4, 5.2]} m={M.render} />
      <BX a={[-4.15, 6.4, 5.08]} b={[7.15, 7.4, 5.12]} m={M.railing} />
      <BX a={[-4.15, 6.4, -5.12]} b={[7.15, 7.4, -5.08]} m={M.railing} />
      <BX a={[7.08, 6.4, -5.1]} b={[7.12, 7.4, 5.1]} m={M.railing} />
      {/* ground-floor roof terrace (left) with pergola */}
      {terrace && (
        <>
          <BX a={[-6, 3.35, 4.9]} b={[-4, 4.35, 4.95]} m={M.railing} />
          {[-5.8, -4.2].flatMap((x) => [-4.6, 4.6].map((z) => <B key={`${x}${z}`} s={[0.1, 2.4, 0.1]} p={[x, 4.55, z]} m={M.black} />))}
          {Array.from({ length: 9 }, (_, i) => (
            <B key={i} s={[2, 0.08, 0.12]} p={[-5, 5.78, -4.6 + i * 1.15]} m={M.teak} />
          ))}
        </>
      )}
      {/* grounds: deck, pool, lawn, driveway, boundary wall */}
      <BX a={[-7, 0, 5]} b={[8, 0.13, 13]} m={M.stone} />
      {/* pool: lit basin floor, tiled rim, water surface — no overlapping solids */}
      {/* sits on the deck (deck top 0.13): lit basin, tiled rim, water — no overlapping solids */}
      <BX a={[0.7, 0.13, 7.4]} b={[6.3, 0.15, 10.8]} m={GLOW.pool} />
      <BX a={[0.5, 0.13, 7.2]} b={[6.5, 0.27, 7.4]} m={M.poolTile} />
      <BX a={[0.5, 0.13, 10.8]} b={[6.5, 0.27, 11]} m={M.poolTile} />
      <BX a={[0.5, 0.13, 7.4]} b={[0.7, 0.27, 10.8]} m={M.poolTile} />
      <BX a={[6.3, 0.13, 7.4]} b={[6.5, 0.27, 10.8]} m={M.poolTile} />
      <BX a={[0.7, 0.15, 7.4]} b={[6.3, 0.24, 10.8]} m={M.water} />
      <BX a={[-14, -0.02, -12]} b={[14, 0.07, 17]} m={M.lawn} />
      <BX a={[-6.8, 0.0, 13]} b={[-3, 0.1, 17]} m={M.drive} />
      {[[-14, 14], [14, 14]].map(([x], i) => (
        <BX key={i} a={[x - 0.15, 0, -12]} b={[x + 0.15, 1.6, 17]} m={M.render} />
      ))}
      <BX a={[-14, 0, 16.85]} b={[-7.2, 1.6, 17.15]} m={M.render} />
      <BX a={[-2.6, 0, 16.85]} b={[14, 1.6, 17.15]} m={M.render} />
      {[-7.2, -2.6].map((x) => (
        <group key={x}>
          <BX a={[x - 0.3, 0, 16.7]} b={[x + 0.3, 2.2, 17.3]} m={M.concrete} />
          <mesh position={[x, 2.3, 17]} geometry={box} scale={[0.35, 0.16, 0.35]} material={GLOW.lamp} />
        </group>
      ))}
      {/* car on the driveway */}
      <group position={[-4.9, 0.1, 14.6]}>
        <B s={[1.9, 0.6, 4.4]} p={[0, 0.55, 0]} m={M.car} />
        <B s={[1.7, 0.5, 2.3]} p={[0, 1.05, -0.2]} m={GLOW.window} />
        {[-0.85, 0.85].flatMap((x) =>
          [-1.4, 1.4].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.32, z]} rotation={[0, 0, Math.PI / 2]} material={M.black}>
              <cylinderGeometry args={[0.32, 0.32, 0.22, 20]} />
            </mesh>
          )),
        )}
      </group>
      {/* landscaping */}
      <Palm position={[7.6, 0, 8]} s={1.05} />
      <Palm position={[-0.4, 0, 12.2]} s={0.9} />
      <Palm position={[11.5, 0, 2]} s={1.1} />
      {[[-1.2, 0, 6.2], [7.2, 0, 11.8], [-6.5, 0, 6.6], [9.5, 0, 6.5], [-9, 0, 12]].map((p, i) => (
        <Shrub key={i} position={p as V3} s={1.1} />
      ))}
      {[[-1.8, 0, 12.6], [7.8, 0, 12.6], [-1.8, 0, 6.0], [8.6, 0, 5.6], [-7, 0, 12.8]].map((p, i) => (
        <Bollard key={i} p={p as V3} />
      ))}
      <NightLight p={[3.5, 1.2, 9]} color="#5fd8ff" max={6} />
      <NightLight p={[2.5, 2.5, 6.4]} max={10} distance={11} />
      <NightLight p={[3.5, 5.4, 6.2]} max={7} />
    </group>
  );
}

/** Small stainless overhead tank on a stand (for the water heater's cold-water supply). */
export function OverheadTank(props: G) {
  return (
    <group {...props}>
      {[[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([x, z]) => (
        <B key={`${x}${z}`} s={[0.07, 1.4, 0.07]} p={[x, 0.7, z]} m={M.black} />
      ))}
      <mesh position={[0, 1.95, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.62, 1.1, 32]} />
        <meshPhysicalMaterial color="#e5e8ea" metalness={0.85} roughness={0.22} clearcoat={1} />
      </mesh>
    </group>
  );
}

/** Small ground-level plant room (inverters, DBs) — front face at local z = +1.5. */
export function UtilityRoom(props: G) {
  return (
    <group {...props}>
      <BX a={[-2, 0, -1.5]} b={[2, 3, 1.5]} m={M.render} />
      <BX a={[-2.2, 3, -1.7]} b={[2.2, 3.2, 1.9]} m={M.concrete} />
      <BX a={[-2.4, 0, -1.7]} b={[2.4, 0.12, 2.6]} m={M.concrete} />
    </group>
  );
}

/* ---------------- Premium office block: 22 x 16, 3 floors, roof at 9.3 ---------------- */
export function OfficeBlock(props: G) {
  useNightGlow();
  return (
    <group {...props}>
      <BX a={[-11, 0, -8]} b={[11, 9.3, 8]} m={M.concrete} />
      {[0, 1, 2].map((f) => (
        <group key={f}>
          <BX a={[-10.6, 0.4 + f * 3.1, 8.02]} b={[10.6, 2.9 + f * 3.1, 8.05]} m={GLOW.window} />
          <BX a={[11.02, 0.4 + f * 3.1, -7.6]} b={[11.05, 2.9 + f * 3.1, 7.6]} m={GLOW.window} />
          {Array.from({ length: 12 }, (_, i) => (
            <B key={i} s={[0.08, 2.5, 0.08]} p={[-10.6 + i * 1.93, 1.65 + f * 3.1, 8.06]} m={M.black} />
          ))}
        </group>
      ))}
      <BX a={[-11.1, 9.3, -8.1]} b={[11.1, 10.2, -7.8]} m={M.concrete} />
      <BX a={[-11.1, 9.3, 7.8]} b={[11.1, 10.2, 8.1]} m={M.concrete} />
      <BX a={[-11.1, 9.3, -8.1]} b={[-10.8, 10.2, 8.1]} m={M.concrete} />
      <BX a={[10.8, 9.3, -8.1]} b={[11.1, 10.2, 8.1]} m={M.concrete} />
      <BX a={[-14, 0, 8]} b={[14, 0.1, 15]} m={M.stone} />
      {[-8, -3, 3, 8].map((x) => (
        <group key={x}>
          <BX a={[x - 0.8, 0.1, 11]} b={[x + 0.8, 0.6, 12.6]} m={M.concrete} />
          <Shrub position={[x, 0.6, 11.8]} s={1.2} />
        </group>
      ))}
      <Palm position={[-12.5, 0, 12]} />
      <Palm position={[12.5, 0, 12]} />
      <NightLight p={[0, 3, 10]} max={12} distance={14} />
    </group>
  );
}

/* ---------------- Farm extras ---------------- */
export function FarmHouse(props: G) {
  useNightGlow();
  return (
    <group {...props}>
      <BX a={[-3, 0, -2.2]} b={[3, 2.8, 2.2]} m={M.render} />
      <mesh position={[0, 3.55, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1]} castShadow material={M.tileRoof}>
        <cylinderGeometry args={[1.6, 1.6, 6.6, 3, 1]} />
      </mesh>
      <BX a={[-0.6, 0, 2.18]} b={[0.6, 2.1, 2.22]} m={M.teak} />
      {[-2, 2].map((x) => (
        <BX key={x} a={[x - 0.55, 1.0, 2.18]} b={[x + 0.55, 2.0, 2.22]} m={GLOW.window} />
      ))}
      <NightLight p={[0, 2.3, 3]} max={6} />
    </group>
  );
}

export function HayStack(props: G) {
  return (
    <group {...props}>
      <mesh position={[0, 0.9, 0]} castShadow material={M.hay}>
        <cylinderGeometry args={[1.1, 1.3, 1.8, 20]} />
      </mesh>
      <mesh position={[0, 2.0, 0]} castShadow material={M.hay}>
        <coneGeometry args={[1.15, 1.0, 20]} />
      </mesh>
    </group>
  );
}

export function FarmFence({ from, to }: { from: V3; to: V3 }) {
  const n = Math.max(2, Math.round(Math.hypot(to[0] - from[0], to[2] - from[2]) / 2.5));
  const len = Math.hypot(to[0] - from[0], to[2] - from[2]);
  const ang = Math.atan2(to[2] - from[2], to[0] - from[0]);
  return (
    <group>
      {Array.from({ length: n + 1 }, (_, i) => (
        <B key={i} s={[0.12, 1.2, 0.12]} p={[from[0] + ((to[0] - from[0]) * i) / n, 0.6, from[2] + ((to[2] - from[2]) * i) / n]} m={M.trunk} />
      ))}
      {[0.5, 1.0].map((y) => (
        <B key={y} s={[len, 0.06, 0.04]} p={[(from[0] + to[0]) / 2, y, (from[2] + to[2]) / 2]} m={M.trunk} r={[0, -ang, 0]} />
      ))}
    </group>
  );
}

export function DirtPath({ a, b }: { a: V3; b: V3 }) {
  return <BX a={a} b={b} m={M.path} />;
}

/* ---------------- Street furniture ---------------- */
export function StreetScape(props: G) {
  return (
    <group {...props}>
      {[-1, 1].map((sd) => (
        <group key={sd}>
          <BX a={[sd * 3.5 - (sd > 0 ? 0 : 0.25), 0, -48]} b={[sd * 3.5 + (sd > 0 ? 0.25 : 0), 0.18, 10]} m={M.concrete} />
          <BX a={[sd > 0 ? 3.75 : -6.5, 0, -48]} b={[sd > 0 ? 6.5 : -3.75, 0.16, 10]} m={M.stone} />
          <BX a={[sd > 0 ? 6.5 : -16, 0, -48]} b={[sd > 0 ? 16 : -6.5, 0.05, 10]} m={M.lawn} />
        </group>
      ))}
    </group>
  );
}
