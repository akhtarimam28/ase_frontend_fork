"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { TOD } from "./luxury";

type G = ThreeElements["group"];
type V3 = [number, number, number];

const SKIN = ["#c68c5f", "#a8724a", "#e0b48c", "#8d5a3b"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
const CLOTH = ["#2f5d8a", "#c0392b", "#f2f2f2", "#2e7d5b", "#f0b429", "#6c4ab6", "#1f2933", "#e07a5f"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
const HAIR = new THREE.MeshStandardMaterial({ color: "#1d1712", roughness: 0.9 });
const cap = new THREE.CapsuleGeometry(1, 1, 4, 10);
const sphere = new THREE.SphereGeometry(1, 16, 12);

export type Pose = "walk" | "idle" | "sit" | "lie" | "swim" | "press" | "cycle" | "work";

/** A proportioned, procedurally-animated person (~1.75 m). */
export function Person({ pose = "idle", look = 0, speed = 1, ...props }: { pose?: Pose; look?: number; speed?: number } & G) {
  const skin = SKIN[look % SKIN.length];
  const top = CLOTH[look % CLOTH.length];
  const pants = CLOTH[(look + 3) % CLOTH.length];
  const lArm = useRef<THREE.Group>(null);
  const rArm = useRef<THREE.Group>(null);
  const lLeg = useRef<THREE.Group>(null);
  const rLeg = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const phase = useMemo(() => look * 1.7, [look]);
  const root = useRef<THREE.Group>(null);
  const fig = useRef<THREE.Group>(null);

  // Snap the lowest point of the figure (soles, or back when lying) exactly onto the surface it stands on.
  useLayoutEffect(() => {
    if (!root.current || !fig.current || pose === "sit" || pose === "swim") return;
    root.current.updateWorldMatrix(true, true);
    const b = new THREE.Box3().setFromObject(fig.current);
    b.applyMatrix4(root.current.matrixWorld.clone().invert());
    if (Number.isFinite(b.min.y)) fig.current.position.y -= b.min.y;
  }, [pose]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase;
    const s = Math.sin(t * 6);
    const set = (g: THREE.Group | null, x: number, z = 0) => g && g.rotation.set(x, 0, z);
    if (pose === "walk" || pose === "cycle") {
      const a = pose === "walk" ? 0.55 : 0.8;
      set(lLeg.current, s * a);
      set(rLeg.current, -s * a);
      set(lArm.current, pose === "walk" ? -s * 0.5 : -1.2);
      set(rArm.current, pose === "walk" ? s * 0.5 : -1.2);
      if (body.current) body.current.position.y = pose === "walk" ? Math.abs(Math.cos(t * 6)) * 0.03 : 0;
    } else if (pose === "sit") {
      set(lLeg.current, -1.5);
      set(rLeg.current, -1.5);
      set(lArm.current, -0.5 + Math.sin(t) * 0.05);
      set(rArm.current, -0.3);
    } else if (pose === "press") {
      set(rArm.current, -1.35 + Math.sin(t * 2) * 0.12);
      set(lArm.current, 0.05);
    } else if (pose === "work") {
      set(lArm.current, -0.9 + Math.sin(t * 2.5) * 0.4);
      set(rArm.current, -0.9 + Math.sin(t * 2.5) * 0.4);
      if (body.current) body.current.rotation.x = 0.25 + Math.sin(t * 2.5) * 0.12;
    } else if (pose === "swim") {
      set(lArm.current, -Math.PI + s * 1.2);
      set(rArm.current, -Math.PI - s * 1.2);
      set(lLeg.current, s * 0.3);
      set(rLeg.current, -s * 0.3);
    } else {
      set(lArm.current, 0.05);
      set(rArm.current, -0.05);
      if (body.current) body.current.scale.y = 1 + Math.sin(t * 1.5) * 0.008;
    }
  });

  const tilt: V3 = pose === "lie" ? [-Math.PI / 2, 0, 0] : pose === "swim" ? [-Math.PI / 2, 0, 0] : pose === "sit" ? [0, 0, 0] : [0, 0, 0];
  const hipY = pose === "sit" ? 0.45 : 0.86;
  return (
    <group ref={root} {...props}>
      <group ref={fig} rotation={tilt} position={pose === "swim" ? [0, 0.05, 0] : [0, 0, 0]}>
        <group ref={body} position={[0, hipY, 0]}>
          {/* torso */}
          <mesh geometry={cap} material={top} scale={[0.17, 0.2, 0.11]} position={[0, 0.36, 0]} castShadow />
          {/* head + hair */}
          <mesh geometry={sphere} material={skin} scale={[0.11, 0.125, 0.115]} position={[0, 0.82, 0]} castShadow />
          <mesh geometry={sphere} material={HAIR} scale={[0.115, 0.07, 0.12]} position={[0, 0.89, -0.01]} />
          {/* arms */}
          {[
            [-0.22, lArm],
            [0.22, rArm],
          ].map(([x, ref]) => (
            <group key={x as number} ref={ref as React.RefObject<THREE.Group>} position={[x as number, 0.6, 0]}>
              <mesh geometry={cap} material={top} scale={[0.05, 0.17, 0.05]} position={[0, -0.2, 0]} castShadow />
              <mesh geometry={sphere} material={skin} scale={[0.045, 0.05, 0.045]} position={[0, -0.47, 0]} />
            </group>
          ))}
          {/* legs */}
          {[
            [-0.09, lLeg],
            [0.09, rLeg],
          ].map(([x, ref]) => (
            <group key={x as number} ref={ref as React.RefObject<THREE.Group>} position={[x as number, 0.05, 0]}>
              <mesh geometry={cap} material={pants} scale={[0.065, 0.32, 0.065]} position={[0, -0.42, 0]} castShadow />
              <mesh geometry={sphere} material={HAIR} scale={[0.06, 0.04, 0.11]} position={[0, -0.84, 0.04]} />
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/** Person walking a closed loop of waypoints (world units, y = ground). */
export function Walker({ path, speed = 1.2, look = 0, pose = "walk", offset = 0, children }: { path: V3[]; speed?: number; look?: number; pose?: Pose; offset?: number; children?: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)), true, "centripetal"), [path]);
  const len = useMemo(() => curve.getLength(), [curve]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const u = (((clock.elapsedTime * speed) / len + offset) % 1 + 1) % 1;
    curve.getPointAt(u, g.current.position);
    curve.getTangentAt(u, tmp);
    g.current.rotation.y = Math.atan2(tmp.x, tmp.z);
  });
  return (
    <group ref={g}>
      {children ?? <Person pose={pose} look={look} speed={speed} />}
    </group>
  );
}

/* ---------------- Appliances powered by solar ---------------- */
const dark = new THREE.MeshStandardMaterial({ color: "#16181c", metalness: 0.4, roughness: 0.4 });
const whiteM = new THREE.MeshStandardMaterial({ color: "#f1f2f3", roughness: 0.4 });
const greyM = new THREE.MeshStandardMaterial({ color: "#9aa1a8", metalness: 0.6, roughness: 0.4 });
const sofaM = new THREE.MeshStandardMaterial({ color: "#d8cbb5", roughness: 0.9 });
const box = new THREE.BoxGeometry(1, 1, 1);

/** Wall TV with a flickering, colour-shifting screen (always "on" — powered by solar). */
export function TV(props: G) {
  const scr = useRef<THREE.MeshStandardMaterial>(null);
  const c = useMemo(() => new THREE.Color(), []);
  useFrame(({ clock }) => {
    if (!scr.current) return;
    const t = clock.elapsedTime;
    c.setHSL((t * 0.05) % 1, 0.55, 0.55);
    scr.current.emissive.copy(c);
    scr.current.emissiveIntensity = 1.6 + Math.sin(t * 7) * 0.25 + Math.sin(t * 13) * 0.15;
  });
  return (
    <group {...props}>
      <mesh geometry={box} material={dark} scale={[1.6, 0.92, 0.06]} />
      <mesh geometry={box} scale={[1.5, 0.84, 0.01]} position={[0, 0, 0.035]}>
        <meshStandardMaterial ref={scr} color="#111" emissive="#4aa3ff" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
      <mesh geometry={box} material={whiteM} scale={[1.8, 0.4, 0.4]} position={[0, -0.95, 0.15]} />
    </group>
  );
}

export function Sofa(props: G) {
  return (
    <group {...props}>
      <mesh geometry={box} material={sofaM} scale={[2.2, 0.42, 0.85]} position={[0, 0.21, 0]} castShadow />
      <mesh geometry={box} material={sofaM} scale={[2.2, 0.5, 0.2]} position={[0, 0.65, -0.33]} castShadow />
      {[-1.05, 1.05].map((x) => (
        <mesh key={x} geometry={box} material={sofaM} scale={[0.16, 0.55, 0.85]} position={[x, 0.38, 0]} />
      ))}
    </group>
  );
}

/** Ceiling fan, spinning. */
export function CeilingFan(props: G) {
  const r = useRef<THREE.Group>(null);
  useFrame((_, dt) => r.current && (r.current.rotation.y += dt * 9));
  return (
    <group {...props}>
      <mesh geometry={box} material={whiteM} scale={[0.04, 0.35, 0.04]} position={[0, 0.17, 0]} />
      <group ref={r}>
        <mesh material={whiteM}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} geometry={box} material={whiteM} scale={[0.6, 0.015, 0.13]} position={[Math.cos((i * Math.PI * 2) / 3) * 0.38, 0, Math.sin((i * Math.PI * 2) / 3) * 0.38]} rotation={[0, (-i * Math.PI * 2) / 3, 0.08]} />
        ))}
      </group>
    </group>
  );
}

