"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// CC0 models from Poly Haven (polyhaven.com) — street lamp, wall power box, utility cabinets.
const MODELS = {
  wallBox: "/models/power_box_01.glb",
  cabinet: "/models/utility_box_01.glb",
  cabinetWide: "/models/utility_box_02.glb",
} as const;
Object.values(MODELS).forEach((u) => useGLTF.preload(u));

export function Model({ name, ...props }: { name: keyof typeof MODELS } & ThreeElements["group"]) {
  const { scene } = useGLTF(MODELS[name]);
  const clone = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true;
    });
    return c;
  }, [scene]);
  return (
    <group {...props}>
      <primitive object={clone} />
    </group>
  );
}

/* ---------- Solar module: N-type TOPCon bifacial look (half-cut cells, glass-glass, silver frame) ---------- */
export function useCellTexture() {
  return useMemo(() => {
    const W = 1024,
      H = 2048,
      c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d")!;
    g.fillStyle = "#0b1626";
    g.fillRect(0, 0, W, H);
    const cols = 6,
      rows = 20,
      gap = 6,
      cw = (W - gap * (cols + 1)) / cols,
      ch = (H - gap * (rows + 1) - 18) / rows;
    for (let r = 0; r < rows; r++)
      for (let k = 0; k < cols; k++) {
        const x = gap + k * (cw + gap),
          y = gap + r * (ch + gap) + (r >= rows / 2 ? 18 : 0);
        const grd = g.createLinearGradient(x, y, x + cw, y + ch);
        grd.addColorStop(0, "#12243d");
        grd.addColorStop(0.5, "#0d1b30");
        grd.addColorStop(1, "#162b47");
        g.fillStyle = grd;
        g.fillRect(x, y, cw, ch);
        // fine fingers + 16 thin busbars (multi-busbar TOPCon look)
        g.fillStyle = "rgba(200,210,225,0.10)";
        for (let f = 0; f < ch; f += 4) g.fillRect(x, y + f, cw, 1);
        g.fillStyle = "rgba(215,222,235,0.55)";
        for (let b = 1; b <= 8; b++) g.fillRect(x + (b * cw) / 9, y, 1.5, ch);
      }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);
}

export function SolarPanel(props: ThreeElements["group"]) {
  const tex = useCellTexture();
  const W = 1.13,
    H = 2.28,
    T = 0.035;
  return (
    <group {...props}>
      {/* cells under glass */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[W - 0.03, T * 0.6, H - 0.03]} />
        <meshPhysicalMaterial
          attach="material-2"
          map={tex}
          roughness={0.22}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.4}
        />
        <meshStandardMaterial attach="material-0" color="#1a2433" />
        <meshStandardMaterial attach="material-1" color="#1a2433" />
        <meshPhysicalMaterial attach="material-3" color="#2b3a52" roughness={0.3} clearcoat={0.8} />
        <meshStandardMaterial attach="material-4" color="#1a2433" />
        <meshStandardMaterial attach="material-5" color="#1a2433" />
      </mesh>
      {/* anodised aluminium frame */}
      {[
        [0, 0, H / 2 - 0.012, W, 0.02],
        [0, 0, -H / 2 + 0.012, W, 0.02],
        [W / 2 - 0.012, 0, 0, 0.024, H],
        [-W / 2 + 0.012, 0, 0, 0.024, H],
      ].map(([x, y, z, w, d], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <boxGeometry args={[w, T, d]} />
          <meshStandardMaterial color="#c9ced6" metalness={0.95} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

/* Tilted ground-mount structure (hot-dip galvanised look) carrying a row of panels.
   Panels face +z (towards the camera / sun); legs end exactly under the support rails. */
export function PanelRow({ count = 3, tilt = 0.42, legH = 0.6, ...props }: { count?: number; tilt?: number; legH?: number } & ThreeElements["group"]) {
  const steel = <meshStandardMaterial color="#aab3bd" metalness={0.85} roughness={0.45} />;
  const span = count * 1.16;
  const c = legH + 0.55; // height of the panel centre
  const d = 0.77; // rail offset along the panel slope
  const zFront = d * Math.cos(tilt),
    yFront = c - d * Math.sin(tilt) - 0.05,
    yBack = c + d * Math.sin(tilt) - 0.05;
  return (
    <group {...props}>
      <group position={[0, c, 0]} rotation={[tilt, 0, 0]}>
        {Array.from({ length: count }, (_, i) => (
          <SolarPanel key={i} position={[(i - (count - 1) / 2) * 1.16, 0.03, 0]} />
        ))}
        {[-d, d].map((z) => (
          <mesh key={z} position={[0, -0.02, z]} castShadow>
            <boxGeometry args={[span, 0.05, 0.05]} />
            {steel}
          </mesh>
        ))}
      </group>
      {Array.from({ length: count + 1 }, (_, i) => {
        const x = (i - count / 2) * 1.16;
        return (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, yFront / 2, zFront]} castShadow>
              <boxGeometry args={[0.05, yFront, 0.05]} />
              {steel}
            </mesh>
            <mesh position={[0, yBack / 2, -zFront]} castShadow>
              <boxGeometry args={[0.05, yBack, 0.05]} />
              {steel}
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* Stackable LiFePO4 battery modules with status LEDs */
export function BatteryStack({ modules = 4, ...props }: { modules?: number } & ThreeElements["group"]) {
  const led = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (led.current) led.current.emissiveIntensity = 1.2 + Math.sin(clock.elapsedTime * 3) * 0.8;
  });
  return (
    <group {...props}>
      <RoundedBox args={[0.66, 0.12, 0.46]} radius={0.03} position={[0, 0.06, 0]} castShadow>
        <meshStandardMaterial color="#2a2f36" roughness={0.6} />
      </RoundedBox>
      {Array.from({ length: modules }, (_, i) => (
        <group key={i} position={[0, 0.12 + 0.2 + i * 0.38, 0]}>
          <RoundedBox args={[0.62, 0.36, 0.42]} radius={0.035} castShadow receiveShadow>
            <meshPhysicalMaterial color="#eef1f4" roughness={0.35} clearcoat={0.6} />
          </RoundedBox>
          <mesh position={[0.18, 0.08, 0.212]}>
            <boxGeometry args={[0.16, 0.012, 0.004]} />
            <meshStandardMaterial ref={i === 0 ? led : undefined} color="#22c55e" emissive="#22c55e" emissiveIntensity={1.5} />
          </mesh>
          <mesh position={[-0.2, 0, 0.212]}>
            <boxGeometry args={[0.12, 0.16, 0.003]} />
            <meshStandardMaterial color="#9aa3ad" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* Evacuated-tube solar water heater: insulated tank + glass tubes + frame */
export function WaterHeater(props: ThreeElements["group"]) {
  const tubes = 14;
  return (
    <group {...props}>
      <mesh position={[0, 1.55, -0.55]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.24, 0.24, 1.9, 48]} />
        <meshPhysicalMaterial color="#f2f4f6" metalness={0.4} roughness={0.25} clearcoat={1} />
      </mesh>
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 1.55, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.245, 0.245, 0.03, 48]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
      <group position={[0, 1.3, -0.35]} rotation={[0.72, 0, 0]}>
        {Array.from({ length: tubes }, (_, i) => (
          <group key={i} position={[(i - (tubes - 1) / 2) * 0.125, 0, 0.9]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 1.8, 24]} />
              <meshPhysicalMaterial color="#cfe6ff" transmission={0.92} thickness={0.02} roughness={0.05} ior={1.5} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 1.76, 16]} />
              <meshStandardMaterial color="#13233d" metalness={0.7} roughness={0.25} />
            </mesh>
          </group>
        ))}
      </group>
      {[-0.9, 0.9].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.7, 0.35]} rotation={[0.72, 0, 0]} castShadow>
            <boxGeometry args={[0.04, 0.04, 2.1]} />
            <meshStandardMaterial color="#b9c0c8" metalness={0.85} roughness={0.35} />
          </mesh>
          <mesh position={[x, 0.75, -0.55]} castShadow>
            <boxGeometry args={[0.04, 1.5, 0.04]} />
            <meshStandardMaterial color="#b9c0c8" metalness={0.85} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* Modern all-in-one solar street light: tapered pole, arm, LED head, tilted top panel, battery box. */
export function StreetLight({ night, ...props }: { night: boolean } & ThreeElements["group"]) {
  const pole = <meshStandardMaterial color="#9ea6ae" metalness={0.85} roughness={0.35} />;
  return (
    <group {...props}>
      <mesh position={[0, 0.06, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.22, 0.26, 0.12, 32]} />
        <meshStandardMaterial color="#8a8f95" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.1, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 4, 24]} />
        {pole}
      </mesh>
      {/* arm + LED head */}
      <mesh position={[0.45, 3.85, 0]} rotation={[0, 0, -0.18]} castShadow>
        <boxGeometry args={[0.95, 0.05, 0.06]} />
        {pole}
      </mesh>
      <group position={[0.98, 3.74, 0]} rotation={[0, 0, -0.12]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.08, 0.26]} />
          <meshStandardMaterial color="#3a3f46" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.045, 0]}>
          <boxGeometry args={[0.54, 0.012, 0.2]} />
          <meshStandardMaterial color="#fff6dc" emissive="#ffe7b0" emissiveIntensity={night ? 9 : 0.15} toneMapped={!night} />
        </mesh>
      </group>
      {night && <RoadLight />}
      {/* panel on top, battery box on pole */}
      <SolarPanel position={[0, 4.28, 0]} rotation={[0.45, 0, 0]} scale={0.42} />
      <mesh position={[0, 4.08, 0]}>
        <boxGeometry args={[0.06, 0.25, 0.06]} />
        {pole}
      </mesh>
      <mesh position={[0, 2.6, 0.1]} castShadow>
        <boxGeometry args={[0.24, 0.38, 0.14]} />
        <meshStandardMaterial color="#e6e9ed" metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}

/* Strong warm down-light under the LED head so the road visibly lights up at night. */
function RoadLight() {
  // Target lives inside this pole's group, so each light aims at the road in front of its own pole.
  const target = useMemo(() => new THREE.Object3D(), []);
  return (
    <group>
      <primitive object={target} position={[2.4, 0, 0]} />
      <spotLight target={target} position={[1.0, 3.65, 0]} angle={1.05} penumbra={0.55} intensity={220} distance={16} decay={1.4} color="#ffe2a8" />
      {/* soft light-pool on the ground */}
      <mesh position={[1.8, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.6, 48]} />
        <meshBasicMaterial color="#ffd98a" transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight position={[1.0, 3.3, 0]} intensity={14} distance={6} decay={1.5} color="#ffe7b0" />
    </group>
  );
}

/* Water pump on a plinth */
export function Pump(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.8, 0.2, 0.5]} />
        <meshStandardMaterial color="#8f969e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.55, 32]} />
        <meshPhysicalMaterial color="#1e5fa8" metalness={0.5} roughness={0.3} clearcoat={0.8} />
      </mesh>
      <mesh position={[0.42, 0.38, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.3, 24]} />
        <meshStandardMaterial color="#c3c9cf" metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}
