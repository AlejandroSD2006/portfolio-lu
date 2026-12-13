import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { Theme } from '../lib/theme';

// WebGL no lee variables CSS: la paleta se espeja aquí y se interpola al cambiar de tema.
const PALETTE = {
  light: { blob: '#e98aa8', ring: '#c9964a', pearl: '#fff0e8', pearl2: '#f3a9c1', sparkA: '#d4597f', sparkB: '#c28b3e', fog: '#faf5f2', env: ['#fff4ee', '#ffc9d9', '#ffe6bf'], envI: 2.2 },
  dark: { blob: '#c2457f', ring: '#ffd9a0', pearl: '#ffc2dc', pearl2: '#9f86ff', sparkA: '#ff9cc0', sparkB: '#ffe0a8', fog: '#0f0b0d', env: ['#ff9fc8', '#8a6bff', '#ffd9a0'], envI: 3.2 },
} as const;

const tmp = new THREE.Color();
const toward = (c: THREE.Color, hex: string, k: number) => c.lerp(tmp.set(hex), k);

const PEARLS = Array.from({ length: 7 }, (_, i) => ({ a: (i / 7) * Math.PI * 2, r: 2.25 + (i % 3) * 0.28, s: 0.1 + (i % 3) * 0.05, y: ((i * 37) % 10) / 10 - 0.5 }));

function Rig({ theme }: { theme: Theme }) {
  const group = useRef<THREE.Group>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const orbit = useRef<THREE.Group>(null!);
  const blobMat = useRef<any>(null);
  const ringMat = useRef<THREE.MeshStandardMaterial>(null);
  const pearlMats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const sa = useRef<any>(null);
  const sb = useRef<any>(null);
  const colA = useRef(new THREE.Color(PALETTE[theme].sparkA));
  const colB = useRef(new THREE.Color(PALETTE[theme].sparkB));

  useFrame((state, dt) => {
    const p = PALETTE[theme];
    const k = 1 - Math.exp(-dt * 4);
    const t = state.clock.elapsedTime;
    if (blobMat.current) toward(blobMat.current.color, p.blob, k);
    if (ringMat.current) toward(ringMat.current.color, p.ring, k);
    pearlMats.current.forEach((m, i) => m && toward(m.color, i % 2 ? p.pearl2 : p.pearl, k));
    toward(colA.current, p.sparkA, k); toward(colB.current, p.sparkB, k);
    [sa.current, sb.current].forEach((s, i) => { const u = s?.material?.uniforms?.color; if (u) u.value.copy(i ? colB.current : colA.current); });
    // Sigue al ratón con inercia
    group.current.rotation.y += (state.pointer.x * 0.5 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-state.pointer.y * 0.3 - group.current.rotation.x) * 0.05;
    ring.current.rotation.z = t * 0.25;
    ring.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.12;
    orbit.current.rotation.y = t * 0.22;
  });

  const p0 = PALETTE[theme];
  return (
    <>
      <Environment key={theme} resolution={256} background={false}>
        <Lightformer form="rect" intensity={p0.envI} color={p0.env[0]} position={[-4, 3, 4]} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={p0.envI} color={p0.env[1]} position={[5, -1, 3]} scale={[4, 6, 1]} />
        <Lightformer form="ring" intensity={p0.envI * 1.4} color={p0.env[2]} position={[0, 4, -3]} scale={5} />
      </Environment>
      <ambientLight intensity={theme === 'dark' ? 0.35 : 0.8} />
      <group ref={group}>
        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={1.1}>
          <mesh scale={1.55}>
            <sphereGeometry args={[1, 96, 96]} />
            <MeshDistortMaterial ref={blobMat} color={p0.blob} distort={0.42} speed={1.6} roughness={0.12} metalness={0.1} clearcoat={1} clearcoatRoughness={0.05} iridescence={0.8} iridescenceIOR={1.4} envMapIntensity={1.2} />
          </mesh>
        </Float>
        <mesh ref={ring} scale={1}>
          <torusGeometry args={[2.55, 0.035, 24, 160]} />
          <meshStandardMaterial ref={ringMat} color={p0.ring} metalness={0.9} roughness={0.2} />
        </mesh>
        <group ref={orbit}>
          {PEARLS.map((pl, i) => (
            <mesh key={i} position={[Math.cos(pl.a) * pl.r, pl.y * 1.6, Math.sin(pl.a) * pl.r]} scale={pl.s * 1.6}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial ref={(m) => { pearlMats.current[i] = m; }} color={i % 2 ? p0.pearl2 : p0.pearl} roughness={0.15} metalness={0.35} />
            </mesh>
          ))}
        </group>
        <Sparkles ref={sa} count={80} scale={[12, 5, 5]} size={5} speed={0.35} opacity={0.9} color={colA.current} />
        <Sparkles ref={sb} count={50} scale={[11, 4.5, 4]} size={3} speed={0.25} opacity={0.8} color={colB.current} position={[0, 0, 1]} />
      </group>
    </>
  );
}

export default function Scene3D({ theme, onReady }: { theme: Theme; onReady?: () => void }) {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 6.6], fov: 42 }} style={{ position: 'absolute', inset: 0 }} onCreated={onReady}>
      <Rig theme={theme} />
    </Canvas>
  );
}