/** Split-AC outdoor unit with a spinning fan. */
export function ACUnit(props: G) {
  const r = useRef<THREE.Group>(null);
  useFrame((_, dt) => r.current && (r.current.rotation.z += dt * 14));
  return (
    <group {...props}>
      <mesh geometry={box} material={whiteM} scale={[0.85, 0.6, 0.32]} castShadow />
      <mesh position={[-0.12, 0, 0.165]} material={dark}>
        <circleGeometry args={[0.23, 24]} />
      </mesh>
      <group ref={r} position={[-0.12, 0, 0.17]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} geometry={box} material={greyM} scale={[0.4, 0.07, 0.01]} rotation={[0, 0, (i * Math.PI) / 3]} />
        ))}
      </group>
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} geometry={box} material={greyM} scale={[0.05, 0.05, 0.4]} position={[x, -0.33, -0.05]} />
      ))}
    </group>
  );
}

/** EV wall-box on a post with a pulsing charge LED and a cable to the car. */
export function EVCharger({ cableTo, ...props }: { cableTo: V3 } & G) {
  const led = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (led.current) led.current.emissiveIntensity = 1.5 + Math.sin(clock.elapsedTime * 3) * 1.2;
  });
  const cable = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.0, 0.12), new THREE.Vector3(cableTo[0] / 2, 0.2, cableTo[2] / 2), new THREE.Vector3(...cableTo)]);
    return new THREE.TubeGeometry(c, 30, 0.025, 8, false);
  }, [cableTo]);
  return (
    <group {...props}>
      <mesh geometry={box} material={greyM} scale={[0.12, 1.2, 0.12]} position={[0, 0.6, 0]} />
      <mesh geometry={box} material={whiteM} scale={[0.32, 0.45, 0.14]} position={[0, 1.15, 0.06]} />
      <mesh geometry={box} scale={[0.18, 0.03, 0.01]} position={[0, 1.28, 0.135]}>
        <meshStandardMaterial ref={led} color="#22c55e" emissive="#22c55e" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh geometry={cable} material={dark} />
    </group>
  );
}

