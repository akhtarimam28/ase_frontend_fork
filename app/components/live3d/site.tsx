"use client";

import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { BatteryStack, useCellTexture } from "./parts";

type G = ThreeElements["group"];
const PW = 2.28; // module long side (m)
const PH = 1.13; // module short side (m)

const mat = {
  plaster: new THREE.MeshStandardMaterial({ color: "#efe6d6", roughness: 0.92 }),
  plaster2: new THREE.MeshStandardMaterial({ color: "#e8d9c2", roughness: 0.92 }),
  trim: new THREE.MeshStandardMaterial({ color: "#c8553d", roughness: 0.8 }),
  slab: new THREE.MeshStandardMaterial({ color: "#bdb8ae", roughness: 0.95 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#26323f", roughness: 0.08, metalness: 0.2, clearcoat: 1 }),
  gi: new THREE.MeshStandardMaterial({ color: "#aeb6bf", metalness: 0.85, roughness: 0.42 }),
  concrete: new THREE.MeshStandardMaterial({ color: "#9b978f", roughness: 1 }),
  frame: new THREE.MeshStandardMaterial({ color: "#c9ced6", metalness: 0.95, roughness: 0.28 }),
  conduit: new THREE.MeshStandardMaterial({ color: "#e7e7e2", roughness: 0.6 }),
  db: new THREE.MeshStandardMaterial({ color: "#d7dadd", metalness: 0.3, roughness: 0.45 }),
  tank: new THREE.MeshStandardMaterial({ color: "#f2c12e", roughness: 0.55 }),
  tankBlack: new THREE.MeshStandardMaterial({ color: "#1d1f22", roughness: 0.6 }),
  door: new THREE.MeshStandardMaterial({ color: "#6b4a33", roughness: 0.7 }),
  sheet: new THREE.MeshStandardMaterial({ color: "#c9d1d8", metalness: 0.75, roughness: 0.38 }),
  leaf: new THREE.MeshStandardMaterial({ color: "#4f7a3a", roughness: 1 }),
  bark: new THREE.MeshStandardMaterial({ color: "#5a4632", roughness: 1 }),
  fence: new THREE.MeshStandardMaterial({ color: "#8d959c", metalness: 0.7, roughness: 0.5, transparent: true, opacity: 0.55 }),
};
const box = new THREE.BoxGeometry(1, 1, 1);

function B({ s, p, m, r }: { s: [number, number, number]; p: [number, number, number]; m: THREE.Material; r?: [number, number, number] }) {
  return <mesh geometry={box} material={m} scale={s} position={p} rotation={r} castShadow receiveShadow />;
}

/* ---------- One continuous elevated table: every module on a single sloped GI structure ---------- */
export function PanelArray({
  cols = 4,
  rowsHigh = 4,
  tilt = 0.3,
  legFront = 1.3,
  pedestals = true,
  ...props
}: { cols?: number; rowsHigh?: number; tilt?: number; legFront?: number; pedestals?: boolean } & G) {
  const tex = useCellTexture();
  const lam = useRef<THREE.InstancedMesh>(null);
  const legs = useRef<THREE.InstancedMesh>(null);
  const beams = useRef<THREE.InstancedMesh>(null);
  const peds = useRef<THREE.InstancedMesh>(null);
  // Modules in landscape: long side across (x), short side up the slope.
  const depth = rowsHigh * (PH + 0.02);
  const width = cols * (PW + 0.02);
  const rise = Math.sin(tilt) * depth;
  const yc = legFront + rise / 2;
  const legXs = Array.from({ length: cols + 1 }, (_, i) => -width / 2 + 0.15 + (i * (width - 0.3)) / cols);
  const legAlong = [depth / 2 - 0.35, 0, -depth / 2 + 0.35]; // front, middle, back (local slope coordinate, + = front/down)
  const at = (along: number) => ({ y: yc - along * Math.sin(tilt), z: along * Math.cos(tilt) });

  const lamMats = useMemo(() => {
    const top = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.2, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4 });
    const back = new THREE.MeshStandardMaterial({ color: "#2b3a52", roughness: 0.4 });
    return [mat.frame, mat.frame, top, back, mat.frame, mat.frame];
  }, [tex]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, 0, 0)),
      q0 = new THREE.Quaternion(),
      v = new THREE.Vector3(),
      sc = new THREE.Vector3();
    let k = 0;
    for (let r = 0; r < rowsHigh; r++)
      for (let c = 0; c < cols; c++) {
        const p = at((r + 0.5) * (PH + 0.02) - depth / 2);
        m.compose(v.set(-width / 2 + (c + 0.5) * (PW + 0.02), p.y + 0.06, p.z), q, sc.set(PW, 0.035, PH));
        lam.current!.setMatrixAt(k++, m);
      }
    lam.current!.instanceMatrix.needsUpdate = true;
    let l = 0,
      pd = 0,
      bm = 0;
    for (const x of legXs)
      for (const a of legAlong) {
        const p = at(a);
        m.compose(v.set(x, (p.y - 0.06) / 2, p.z), q0, sc.set(0.07, p.y - 0.06, 0.07));
        legs.current!.setMatrixAt(l++, m);
        if (peds.current) {
          m.compose(v.set(x, 0.12, p.z), q0, sc.set(0.34, 0.24, 0.34));
          peds.current.setMatrixAt(pd++, m);
        }
      }
    // long purlins across every leg line + rafters up the slope at every leg column
    for (const a of legAlong) {
      const p = at(a);
      m.compose(v.set(0, p.y - 0.03, p.z), q, sc.set(width + 0.1, 0.06, 0.06));
      beams.current!.setMatrixAt(bm++, m);
    }
    for (const x of legXs) {
      const p = at(0);
      m.compose(v.set(x, p.y - 0.07, p.z), q, sc.set(0.06, 0.06, depth));
      beams.current!.setMatrixAt(bm++, m);
    }
    legs.current!.instanceMatrix.needsUpdate = true;
    beams.current!.instanceMatrix.needsUpdate = true;
    if (peds.current) peds.current.instanceMatrix.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cols, rowsHigh, tilt, legFront]);

  const nLegs = legXs.length * legAlong.length;
  return (
    <group {...props}>
      <instancedMesh frustumCulled={false} ref={lam} args={[box, lamMats, rowsHigh * cols]} castShadow receiveShadow />
      <instancedMesh frustumCulled={false} ref={beams} args={[box, mat.gi, legAlong.length + legXs.length]} castShadow />
      <instancedMesh frustumCulled={false} ref={legs} args={[box, mat.gi, nLegs]} castShadow />
      {pedestals && <instancedMesh frustumCulled={false} ref={peds} args={[box, mat.concrete, nLegs]} castShadow receiveShadow />}
    </group>
  );
}

