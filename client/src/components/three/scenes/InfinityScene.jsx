import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, useFit, usePointerTilt } from '../helpers.js';

// A lemniscate that crosses over itself, so the tube reads as one continuous loop.
class LoopCurve extends THREE.Curve {
  getPoint(u, target = new THREE.Vector3()) {
    const t = u * Math.PI * 2;
    const s = Math.sin(t);
    const d = 1 + s * s;
    return target.set((2.6 * Math.cos(t)) / d, (2.6 * s * Math.cos(t)) / d, 0.42 * Math.sin(t));
  }
}

export default function InfinityScene({ still }) {
  const group = useRef();
  const light = useRef();
  const dots = useRef();
  const curve = useMemo(() => new LoopCurve(), []);
  const particles = useMemo(() => {
    const a = new Float32Array(18 * 3);
    for (let i = 0; i < 18; i++) a.set([Math.sin(i * 9.1) * 3.6, Math.cos(i * 5.3) * 1.9, Math.sin(i * 2.7) * 1.2], i * 3);
    return a;
  }, []);
  useFit(7.4, 4.4);
  usePointerTilt(group, { x: 0.3, y: 0.2, baseX: -0.28, still });

  useFrame((state) => {
    const t = still ? 0.12 : (state.clock.elapsedTime * 0.11) % 1;
    curve.getPoint(t, light.current.position);
    if (!still) dots.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} />
      <group ref={group}>
        <mesh>
          <tubeGeometry args={[curve, 220, 0.2, 20, true]} />
          <meshStandardMaterial color={COLORS.electric} metalness={1} roughness={0.2} envMapIntensity={1.3} />
        </mesh>
        <group ref={light}>
          <pointLight intensity={18} color={COLORS.cyan} distance={5} />
          <mesh>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshBasicMaterial color={COLORS.ice} />
          </mesh>
        </group>
        <points ref={dots}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particles, 3]} />
          </bufferGeometry>
          <pointsMaterial color={COLORS.cyan} size={0.07} transparent opacity={0.85} />
        </points>
      </group>
    </>
  );
}