export function Lounger(props: G) {
  return (
    <group {...props}>
      <mesh geometry={box} material={whiteM} scale={[0.7, 0.12, 1.9]} position={[0, 0.32, 0]} castShadow />
      <mesh geometry={box} material={whiteM} scale={[0.7, 0.12, 0.7]} position={[0, 0.55, -0.8]} rotation={[0.6, 0, 0]} />
    </group>
  );
}

export function Desk(props: G) {
  const scr = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => scr.current && (scr.current.emissiveIntensity = 1.2 + Math.sin(clock.elapsedTime * 4) * 0.1));
  return (
    <group {...props}>
      <mesh geometry={box} material={whiteM} scale={[1.4, 0.05, 0.7]} position={[0, 0.75, 0]} />
      <mesh geometry={box} scale={[0.55, 0.34, 0.03]} position={[0, 1.05, -0.2]}>
        <meshStandardMaterial ref={scr} color="#111" emissive="#7cc4ff" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------------- Particles: water spray & steam ---------------- */
export function WaterSpray({ dir = [-1, 0, 0] as V3, count = 160, color = "#9fdcff", spread = 0.35, power = 2.2, steam = false, ...props }: { dir?: V3; count?: number; color?: string; spread?: number; power?: number; steam?: boolean } & G) {
  const pts = useRef<THREE.Points>(null);
  const seeds = useMemo(() => Float32Array.from({ length: count * 3 }, () => Math.random()), [count]);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    const p = geo.attributes.position as THREE.BufferAttribute;
    const T = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const life = steam ? 2.2 : 0.9;
      const t = ((T + seeds[i * 3] * life) % life) / life;
      const jx = (seeds[i * 3 + 1] - 0.5) * spread,
        jz = (seeds[i * 3 + 2] - 0.5) * spread;
      if (steam) p.setXYZ(i, jx * t * 2, t * 1.4, jz * t * 2);
      else p.setXYZ(i, dir[0] * power * t + jx * t, dir[1] * power * t - 4.9 * t * t * 0.6 + jz * 0.2, dir[2] * power * t + jz * t);
    }
    p.needsUpdate = true;
    if (pts.current) (pts.current.material as THREE.PointsMaterial).opacity = steam ? 0.35 : 0.8;
  });
  return (
    <group {...props}>
      <points ref={pts} geometry={geo}>
        <pointsMaterial color={color} size={steam ? 0.16 : 0.06} transparent opacity={0.8} depthWrite={false} />
      </points>
    </group>
  );
}

/** Night-only warm lamp glow for interiors. */
export function InteriorLight({ p, max = 6 }: { p: V3; max?: number }) {
  const l = useRef<THREE.PointLight>(null);
  useFrame(() => l.current && (l.current.intensity = 0.6 + TOD.n * max));
  return <pointLight ref={l} position={p} color="#ffd8a0" distance={8} decay={1.6} intensity={0.6} />;
}
