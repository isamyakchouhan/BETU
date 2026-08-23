"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { useMemo, useRef } from "react";
import { coreSignal } from "./signal";
import { isBrowser } from "@/lib/utils";
import type { CoreState } from "@/lib/types";

/* =========================================================
   BETU AI CORE — a living energy sphere rendered in WebGL.
   Reacts to coreSignal (state + audio amplitudes) at frame rate.
   ========================================================= */

const VIOLET = "#8b5cf6";
const ELECTRIC = "#38bdf8";
const SOFT = "#c4b5fd";
const CORE_TINT = "#a78bfa";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/* ---------------- Nucleus: layered glow spheres ---------------- */
function Nucleus({ radius = 1.55 }: { radius?: number }) {
  const outer = useRef<THREE.Mesh>(null);
  const mid = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const matOuter = useRef<any>(null);
  const matMid = useRef<any>(null);
  const matInner = useRef<THREE.MeshBasicMaterial>(null);
  const matWire = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = coreSignal.state;
    const energy = coreSignal.energy;
    const speak = coreSignal.speakLevel;
    const dim = s === "offline" ? 0.25 : 1;
    const breathing = 1 + Math.sin(t * 1.4) * 0.015;

    let target = breathing;
    let glow = 0.55;
    if (s === "listening") {
      target = breathing * (1 + energy * 0.16);
      glow = 0.85;
    } else if (s === "thinking") {
      target = breathing * (0.92 + Math.sin(t * 6) * 0.055);
      glow = 0.72;
    } else if (s === "speaking") {
      target = breathing * (1 + speak * 0.14);
      glow = 0.9;
    } else if (s === "error") {
      glow = 0.6 + Math.sin(t * 9) * 0.15;
    }

    const scale = target * (0.9 + glow * 0.1);

    if (outer.current) {
      outer.current.scale.setScalar(scale);
      const m = outer.current.material as THREE.MeshStandardMaterial;
      m.opacity = lerp(m.opacity, 0.4 * dim + energy * 0.12, 0.08);
      m.emissiveIntensity = lerp(m.emissiveIntensity, 1.15 * glow * dim, 0.08);
      outer.current.rotation.y = t * 0.12;
      outer.current.rotation.z = Math.sin(t * 0.3) * 0.12;
    }
    if (mid.current) {
      mid.current.scale.setScalar(scale * 1.03);
      (mid.current.material as THREE.MeshStandardMaterial).emissiveIntensity = lerp(
        (mid.current.material as THREE.MeshStandardMaterial).emissiveIntensity,
        1.5 * glow * dim,
        0.1
      );
      (mid.current.material as THREE.MeshStandardMaterial).opacity = lerp(
        (mid.current.material as THREE.MeshStandardMaterial).opacity,
        0.55 * dim,
        0.06
      );
    }
    if (inner.current) {
      inner.current.scale.setScalar(scale * 0.9 + energy * 0.12);
      matInner.current?.color.set(s === "error" ? "#f5c88f" : "#e7e2ff");
    }
    if (wire.current) {
      wire.current.rotation.x = t * 0.18;
      wire.current.rotation.y = -t * 0.22;
      if (matWire.current) {
        matWire.current.opacity = lerp(
          matWire.current.opacity,
          0.16 * glow * dim,
          0.05
        );
      }
    }
  });

  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[radius, 8]} />
        <MeshDistortMaterial
          ref={matOuter}
          color={VIOLET}
          emissive="#4c1d95"
          emissiveIntensity={0.7}
          roughness={0.12}
          metalness={0.1}
          transparent
          opacity={0.4}
          distort={0.34}
          speed={1.4}
        />
      </mesh>
      <mesh ref={mid}>
        <icosahedronGeometry args={[radius * 0.62, 5]} />
        <MeshDistortMaterial
          ref={matMid}
          color={CORE_TINT}
          emissive="#7c3aed"
          emissiveIntensity={1.1}
          roughness={0.15}
          metalness={0.05}
          transparent
          opacity={0.55}
          distort={0.18}
          speed={1.1}
        />
      </mesh>
      <mesh ref={inner}>
        <sphereGeometry args={[radius * 0.26, 24, 24]} />
        <meshBasicMaterial
          ref={matInner}
          color="#e9e2ff"
          toneMapped={false}
        />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[radius * 1.08, 1]} />
        <meshBasicMaterial
          ref={matWire}
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.14}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
/* ---------------- ParticleField: two shells of orbiting energy ---------------- */
function ParticleField({ count = 1800 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const arr = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const inner = Math.random() < 0.22;
      const r = inner ? 1.25 + Math.random() * 0.9 : 2.1 + Math.random() * 2.1;
      const phi = Math.random() * Math.PI * 2;
      const yBase = (Math.random() - 0.5) * 3.4;
      const speed = inner
        ? 0.55 + Math.random() * 0.5
        : 0.16 + Math.random() * 0.3;
      arr[i * 6 + 0] = r;
      arr[i * 6 + 1] = phi;
      arr[i * 6 + 2] = yBase;
      arr[i * 6 + 3] = speed;
      arr[i * 6 + 4] = Math.random() * Math.PI * 2;
      arr[i * 6 + 5] = 0.6 + Math.random() * 1.6;
    }
    return arr;
  }, [count]);

  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const colors = useMemo(() => new Float32Array(count * 3), [count]);
  const mat = useRef<THREE.PointsMaterial>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [positions, colors]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = coreSignal.state;
    const energy = coreSignal.energy;
    const speak = coreSignal.speakLevel;
    const dim = s === "offline" ? 0.1 : 1;
    const factor =
      s === "thinking" ? 1.7 : s === "speaking" || s === "listening" ? 1.35 : 0.75;
    const contract = s === "thinking" ? 0.9 : 1;
    const pos = positions;
    const col = colors;

    for (let i = 0; i < count; i++) {
      const r0 = data[i * 6 + 0];
      const phi0 = data[i * 6 + 1];
      const yBase = data[i * 6 + 2];
      const speed = data[i * 6 + 3];
      const phase = data[i * 6 + 4];
      const wob = data[i * 6 + 5];

      const r = r0 * contract * (1 + energy * 0.16 + speak * 0.09);
      const phi = phi0 + t * speed * factor;
      const y =
        yBase * (0.92 + Math.sin(t * wob + phase) * 0.14) + energy * 0.5;

      pos[i * 3 + 0] = Math.cos(phi) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(phi) * r;

      const mix = (y / 3.4 + 1) / 2;
      const b = 0.75 + energy * 0.35;
      col[i * 3 + 0] = (0.22 + mix * 0.33) * b;
      col[i * 3 + 1] = (0.48 + (1 - mix) * 0.3) * b;
      col[i * 3 + 2] = (0.98 - mix * 0.12) * b;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    if (mat.current) {
      mat.current.size = 0.03 * (0.75 + energy * 0.5 + speak * 0.4);
      mat.current.opacity = lerp(mat.current.opacity, 0.65 * dim, 0.04);
    }
  });

  return (
    <points ref={points} geometry={geo}>
      <pointsMaterial
        ref={mat}
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
/* ---------------- EnergyRings: concentric orbital rings ---------------- */
function EnergyRings() {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Mesh[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = coreSignal.state;
    const energy = coreSignal.energy;
    const dim = s === "offline" ? 0.16 : 1;
    const speedMul = s === "thinking" ? 2.6 : s === "listening" ? 1.9 : 1;

    if (group.current) {
      group.current.rotation.x = Math.sin(t * 0.21) * 0.5;
      group.current.rotation.z = Math.cos(t * 0.17) * 0.18;
      group.current.rotation.y +=
        0.0016 * speedMul * (coreSignal.reduced ? 0.2 : 1);
    }
    rings.current.forEach((mesh, i) => {
      if (!mesh) return;
      const m = mesh.material as THREE.MeshBasicMaterial;
      const base = 1 + Math.sin(t * 0.8 + i) * 0.03;
      mesh.scale.setScalar(base * (1 + energy * 0.08));
      m.opacity = lerp(m.opacity, (0.14 + i * 0.045) * dim, 0.05);
    });
  });

  return (
    <group ref={group}>
      {[1.85, 2.1, 2.38].map((r, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) rings.current[i] = el;
          }}
          rotation={[Math.PI / 2.7 + i * 0.5, i * 0.8, 0.2]}
        >
          <torusGeometry args={[r, 0.011, 8, 96]} />
          <meshBasicMaterial
            color={i === 1 ? "#38bdf8" : i === 2 ? "#a78bfa" : "#8b5cf6"}
            transparent
            opacity={0.14 + i * 0.045}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- WaveRings: sound-wave pulses ---------------- */
function WaveRings() {
  const ringRefs = useRef<THREE.Mesh[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = coreSignal.state;
    const active = s === "listening" || s === "speaking";
    const level = s === "speaking" ? coreSignal.speakLevel : coreSignal.energy;
    const speed = active ? 0.6 + level * 1.1 : 0.25;

    ringRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const phase = (t * speed + i / ringRefs.current.length) % 1;
      const scale = 1 + phase * (2.4 + level * 1.5);
      const m = mesh.material as THREE.MeshBasicMaterial;
      const base = s === "offline" ? 0.02 : 0.42;
      m.opacity = (1 - phase) * base * (active ? 1 : 0.25);
      mesh.scale.setScalar(scale);
    });
  });

  return (
    <group>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) ringRefs.current[i] = el;
          }}
          rotation={[Math.PI / 2, 0, i * 0.4]}
          position={[0, (i % 2 === 0 ? 1 : -1) * 0.28, 0]}
        >
          <ringGeometry args={[0.98, 1, 72]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#38bdf8" : "#a78bfa"}
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- Rig: floats + rotates everything ---------------- */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!group.current) return;
    if (coreSignal.reduced) return;
    group.current.position.y = Math.sin(t * 0.7) * 0.16;
    group.current.rotation.y += 0.0012;
  });

  return <group ref={group}>{children}</group>;
}
/* ---------------- AiCore — the exported WebGL canvas ---------------- */
export interface AiCoreProps {
  state?: CoreState;
  size?: number;
  quality?: "low" | "high";
  className?: string;
  style?: React.CSSProperties;
}

export default function AiCore({
  state = "idle",
  size = 480,
  quality,
  className,
  style,
}: AiCoreProps) {
  const isLow = useMemo(() => {
    if (quality === "low") return true;
    if (quality === "high") return false;
    if (!isBrowser) return false;
    return window.innerWidth < 768;
  }, [quality]);

  const count = isLow ? 900 : 1900;

  return (
    <div
      className={className}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.2, 7], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 3, 4]} intensity={28} color="#8b5cf6" />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#38bdf8" />
        <Rig>
          <Nucleus />
          <ParticleField count={count} />
          <EnergyRings />
          <WaveRings />
          <Sparkles
            count={isLow ? 60 : 120}
            scale={[5.4, 3.2, 5.4]}
            size={2.6}
            speed={0.35}
            opacity={0.5}
            color="#8b5cf6"
          />
        </Rig>
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.35}
            luminanceThreshold={0.16}
            luminanceSmoothing={0.42}
            mipmapBlur
            radius={0.72}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}