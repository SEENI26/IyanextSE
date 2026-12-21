import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, useCanvasTexture, useFit, usePointerTilt } from '../helpers.js';

// Line icons drawn on a 24-unit grid, matching the icons used in the page.
const ICONS = {
  mail: (c) => { c.strokeRect(3, 5, 18, 14); c.beginPath(); c.moveTo(3, 7); c.lineTo(12, 13); c.lineTo(21, 7); c.stroke(); },
  chat: (c) => { c.beginPath(); c.moveTo(4, 5); c.lineTo(20, 5); c.lineTo(20, 16); c.lineTo(10, 16); c.lineTo(5, 20); c.lineTo(5, 16); c.lineTo(4, 16); c.closePath(); c.stroke(); },
  phone: (c) => { c.beginPath(); c.moveTo(6, 4); c.lineTo(9, 4); c.lineTo(11, 9); c.lineTo(8.5, 10.5); c.quadraticCurveTo(10, 14, 13.5, 15.5); c.lineTo(15, 13); c.lineTo(20, 15); c.lineTo(20, 18); c.quadraticCurveTo(20, 20, 18, 20); c.quadraticCurveTo(6, 19, 4, 6); c.quadraticCurveTo(4, 4, 6, 4); c.stroke(); },
  globe: (c) => { c.beginPath(); c.arc(12, 12, 8.5, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.ellipse(12, 12, 3.6, 8.5, 0, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(3.5, 12); c.lineTo(20.5, 12); c.stroke(); },
};

function Chip({ icon, angle, radius }) {
  const texture = useCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.translate(w / 2 - 12 * 3.4, h / 2 - 12 * 3.4);
    ctx.scale(3.4, 3.4);
    ctx.lineWidth = 1.7;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FFFFFF';
    ICONS[icon](ctx);
    ctx.restore();
  }, [icon], 192, 192);
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  const spoke = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, 0, z)]);
    const line = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color: COLORS.cyan, dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: 0.7 }));
    line.computeLineDistances();
    return line;
  }, [x, z]);
  return (
    <>
      <primitive object={spoke} />
      <sprite position={[x, 0, z]} scale={[0.95, 0.95, 1]}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
    </>
  );
}

// Contact page centrepiece: four ways to reach IYANEXT orbiting one glowing core.
export default function ContactScene({ still }) {
  const tilt = useRef();
  const orbit = useRef();
  const ring = useRef();
  useFit(6.6, 4.4);
  usePointerTilt(tilt, { x: 0.3, y: 0.2, still });

  useFrame((_, delta) => {
    if (still) return;
    orbit.current.rotation.y += delta * 0.22;
    ring.current.rotation.z -= delta * 0.4;
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 5]} intensity={2} />
      <group ref={tilt}>
        <mesh>
          <sphereGeometry args={[0.85, 48, 48]} />
          <meshStandardMaterial color={COLORS.electric} emissive={COLORS.electric} emissiveIntensity={0.55} metalness={0.3} roughness={0.25} />
        </mesh>
        <pointLight intensity={14} color={COLORS.cyan} distance={7} />
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh ref={ring}>
            <torusGeometry args={[1.45, 0.018, 12, 96]} />
            <meshBasicMaterial color={COLORS.cyan} />
          </mesh>
        </group>
        <group ref={orbit}>
          {['mail', 'chat', 'phone', 'globe'].map((icon, i) => (
            <Chip key={icon} icon={icon} angle={(i * Math.PI) / 2} radius={2.35} />
          ))}
        </group>
      </group>
    </>
  );
}
