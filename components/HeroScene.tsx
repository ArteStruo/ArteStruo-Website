'use client';

/*
  The ArteStruo monogram, built in 3D.
  A lacquered navy "A" blade and a brushed-silver serif "S" fly in and lock
  together on load (the craftsmen assembling the product), then idle on two
  orbit rings whose travelling nodes stand for the five things we build:
  web, apps, software, AI and automation. The pointer tilts the whole piece gently.
*/

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, ContactShadows, Environment, Lightformer, Text3D } from '@react-three/drei';
import * as THREE from 'three';

const NAVY = '#1c3cab';
const SILVER = '#eef1f6';
const ASSEMBLE = 1.8; // seconds

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4);

/** The "A": a tall blade traced from the logo (logo px / 100, centred). */
function useBladeGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.92, -1.82); // left foot
    s.lineTo(0.03, 1.86); // apex
    s.lineTo(0.62, 0.66); // right stub end (meets the S)
    s.lineTo(0.18, 0.6); // inner corner
    s.lineTo(-0.13, 1.14); // inner notch
    s.lineTo(-1.46, -1.68); // inner foot
    s.quadraticCurveTo(-1.3, -1.8, -1.02, -1.82); // foot serif
    s.lineTo(-1.92, -1.82);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 6,
      curveSegments: 12,
    });
    g.translate(0, 0, -0.11);
    g.computeVertexNormals();
    return g;
  }, []);
}

function Monogram({ animate, reduced }: { animate: boolean; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const blade = useRef<THREE.Group>(null);
  const ess = useRef<THREE.Group>(null);
  const t0 = useRef<number | null>(null);
  const bladeGeo = useBladeGeometry();

  useFrame((state, delta) => {
    if (!root.current || !blade.current || !ess.current) return;
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    const p = reduced ? 1 : easeOut(t / ASSEMBLE);
    const pS = reduced ? 1 : easeOut((t - 0.25) / ASSEMBLE);

    // Assembly
    blade.current.position.set(-0.6 * (1 - p), -2.4 * (1 - p), -0.12 - 1.5 * (1 - p));
    blade.current.rotation.set(0, 0, 0.5 * (1 - p));
    ess.current.position.set(0.78 + 2.6 * (1 - pS), -0.6 + 0.4 * (1 - pS), 0.12 + 1.2 * (1 - pS));
    ess.current.rotation.set(0, -Math.PI * 1.1 * (1 - pS), 0);

    // Idle: slow sway plus pointer tilt
    const idle = animate ? Math.sin(t * 0.35) * 0.18 : 0;
    const targetY = idle + state.pointer.x * 0.28;
    const targetX = -state.pointer.y * 0.1;
    const k = 1 - Math.exp(-delta * 3);
    root.current.rotation.y += (targetY - root.current.rotation.y) * k;
    root.current.rotation.x += (targetX - root.current.rotation.x) * k;
    root.current.position.y = animate ? Math.sin(t * 0.8) * 0.05 : 0;
  });

  return (
    <group ref={root}>
      <group ref={blade}>
        <mesh geometry={bladeGeo} castShadow>
          <meshPhysicalMaterial
            color={NAVY}
            metalness={0.55}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.4}
          />
        </mesh>
      </group>
      <group ref={ess}>
        <Center>
          <Text3D
            font="/fonts/serif-s.typeface.json"
            size={2.7}
            height={0.32}
            curveSegments={24}
            bevelEnabled
            bevelThickness={0.05}
            bevelSize={0.03}
            bevelSegments={6}
          >
            S
            <meshPhysicalMaterial
              color={SILVER}
              metalness={1}
              roughness={0.3}
              anisotropy={0.9}
              anisotropyRotation={Math.PI / 4}
              envMapIntensity={1.25}
            />
          </Text3D>
        </Center>
      </group>
    </group>
  );
}

/** Two thin orbit rings with five travelling nodes (web, apps, software, AI, automation). */
function Orbits({ animate }: { animate: boolean }) {
  const nodes = useRef<THREE.Group>(null);
  const time = useRef(0);
  const aspect = useThree((s) => s.size.width / Math.max(s.size.height, 1));
  // Narrow stages (phones, upright tablets): tighter rings so they stay in frame
  const k = aspect < 1.4 ? 0.66 : 1;
  const ringA = 3.35 * k;
  const ringB = 4.1 * k;

  useFrame((_, delta) => {
    if (animate) time.current += delta;
    const g = nodes.current;
    if (!g) return;
    g.children.forEach((child, i) => {
      const onB = i % 2 === 1;
      const r = onB ? ringB : ringA;
      const speed = onB ? -0.16 : 0.22;
      const a = time.current * speed + (i * Math.PI * 2) / 5 + (onB ? 0.6 : 0);
      child.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    });
  });

  return (
    <group position={[0.1, -0.15, 0]} rotation={[1.36, 0, -0.08]}>
      <mesh>
        <torusGeometry args={[ringA, 0.008, 8, 220]} />
        <meshStandardMaterial color="#9aa6bd" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh rotation={[0, 0, 0.06]}>
        <torusGeometry args={[ringB, 0.006, 8, 260]} />
        <meshStandardMaterial color="#6f86d6" metalness={0.6} roughness={0.4} transparent opacity={0.7} />
      </mesh>
      <group ref={nodes} rotation={[Math.PI / 2, 0, 0]}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[i % 2 ? 0.07 : 0.095, 24, 16]} />
            <meshStandardMaterial
              color={i % 2 ? '#3a63e0' : '#f4f6fa'}
              emissive={i % 2 ? '#2347c4' : '#9fb4ff'}
              emissiveIntensity={i % 2 ? 0.9 : 0.35}
              metalness={0.3}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Keep the monogram (and most of the rings) in frame at any stage aspect. */
function Framing() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const needH = 4.6; // monogram height plus air
    const needW = aspect < 1.4 ? 5.4 : 9.4; // phones keep the monogram, wide stages keep the rings
    const height = Math.max(needH, needW / aspect);
    camera.position.set(0, 0.25, height / (2 * halfTan) + 0.4);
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
      camera={{ position: [0, 0.25, 10], fov: 30, near: 0.1, far: 60 }}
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
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-6, 2, -2]} intensity={0.6} color="#9fb4ff" />

      <Environment resolution={256}>
        <color attach="background" args={['#46526c']} />
        <Lightformer form="rect" intensity={3} position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[-5, 1, 3]} rotation={[0, Math.PI / 2.5, 0]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#b9c8ff" position={[5, 0, 2]} rotation={[0, -Math.PI / 2.5, 0]} scale={[6, 4, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[0, 0, -6]} scale={4} />
        {/* Behind the camera: what the flat front faces mirror, giving the brushed-silver sweep */}
        <Lightformer form="rect" intensity={2.4} position={[-3, 2.5, 9]} rotation={[0, Math.PI, 0]} scale={[9, 5, 1]} />
        <Lightformer form="rect" intensity={0.9} color="#dfe6f5" position={[4, -2.5, 9]} rotation={[0, Math.PI, 0]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#0b1a4a" position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
      </Environment>

      <Monogram animate={animate} reduced={reduced} />
      <Orbits animate={animate} />

      <ContactShadows position={[0, -2.15, 0]} opacity={0.32} scale={12} blur={2.6} far={3.5} color="#0b1a4a" />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
