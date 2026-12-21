import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, useFit, usePointerTilt } from '../helpers.js';

const POINTS = 64;
const LINK_DISTANCE = 1.45;

// Signature piece on the home page: a faceted metallic core inside three turning
// rings, wrapped in a particle network that leans away from the pointer.
export default function HeroScene({ still }) {
  const group = useRef();
  const core = useRef();
  const rings = [useRef(), useRef(), useRef()];
  const points = useRef();
  const lines = useRef();
  useFit(8.6, 6.4);
  usePointerTilt(group, { x: 0.35, y: 0.22, baseX: 0.1, baseY: -0.2, still });

  const net = useMemo(() => {
    const base = [];
    for (let i = 0; i < POINTS; i++) {
      const a = i * 2.39996; // golden angle: an even spread with no visible pattern
      const r = 2.45 + ((i * 7) % 11) / 11 * 1.6;
      base.push(new THREE.Vector3(Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.82, Math.sin(i * 3.7) * 0.9));
    }
    return { base, pos: new Float32Array(POINTS * 3), seg: new Float32Array(POINTS * 8 * 3) };
  }, []);

  useFrame((state, delta) => {
    const t = still ? 0 : state.clock.elapsedTime;
    if (!still) {
      core.current.rotation.y += delta * 0.5;
      core.current.rotation.x += delta * 0.22;
      rings[0].current.rotation.z += delta * 0.35;
      rings[1].current.rotation.z -= delta * 0.5;
      rings[2].current.rotation.z += delta * 0.7;
    }
    const px = state.pointer.x * 4.3;
    const py = state.pointer.y * 3.2;
    for (let i = 0; i < POINTS; i++) {
      const b = net.base[i];
      let x = b.x + Math.sin(t * 0.5 + i) * 0.12;
      let y = b.y + Math.cos(t * 0.4 + i * 1.7) * 0.12;
      const dx = x - px;
      const dy = y - py;
      const d = Math.hypot(dx, dy);
      if (d < 1.4 && d > 0.001) {
        const push = (1.4 - d) * 0.45;
        x += (dx / d) * push;
        y += (dy / d) * push;
      }
      net.pos[i * 3] = x;
      net.pos[i * 3 + 1] = y;
      net.pos[i * 3 + 2] = b.z;
    }
    let n = 0;
    for (let i = 0; i < POINTS; i++) {
      for (let j = i + 1; j < POINTS && n < net.seg.length - 6; j++) {
        const dx = net.pos[i * 3] - net.pos[j * 3];
        const dy = net.pos[i * 3 + 1] - net.pos[j * 3 + 1];
        if (dx * dx + dy * dy < LINK_DISTANCE * LINK_DISTANCE) {
          net.seg.set([net.pos[i * 3], net.pos[i * 3 + 1], net.pos[i * 3 + 2], net.pos[j * 3], net.pos[j * 3 + 1], net.pos[j * 3 + 2]], n);
          n += 6;
        }
      }
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    lines.current.geometry.attributes.position.needsUpdate = true;
    lines.current.geometry.setDrawRange(0, n / 3);
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={COLORS.cyan} />

      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.pos, 3]} />
        </bufferGeometry>
        <pointsMaterial color={COLORS.electric} size={0.07} sizeAttenuation transparent opacity={0.9} />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.seg, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={COLORS.electric} transparent opacity={0.28} />
      </lineSegments>

      <group ref={group}>
        <mesh ref={core}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial color={COLORS.electric} metalness={1} roughness={0.12} flatShading envMapIntensity={1.6} />
        </mesh>
        <group rotation={[1.25, 0, 0]}>
          <mesh ref={rings[0]}>
            <torusGeometry args={[2.15, 0.05, 20, 120]} />
            <meshStandardMaterial color={COLORS.navy} metalness={1} roughness={0.18} envMapIntensity={1.5} />
          </mesh>
        </group>
        <group rotation={[0.25, 1.1, 0.3]}>
          <mesh ref={rings[1]}>
            <torusGeometry args={[1.7, 0.07, 20, 110]} />
            <meshStandardMaterial color={COLORS.electric} metalness={1} roughness={0.16} envMapIntensity={1.5} />
          </mesh>
        </group>
        <group rotation={[0.45, -0.5, 0.9]}>
          <mesh ref={rings[2]}>
            <torusGeometry args={[1.36, 0.045, 20, 100]} />
            <meshStandardMaterial color={COLORS.ice} metalness={1} roughness={0.2} envMapIntensity={1.4} />
          </mesh>
        </group>
      </group>
    </>
  );
}
