"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Glowing cable with light pulses travelling along it (direction = point order).
export default function EnergyFlow({ points, color, visible = true, straight = false }: { points: [number, number, number][]; color: string; visible?: boolean; straight?: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const v = points.map((p) => new THREE.Vector3(...p));
    if (straight) {
      // cable run with crisp corners (risers + runs along the ground)
      const path = new THREE.CurvePath<THREE.Vector3>();
      for (let i = 0; i < v.length - 1; i++) path.add(new THREE.LineCurve3(v[i], v[i + 1]));
      return new THREE.TubeGeometry(path, v.length * 40, 0.035, 8, false);
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v, false, "centripetal"), 160, 0.03, 10, false);
  }, [points, straight]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uShow: { value: 0 } }), [color]);

  useFrame((_, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTime.value += dt;
    u.uShow.value = THREE.MathUtils.damp(u.uShow.value, visible ? 1 : 0, 4, dt);
  });

  return (
    <mesh geometry={geo} renderOrder={2}>
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
#include <logdepthbuf_vertex>
}`}
        fragmentShader={`
          #include <common>
          #include <logdepthbuf_pars_fragment>
          uniform float uTime; uniform vec3 uColor; uniform float uShow; varying vec2 vUv;
          void main(){
            #include <logdepthbuf_fragment>
            float reveal = step(vUv.x, uShow);
            float pulse = smoothstep(0.82, 1.0, fract(vUv.x * 6.0 - uTime * 0.9));
            float a = (0.35 + pulse * 1.4) * reveal;
            gl_FragColor = vec4(uColor * (0.9 + pulse * 1.6), a);
          }`}
      />
    </mesh>
  );
}