/* ---------- 2-storey Indian RCC house with flat roof, parapet, stair room, yellow tank ---------- */
export function IndianHouse({ w = 10, d = 8, floors = 2, skip = [], children, ...props }: { w?: number; d?: number; floors?: number; skip?: string[]; children?: ReactNode } & G) {
  const fh = 3.1;
  const H = floors * fh;
  const windows: ReactNode[] = [];
  for (let f = 0; f < floors; f++)
    for (let i = 0; i < 3; i++) {
      if (skip.includes(`${f}-${i}`)) continue;
      const x = -w / 2 + (w / 4) * (i + 1);
      const y = f * fh + 1.6;
      windows.push(
        <group key={`${f}-${i}`}>
          <B s={[1.4, 1.3, 0.08]} p={[x, y, d / 2 + 0.01]} m={mat.glass} />
          <B s={[1.7, 0.12, 0.35]} p={[x, y + 0.8, d / 2 + 0.15]} m={mat.slab} />
        </group>,
      );
    }
  return (
    <group {...props}>
      <B s={[w, H, d]} p={[0, H / 2, 0]} m={mat.plaster} />
      {/* floor bands */}
      {Array.from({ length: floors }, (_, f) => (
        <B key={f} s={[w + 0.2, 0.22, d + 0.2]} p={[0, (f + 1) * fh, 0]} m={mat.slab} />
      ))}
      {windows}
      <B s={[1.2, 2.2, 0.08]} p={[w / 2 - 1.4, 1.1, d / 2 + 0.01]} m={mat.door} />
      {/* parapet */}
      <B s={[w, 0.9, 0.2]} p={[0, H + 0.55, d / 2 - 0.1]} m={mat.plaster2} />
      <B s={[w, 0.9, 0.2]} p={[0, H + 0.55, -d / 2 + 0.1]} m={mat.plaster2} />
      <B s={[0.2, 0.9, d]} p={[w / 2 - 0.1, H + 0.55, 0]} m={mat.plaster2} />
      <B s={[0.2, 0.9, d]} p={[-w / 2 + 0.1, H + 0.55, 0]} m={mat.plaster2} />
      {/* coping strip along the parapet top */}
      <B s={[w + 0.08, 0.08, 0.28]} p={[0, H + 1.04, d / 2 - 0.1]} m={mat.trim} />
      <B s={[w + 0.08, 0.08, 0.28]} p={[0, H + 1.04, -d / 2 + 0.1]} m={mat.trim} />
      <B s={[0.28, 0.08, d]} p={[w / 2 - 0.1, H + 1.04, 0]} m={mat.trim} />
      <B s={[0.28, 0.08, d]} p={[-w / 2 + 0.1, H + 1.04, 0]} m={mat.trim} />
      {/* roof slab (waterproofed) */}
      <B s={[w - 0.4, 0.06, d - 0.4]} p={[0, H + 0.13, 0]} m={mat.slab} />
      {/* stair room + water tank on it */}
      <B s={[2.6, 2.6, 2.6]} p={[-w / 2 + 1.6, H + 1.3, -d / 2 + 1.6]} m={mat.plaster2} />
      <mesh position={[-w / 2 + 1.6, H + 3.25, -d / 2 + 1.6]} castShadow>
        <cylinderGeometry args={[0.75, 0.8, 1.3, 32]} />
        <primitive object={mat.tank} attach="material" />
      </mesh>
      <mesh position={[-w / 2 + 1.6, H + 3.95, -d / 2 + 1.6]}>
        <cylinderGeometry args={[0.32, 0.32, 0.12, 24]} />
        <primitive object={mat.tankBlack} attach="material" />
      </mesh>
      <group position={[0, H, 0]}>{children}</group>
    </group>
  );
}

