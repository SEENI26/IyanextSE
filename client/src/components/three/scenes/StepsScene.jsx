import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { COLORS, damp, drawLabel, setCursor, useCanvasTexture, useFit } from '../helpers.js';

const STEPS = 5;

function Step({ index, active, onPick, still }) {
  const group = useRef();
  const height = 0.8 + index * 0.75;
  const label = useCanvasTexture((ctx, w, h) => drawLabel(ctx, w, h, '0' + (index + 1), { color: active ? COLORS.deep : COLORS.navy, size: 0.62 }), [index, active], 128, 128);
  useFrame((_, delta) => {
    group.current.position.y = still ? (active ? 0.35 : 0) : damp(group.current.position.y, active ? 0.35 : 0, 8, delta);
  });
  return (
    <group position={[0, 0, ((STEPS - 1) / 2 - index) * 1.6]}>
      <group ref={group}>
        <mesh
          position={[0, height / 2, 0]}
          onPointerOver={(e) => { e.stopPropagation(); setCursor(true); }}
          onPointerOut={() => setCursor(false)}
          onClick={(e) => { e.stopPropagation(); onPick(index); }}
        >
          <boxGeometry args={[2.4, height, 1.6]} />
          <meshStandardMaterial attach="material-0" color={active ? COLORS.mid : COLORS.navy} />
          <meshStandardMaterial attach="material-1" color={COLORS.navy} />
          <meshStandardMaterial attach="material-2" color={active ? COLORS.cyan : '#DCEBFF'} />
          <meshStandardMaterial attach="material-3" color={COLORS.navy} />
          <meshStandardMaterial attach="material-4" color={active ? COLORS.electric : COLORS.electric} metalness={0.4} roughness={0.35} />
          <meshStandardMaterial attach="material-5" color={COLORS.navy} />
        </mesh>
        <mesh position={[0, height + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.1, 1.1]} />
          <meshBasicMaterial map={label} transparent />
        </mesh>
      </group>
    </group>
  );
}

// "Development process": five steps climbing a staircase. Click a step to read it.
export default function StepsScene({ selected = 0, onSelect, still }) {
  useFit(12.5, 10.5);
  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[6, 12, 2]} intensity={2.4} />
      <group position={[0, -2.6, 0]}>
        <gridHelper args={[12, 12, '#B9D0EE', '#B9D0EE']} position={[0, 0, 0]} />
        {Array.from({ length: STEPS }, (_, i) => (
          <Step key={i} index={i} active={i === selected} onPick={(n) => onSelect && onSelect(n)} still={still} />
        ))}
      </group>
    </>
  );
}
