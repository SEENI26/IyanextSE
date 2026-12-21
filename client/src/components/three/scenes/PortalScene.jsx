import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, useCanvasTexture, useFit, usePointerTilt } from '../helpers.js';

const FRAMES = 7;
const GAP = 1.5;

// "Our future vision": doorways receding into the distance, drifting toward the viewer.
export default function PortalScene({ still }) {
  const group = useRef();
  const frames = useRef([]);
  // A rectangular doorway: an outer outline with the middle cut out.
  const frame = useMemo(() => {
    const w = 1.5, h = 2.1, t = 0.05;
    const shape = new THREE.Shape([new THREE.Vector2(-w, -h), new THREE.Vector2(w, -h), new THREE.Vector2(w, h), new THREE.Vector2(-w, h)]);
    shape.holes.push(new THREE.Path([new THREE.Vector2(-w + t, -h + t), new THREE.Vector2(-w + t, h - t), new THREE.Vector2(w - t, h - t), new THREE.Vector2(w - t, -h + t)]));
    return new THREE.ShapeGeometry(shape);
  }, []);
  const glow = useCanvasTexture((ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(98,217,245,0.9)');
    g.addColorStop(0.4, 'rgba(22,119,232,0.45)');
    g.addColorStop(1, 'rgba(22,119,232,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  useFit(5.2, 5.2);
  usePointerTilt(group, { x: 0.25, y: 0.15, baseY: -0.35, still });

  useFrame((state) => {
    const shift = still ? 0 : (state.clock.elapsedTime * 0.35) % GAP;
    frames.current.forEach((line, i) => {
      if (!line) return;
      const z = -i * GAP + shift;
      line.position.z = z;
      line.material.opacity = THREE.MathUtils.clamp(1 - Math.abs(z) / (FRAMES * GAP), 0, 1) * (i === 0 ? 1 - shift / GAP : 1);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: FRAMES }, (_, i) => (
        <mesh key={i} ref={(el) => { frames.current[i] = el; }} geometry={frame}>
          <meshBasicMaterial color={i % 2 ? COLORS.electric : COLORS.cyan} transparent side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, 0, -FRAMES * GAP]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial map={glow} transparent depthWrite={false} />
      </mesh>
      <gridHelper args={[14, 14, COLORS.electric, COLORS.electric]} position={[0, -2.1, -5]} material-transparent material-opacity={0.25} />
    </group>
  );
}
