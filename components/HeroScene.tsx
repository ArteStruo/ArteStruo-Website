'use client';

/*
  The Varietic "V", built in 3D from the logo's own geometry.
  A lacquered green-black arm and three satin strips (vermilion, amber, teal)
  fly in from different directions and lock into one V on load: many services,
  one solution. Then the strips breathe in turn while five small shapes, one per
  service (web, apps, software, AI, automation), orbit the mark. The pointer
  tilts the whole piece gently.
*/

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const INK = '#1a2b28';
const VERMILION = '#d4471f';
const AMBER = '#e9a23b';
const TEAL = '#1e7f72';
const PAPER = '#f5f2ee';
const ASSEMBLE = 1.9; // seconds

const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 4);

/* Logo polygons in its 64 x 64 box (public/brand/varietic-mark.svg). */
const LEFT: [number, number][] = [[4.42, 8], [19.58, 8], [39.58, 56], [24.42, 56]];
const STRIPS: [number, number][][] = [
  [[44.42, 8], [48.68, 8], [28.68, 56], [24.42, 56]],
  [[49.87, 8], [54.13, 8], [34.13, 56], [29.87, 56]],
  [[55.32, 8], [59.58, 8], [39.58, 56], [35.32, 56]],
];
const S = 0.08; // logo px to world units: the V is 4.4 wide and 3.84 tall

function extrude(poly: [number, number][], depth: number) {
  const shape = new THREE.Shape();
  poly.forEach(([x, y], i) => {
    const px = (x - 32) * S;
    const py = (32 - y) * S;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 5,
  });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return g;
}

/* Where each piece starts before it flies in: offset, spin. */
const FROM = [
  { p: [-2.2, -2.6, -1.6], r: [0, 0, 0.6], delay: 0 },
  { p: [2.8, 2.4, 1.2], r: [0.4, -1.4, 0], delay: 0.18 },
  { p: [3.6, -0.6, -2.2], r: [-0.6, 1.2, 0.3], delay: 0.32 },
  { p: [1.4, 3.4, -1.0], r: [1.0, 0.4, -0.5], delay: 0.46 },
] as const;