/* ---------- Equipment built to be clearly readable ---------- */
const white = new THREE.MeshPhysicalMaterial({ color: "#f4f5f6", roughness: 0.35, clearcoat: 0.6 });
const darkGlass = new THREE.MeshPhysicalMaterial({ color: "#0e1620", roughness: 0.1, clearcoat: 1 });
const fin = new THREE.MeshStandardMaterial({ color: "#9aa3ad", metalness: 0.85, roughness: 0.35 });
const blue = new THREE.MeshPhysicalMaterial({ color: "#1e5fa8", metalness: 0.45, roughness: 0.32, clearcoat: 0.7 });
const motorGrey = new THREE.MeshStandardMaterial({ color: "#5c6b78", metalness: 0.55, roughness: 0.4 });
const pipeMat = new THREE.MeshStandardMaterial({ color: "#e9ece8", roughness: 0.5 });
const pipeHot = new THREE.MeshStandardMaterial({ color: "#c7cdd3", metalness: 0.8, roughness: 0.3 });

function Glow({ p, color, s = [0.06, 0.02, 0.01] as [number, number, number] }: { p: [number, number, number]; color: string; s?: [number, number, number] }) {
  return (
    <mesh position={p} scale={s} geometry={box}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} toneMapped={false} />
    </mesh>
  );
}

/** Wall-mount string/hybrid inverter: white body, dark display, LEDs, heat-sink fins, cable glands. */
export function Inverter({ hybrid = false, ...props }: { hybrid?: boolean } & G) {
  return (
    <group {...props}>
      <B s={[0.62, 0.82, 0.24]} p={[0, 0, 0.12]} m={white} />
      <B s={[0.5, 0.24, 0.01]} p={[0, 0.18, 0.245]} m={darkGlass} />
      <Glow p={[-0.16, 0.18, 0.252]} color="#38bdf8" s={[0.14, 0.05, 0.004]} />
      <Glow p={[0.12, -0.04, 0.252]} color="#22c55e" s={[0.03, 0.03, 0.004]} />
      <Glow p={[0.18, -0.04, 0.252]} color={hybrid ? "#fbbf24" : "#22c55e"} s={[0.03, 0.03, 0.004]} />
      {[-1, 1].flatMap((sd) =>
        Array.from({ length: 5 }, (_, i) => <B key={`${sd}${i}`} s={[0.03, 0.72, 0.012]} p={[sd * 0.325, 0, 0.03 + i * 0.045]} m={fin} />),
      )}
      {[-0.2, -0.07, 0.07, 0.2].map((x) => (
        <mesh key={x} position={[x, -0.43, 0.12]} geometry={box} scale={[0.05, 0.06, 0.05]} material={fin} />
      ))}
    </group>
  );
}