function Mark({ animate, reduced }: { animate: boolean; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group | null)[]>([]);
  const t0 = useRef<number | null>(null);
  const clock = useRef(0);

  const geos = useMemo(
    () => [extrude(LEFT, 0.5), ...STRIPS.map((p) => extrude(p, 0.34))],
    [],
  );
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);

  useFrame((state, delta) => {
    if (!root.current) return;
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    if (animate) clock.current += delta;

    parts.current.forEach((g, i) => {
      if (!g) return;
      const f = FROM[i];
      const p = reduced ? 1 : easeOut((t - f.delay) / ASSEMBLE);
      const q = 1 - p;
      // Resting depth: the ink arm sits in front, the strips step back behind it
      const restZ = i === 0 ? 0.12 : -0.14 - (i - 1) * 0.04;
      // Idle: the strips breathe forward in turn once assembled
      const breathe = i > 0 && animate && p >= 1 ? Math.sin(clock.current * 1.1 - i * 0.9) * 0.07 : 0;
      g.position.set(f.p[0] * q, f.p[1] * q, restZ + f.p[2] * q + breathe);
      g.rotation.set(f.r[0] * q, f.r[1] * q, f.r[2] * q);
    });

    // Slow sway plus pointer tilt
    const idle = animate ? Math.sin(clock.current * 0.35) * 0.2 : 0;
    const targetY = idle + state.pointer.x * 0.3;
    const targetX = -state.pointer.y * 0.12;
    const k = 1 - Math.exp(-delta * 3);
    root.current.rotation.y += (targetY - root.current.rotation.y) * k;
    root.current.rotation.x += (targetX - root.current.rotation.x) * k;
    root.current.position.y = animate ? Math.sin(clock.current * 0.8) * 0.05 : 0;
  });

  const satin = { roughness: 0.42, metalness: 0, clearcoat: 0.45, clearcoatRoughness: 0.3, envMapIntensity: 0.75 };

  return (
    <group ref={root}>
      <group ref={(el) => { parts.current[0] = el; }}>
        <mesh geometry={geos[0]} castShadow>
          <meshPhysicalMaterial color={INK} metalness={0.2} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.22} envMapIntensity={0.7} />
        </mesh>
      </group>
      {[VERMILION, AMBER, TEAL].map((c, i) => (
        <group key={c} ref={(el) => { parts.current[i + 1] = el; }}>
          <mesh geometry={geos[i + 1]} castShadow>
            <meshPhysicalMaterial color={c} {...satin} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* One thin ring and five small shapes, one per service. */
function Orbit({ animate }: { animate: boolean }) {
  const items = useRef<THREE.Group>(null);
  const time = useRef(0);
  const aspect = useThree((s) => s.size.width / Math.max(s.size.height, 1));
  const r = aspect < 1.4 ? 2.45 : 3.7;

  useFrame((_, delta) => {
    if (animate) time.current += delta;
    const g = items.current;
    if (!g) return;
    g.children.forEach((child, i) => {
      const a = time.current * 0.2 + (i * Math.PI * 2) / 5;
      child.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      child.rotation.set(time.current * 0.6 + i, time.current * 0.4 + i * 0.7, 0);
    });
  });

  const mat = (color: string, rough = 0.3) => (
    <meshPhysicalMaterial color={color} roughness={rough} metalness={0.05} clearcoat={0.6} clearcoatRoughness={0.2} />
  );

  return (
    <group position={[0, -0.2, 0]} rotation={[1.34, 0, -0.1]}>
      <mesh>
        <torusGeometry args={[r, 0.007, 8, 240]} />
        <meshStandardMaterial color="#8f877d" metalness={0.6} roughness={0.35} transparent opacity={0.75} />
      </mesh>
      <group ref={items} rotation={[Math.PI / 2, 0, 0]}>
        {/* web */}
        <mesh><icosahedronGeometry args={[0.15, 0]} />{mat(VERMILION)}</mesh>
        {/* apps */}
        <RoundedBox args={[0.17, 0.28, 0.05]} radius={0.03} smoothness={3}>{mat(PAPER, 0.4)}</RoundedBox>
        {/* software */}
        <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.04} smoothness={3}>{mat(TEAL)}</RoundedBox>
        {/* AI */}
        <mesh><torusGeometry args={[0.12, 0.045, 16, 40]} />{mat(AMBER)}</mesh>
        {/* automation */}
        <mesh><octahedronGeometry args={[0.15, 0]} />{mat(INK, 0.2)}</mesh>
      </group>
    </group>
  );
}

/** Keep the mark (and most of the ring) in frame at any stage aspect. */
function Framing() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const needH = 5.0; // mark height plus air
    const needW = aspect < 1.4 ? 6.0 : 8.8; // phones keep the mark, wide stages keep the ring
    const height = Math.max(needH, needW / aspect);
    camera.position.set(0, 0.3, height / (2 * halfTan) + 0.4);
    camera.lookAt(0, -0.05, 0);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const fired = useRef(false);
  useFrame(() => {
    if (!fired.current) {
      fired.current = true;
      requestAnimationFrame(onReady);
    }
  });
  return null;
}

export default function HeroScene({
  animate,
  reduced,
  onReady,
  onFail,
}: {
  animate: boolean;
  reduced: boolean;
  onReady: () => void;
  onFail: () => void;
}) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.75]}
      frameloop={animate ? 'always' : 'demand'}
      camera={{ position: [0, 0.3, 10], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      onCreated={({ gl }) => {
        // A shader that fails to compile (strict GPUs, old drivers) falls back to the still poster
        gl.debug.checkShaderErrors = true;
        gl.debug.onShaderError = () => onFail();
        gl.domElement.addEventListener('webglcontextlost', () => onFail(), { once: true });
      }}
    >
      <Framing />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} />
      <directionalLight position={[-6, 2, -2]} intensity={0.5} color="#ffd9c4" />

      <Environment resolution={256}>
        <color attach="background" args={['#5d5750']} />
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 3]} rotation={[0, Math.PI / 2.5, 0]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#ffe2cf" position={[5, 0, 2]} rotation={[0, -Math.PI / 2.5, 0]} scale={[6, 4, 1]} />
        {/* Behind the camera: what the flat front faces mirror */}
        <Lightformer form="rect" intensity={1.1} position={[-3, 2.5, 9]} rotation={[0, Math.PI, 0]} scale={[9, 5, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#f5ebe0" position={[4, -2.5, 9]} rotation={[0, Math.PI, 0]} scale={[6, 3, 1]} />
      </Environment>

      <Mark animate={animate} reduced={reduced} />
      <Orbit animate={animate} />

      <ContactShadows position={[0, -2.3, 0]} opacity={0.3} scale={12} blur={2.6} far={3.5} color="#12201e" />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