/** Distribution box (DCDB/ACDB) with a smoked window and breakers. */
export function DBox(props: G) {
  return (
    <group {...props}>
      <B s={[0.42, 0.5, 0.14]} p={[0, 0, 0.07]} m={mat.db} />
      <B s={[0.32, 0.16, 0.01]} p={[0, 0.06, 0.145]} m={darkGlass} />
      {[-0.1, -0.03, 0.04, 0.11].map((x) => (
        <mesh key={x} position={[x, 0.06, 0.15]} geometry={box} scale={[0.04, 0.09, 0.02]} material={white} />
      ))}
    </group>
  );
}

/** Front-wall inverter corner at eye level: DCDB → inverter → ACDB, conduits up to the roof. */
export function InverterCorner({ hybrid = false, wallTop = 7, ...props }: { hybrid?: boolean; wallTop?: number } & G) {
  return (
    <group {...props}>
      <B s={[2.6, 1.9, 0.04]} p={[0, 1.55, 0.02]} m={mat.plaster2} />
      <DBox position={[-0.95, 1.7, 0.04]} />
      <Inverter hybrid={hybrid} position={[0, 1.55, 0.04]} />
      <DBox position={[0.95, 1.7, 0.04]} />
      <B s={[0.06, wallTop - 1.95, 0.06]} p={[-0.95, 1.95 + (wallTop - 1.95) / 2, 0.08]} m={pipeMat} />
      <B s={[1.9, 0.06, 0.06]} p={[0, 2.1, 0.08]} m={pipeMat} />
      {/* small sun-shade canopy */}
      <B s={[2.8, 0.06, 0.6]} p={[0, 2.55, 0.3]} m={mat.slab} />
    </group>
  );
}

/** Battery bay on a plinth with a canopy, next to the inverter. */
export function BatteryBay({ stacks = 1, ...props }: { stacks?: number } & G) {
  return (
    <group {...props}>
      <B s={[0.9 * stacks + 0.4, 0.15, 0.9]} p={[0, 0.075, 0]} m={mat.concrete} />
      {Array.from({ length: stacks }, (_, i) => (
        <BatteryStack key={i} modules={5} position={[(i - (stacks - 1) / 2) * 0.85, 0.15, 0]} scale={1.15} />
      ))}
      <B s={[0.9 * stacks + 0.7, 0.06, 1.2]} p={[0, 2.75, 0.1]} m={mat.slab} />
      {[-1, 1].map((sd) => (
        <B key={sd} s={[0.06, 2.6, 0.06]} p={[sd * (0.45 * stacks + 0.3), 1.45, 0.6]} m={mat.gi} />
      ))}
    </group>
  );
}

/** Solar VFD / pump-controller cabinet on a plinth: door, display, vents, isolator handle. */
export function VFDPanel(props: G) {
  return (
    <group {...props}>
      <B s={[1.1, 0.25, 0.75]} p={[0, 0.125, 0]} m={mat.concrete} />
      <B s={[0.85, 1.5, 0.5]} p={[0, 1.0, 0]} m={white} />
      <B s={[0.78, 1.42, 0.01]} p={[0, 1.0, 0.255]} m={mat.db} />
      <B s={[0.36, 0.2, 0.01]} p={[-0.12, 1.42, 0.262]} m={darkGlass} />
      <Glow p={[-0.12, 1.42, 0.268]} color="#22c55e" s={[0.26, 0.08, 0.004]} />
      <Glow p={[0.24, 1.47, 0.266]} color="#ef4444" s={[0.04, 0.04, 0.004]} />
      <Glow p={[0.24, 1.38, 0.266]} color="#22c55e" s={[0.04, 0.04, 0.004]} />
      {Array.from({ length: 5 }, (_, i) => (
        <B key={i} s={[0.5, 0.025, 0.01]} p={[0, 0.5 + i * 0.06, 0.262]} m={fin} />
      ))}
      <B s={[0.08, 0.22, 0.05]} p={[0.3, 1.05, 0.28]} m={mat.trim} />
      <B s={[0.85, 0.1, 0.6]} p={[0, 1.8, 0.04]} m={mat.slab} />
    </group>
  );
}

/** 3-phase motor + centrifugal pump on a base frame (motor fins, coupling, volute, suction & delivery). */
export function MotorPump(props: G) {
  return (
    <group {...props}>
      <B s={[1.8, 0.12, 0.6]} p={[0, 0.06, 0]} m={mat.gi} />
      {/* motor body with fins */}
      <mesh position={[-0.35, 0.42, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.8, 40]} />
        <primitive object={blue} attach="material" />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.7 + i * 0.085, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.27, 0.012, 6, 40]} />
          <primitive object={blue} attach="material" />
        </mesh>
      ))}
      <B s={[0.25, 0.18, 0.18]} p={[-0.35, 0.74, 0]} m={motorGrey} />
      {/* coupling + pump volute */}
      <mesh position={[0.12, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.16, 24]} />
        <primitive object={fin} attach="material" />
      </mesh>
      <mesh position={[0.42, 0.42, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.26, 40]} />
        <primitive object={motorGrey} attach="material" />
      </mesh>
      <mesh position={[0.62, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 0.2, 24]} />
        <primitive object={fin} attach="material" />
      </mesh>
      <mesh position={[0.42, 0.82, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.32, 24]} />
        <primitive object={fin} attach="material" />
      </mesh>
    </group>
  );
}

/** Borewell head: steel casing with a cap and gauge. */
export function Borewell(props: G) {
  return (
    <group {...props}>
      <B s={[0.9, 0.12, 0.9]} p={[0, 0.06, 0]} m={mat.concrete} />
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.75, 24]} />
        <primitive object={fin} attach="material" />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.06, 24]} />
        <primitive object={fin} attach="material" />
      </mesh>
    </group>
  );
}

/** Elevated water storage tank on a steel stand. */
export function TankStand(props: G) {
  return (
    <group {...props}>
      {[
        [-0.8, -0.8],
        [0.8, -0.8],
        [-0.8, 0.8],
        [0.8, 0.8],
      ].map(([x, z]) => (
        <B key={`${x}${z}`} s={[0.1, 3, 0.1]} p={[x, 1.5, z]} m={mat.gi} />
      ))}
      <B s={[2, 0.1, 2]} p={[0, 3.05, 0]} m={mat.gi} />
      <mesh position={[0, 3.9, 0]} castShadow>
        <cylinderGeometry args={[0.9, 0.95, 1.6, 32]} />
        <primitive object={mat.tank} attach="material" />
      </mesh>
    </group>
  );
}

/** Straight-segment pipe through points (rounded joints). */
export function Pipe({ pts, r = 0.05, hot = false }: { pts: [number, number, number][]; r?: number; hot?: boolean }) {
  const geo = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i]), new THREE.Vector3(...pts[i + 1])));
    return new THREE.TubeGeometry(path, pts.length * 12, r, 12, false);
  }, [pts, r]);
  return <mesh geometry={geo} material={hot ? pipeHot : pipeMat} castShadow />;
}

/* ---------- Simple trees for scale ---------- */
export function Tree({ s = 1, ...props }: { s?: number } & G) {
  return (
    <group {...props} scale={s}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 2.4, 8]} />
        <primitive object={mat.bark} attach="material" />
      </mesh>
      {[
        [0, 3.0, 0, 1.4],
        [0.6, 2.6, 0.3, 1.0],
        [-0.5, 2.7, -0.3, 1.1],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 1]} />
          <primitive object={mat.leaf} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Grid pole with lines ---------- */
export function GridPole(props: G) {
  return (
    <group {...props}>
      <B s={[0.18, 8, 0.18]} p={[0, 4, 0]} m={mat.concrete} />
      <B s={[1.6, 0.1, 0.1]} p={[0, 7.6, 0]} m={mat.gi} />
    </group>
  );
}

/* ---------- Farm plot: green field + water channel bed ---------- */
export function FarmField(props: G) {
  const crop = useMemo(() => new THREE.MeshStandardMaterial({ color: "#6f9a44", roughness: 1 }), []);
  return (
    <group {...props}>
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} geometry={box} material={crop} scale={[22, 0.35, 0.55]} position={[0, 0.17, -i * 1.1]} castShadow receiveShadow />
      ))}
      <B s={[0.8, 0.12, 16]} p={[-11.6, 0.06, -7]} m={mat.concrete} />
    </group>
  );
}

/* ---------- Road strip for street lights ---------- */
export function Road(props: G) {
  const asphalt = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3b3e43", roughness: 0.95 }), []);
  const paint = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f3f1ea", roughness: 0.7 }), []);
  return (
    <group {...props}>
      <mesh geometry={box} material={asphalt} scale={[7, 0.04, 60]} position={[0, 0.02, -20]} receiveShadow />
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} geometry={box} material={paint} scale={[0.15, 0.05, 1.6]} position={[0, 0.03, 6 - i * 5]} />
      ))}
    </group>
  );
}
