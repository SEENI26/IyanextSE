import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, damp, drawLabel, setCursor, useCanvasTexture, useFit } from '../helpers.js';

const RADIUS = 3.7;

const metal = { color: COLORS.electric, metalness: 0.9, roughness: 0.22, envMapIntensity: 1.4 };
const Metal = (props) => <meshStandardMaterial {...metal} {...props} />;
const Glass = ({ opacity = 0.4, color = COLORS.cyan }) => <meshStandardMaterial color={color} transparent opacity={opacity} roughness={0.1} metalness={0.2} />;
const Flat = ({ color }) => <meshBasicMaterial color={color} />;

// Slow idle spin for parts of an object.
function Spin({ speed = 0.6, axis = 'y', still, children, ...props }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!still) ref.current.rotation[axis] += delta * speed;
  });
  return <group ref={ref} {...props}>{children}</group>;
}

// One object per service. Each is built from primitives, so nothing is downloaded.
const OBJECTS = [
  {
    label: 'Websites',
    Model: () => (
      <>
        <mesh position={[0.16, 0.1, -0.3]}><boxGeometry args={[1.5, 1, 0.04]} /><Glass opacity={0.3} /></mesh>
        <mesh position={[0.08, 0.05, -0.15]}><boxGeometry args={[1.5, 1, 0.04]} /><Glass opacity={0.5} /></mesh>
        <mesh><boxGeometry args={[1.5, 1, 0.05]} /><meshStandardMaterial color={COLORS.ice} roughness={0.4} /></mesh>
        <mesh position={[0, 0.41, 0.03]}><boxGeometry args={[1.5, 0.18, 0.02]} /><Flat color={COLORS.cyan} /></mesh>
        {[0.12, -0.1, -0.3].map((y, i) => (
          <mesh key={y} position={[-0.15 + i * 0.1 - 0.1, y, 0.03]}><boxGeometry args={[0.9 - i * 0.2, 0.09, 0.02]} /><Flat color={COLORS.electric} /></mesh>
        ))}
      </>
    ),
  },
  {
    label: 'Custom software',
    Model: ({ still }) => {
      const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)), []);
      return (
        <Spin speed={0.5} still={still} rotation={[0.5, 0.6, 0]}>
          <mesh><boxGeometry args={[1, 1, 1]} /><Metal /></mesh>
          <lineSegments geometry={edges}><lineBasicMaterial color={COLORS.ice} /></lineSegments>
        </Spin>
      );
    },
  },
  {
    label: 'Mobile apps',
    Model: () => (
      <group rotation={[0, -0.35, 0.08]}>
        <mesh><boxGeometry args={[0.74, 1.44, 0.1]} /><meshStandardMaterial color={COLORS.deep} metalness={0.6} roughness={0.3} /></mesh>
        <mesh position={[0, 0, 0.055]}><boxGeometry args={[0.64, 1.3, 0.01]} /><Flat color={COLORS.ice} /></mesh>
        <mesh position={[-0.1, 0.45, 0.065]}><boxGeometry args={[0.32, 0.09, 0.01]} /><Flat color={COLORS.cyan} /></mesh>
        <mesh position={[0, 0.2, 0.065]}><boxGeometry args={[0.5, 0.26, 0.01]} /><Flat color={COLORS.electric} /></mesh>
        <mesh position={[0, -0.1, 0.065]}><boxGeometry args={[0.5, 0.08, 0.01]} /><Flat color="#9CC4F5" /></mesh>
      </group>
    ),
  },
  {
    label: 'AI',
    Model: ({ still }) => (
      <>
        <mesh><sphereGeometry args={[0.27, 24, 24]} /><meshStandardMaterial color={COLORS.cyan} emissive={COLORS.cyan} emissiveIntensity={0.8} /></mesh>
        {[[1.2, 0, 0], [0.4, 1.1, 0.4], [0.4, -1.1, -0.4]].map((r, i) => (
          <group key={i} rotation={r}>
            <Spin axis="z" speed={0.9 + i * 0.3} still={still}>
              <mesh><torusGeometry args={[0.72, 0.022, 10, 64]} /><Flat color={[COLORS.cyan, COLORS.electric, COLORS.ice][i]} /></mesh>
              <mesh position={[0.72, 0, 0]}><sphereGeometry args={[0.06, 10, 10]} /><Flat color={COLORS.ice} /></mesh>
            </Spin>
          </group>
        ))}
      </>
    ),
  },
  {
    label: 'Document extraction',
    Model: ({ still }) => {
      const scan = useRef();
      // A small floor plan drawn on the sheet: outer walls and two partitions.
      const plan = useMemo(() => {
        const pts = [
          [-0.34, -0.52], [0.34, -0.52], [0.34, -0.52], [0.34, 0], [0.34, 0], [-0.34, 0], [-0.34, 0], [-0.34, -0.52],
          [0.02, -0.52], [0.02, -0.2], [-0.34, -0.22], [0.16, -0.22],
        ].map(([x, y]) => new THREE.Vector3(x, y, 0.03));
        return new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: COLORS.mid }));
      }, []);
      useFrame((state) => {
        if (!still) scan.current.position.y = -0.26 + Math.sin(state.clock.elapsedTime * 1.3) * 0.24;
      });
      return (
        <group rotation={[0, -0.3, 0.05]}>
          <mesh position={[0.1, 0.07, -0.16]}><boxGeometry args={[1, 1.36, 0.03]} /><Glass opacity={0.35} /></mesh>
          <mesh><boxGeometry args={[1, 1.36, 0.04]} /><meshStandardMaterial color={COLORS.ice} roughness={0.4} /></mesh>
          <mesh position={[-0.17, 0.5, 0.025]}><boxGeometry args={[0.42, 0.09, 0.02]} /><Flat color={COLORS.cyan} /></mesh>
          <mesh position={[-0.06, 0.32, 0.025]}><boxGeometry args={[0.64, 0.05, 0.02]} /><Flat color="#9CC4F5" /></mesh>
          <mesh position={[-0.13, 0.2, 0.025]}><boxGeometry args={[0.5, 0.05, 0.02]} /><Flat color="#9CC4F5" /></mesh>
          <primitive object={plan} />
          <mesh ref={scan} position={[0, -0.26, 0.04]}><boxGeometry args={[0.84, 0.035, 0.01]} /><Flat color={COLORS.electric} /></mesh>
        </group>
      );
    },
  },
  {
    label: 'Voice AI',
    Model: ({ still }) => {
      const bars = useRef([]);
      useFrame((state) => {
        if (still) return;
        const t = state.clock.elapsedTime;
        bars.current.forEach((bar, i) => {
          if (bar) bar.scale.y = 0.5 + Math.abs(Math.sin(t * 2.4 + i * 1.1)) * 0.8;
        });
      });
      return (
        <>
          <mesh position={[0, 0.22, 0]}><capsuleGeometry args={[0.23, 0.42, 6, 20]} /><Metal color={COLORS.cyan} /></mesh>
          <mesh position={[0, 0.12, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.4, 0.035, 10, 32, Math.PI]} /><Flat color={COLORS.ice} /></mesh>
          <mesh position={[0, -0.42, 0]}><cylinderGeometry args={[0.035, 0.035, 0.3, 10]} /><Flat color={COLORS.ice} /></mesh>
          <mesh position={[0, -0.6, 0]}><boxGeometry args={[0.5, 0.06, 0.22]} /><Metal /></mesh>
          {[-0.76, -0.6, 0.6, 0.76].map((x, i) => (
            <mesh key={x} ref={(m) => { bars.current[i] = m; }} position={[x, 0.14, 0]}><boxGeometry args={[0.07, 0.4, 0.07]} /><Flat color={i % 2 ? COLORS.cyan : COLORS.ice} /></mesh>
          ))}
        </>
      );
    },
  },
  {
    label: 'Number plates',
    Model: ({ still }) => {
      const frame = useRef();
      useFrame((state) => {
        if (!still) frame.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05);
      });
      return (
        <group rotation={[0, -0.25, 0]}>
          <mesh position={[0, 0, -0.03]}><boxGeometry args={[1.36, 0.68, 0.05]} /><Metal color={COLORS.deep} /></mesh>
          <mesh><boxGeometry args={[1.26, 0.58, 0.05]} /><meshStandardMaterial color={COLORS.white} roughness={0.45} /></mesh>
          {[-0.46, -0.3, -0.14, 0.1, 0.26, 0.42].map((x) => (
            <mesh key={x} position={[x, 0, 0.035]}><boxGeometry args={[0.1, 0.28, 0.02]} /><Flat color={COLORS.deep} /></mesh>
          ))}
          {/* Detection frame: four corner brackets around the plate. */}
          <group ref={frame} position={[0, 0, 0.12]}>
            {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => (
              <group key={`${sx}${sy}`} position={[sx * 0.82, sy * 0.5, 0]}>
                <mesh position={[-sx * 0.11, 0, 0]}><boxGeometry args={[0.26, 0.045, 0.02]} /><Flat color={COLORS.cyan} /></mesh>
                <mesh position={[0, -sy * 0.11, 0]}><boxGeometry args={[0.045, 0.26, 0.02]} /><Flat color={COLORS.cyan} /></mesh>
              </group>
            ))}
          </group>
        </group>
      );
    },
  },
  {
    label: 'Resume analyser',
    Model: ({ still }) => (
      <group rotation={[0, -0.3, 0.05]}>
        <mesh><boxGeometry args={[0.96, 1.32, 0.04]} /><meshStandardMaterial color={COLORS.ice} roughness={0.4} /></mesh>
        <mesh position={[-0.28, 0.44, 0.03]} scale={[1, 1, 0.15]}><sphereGeometry args={[0.12, 20, 20]} /><Flat color={COLORS.electric} /></mesh>
        <mesh position={[0.14, 0.49, 0.025]}><boxGeometry args={[0.42, 0.06, 0.02]} /><Flat color={COLORS.mid} /></mesh>
        <mesh position={[0.07, 0.38, 0.025]}><boxGeometry args={[0.28, 0.045, 0.02]} /><Flat color="#9CC4F5" /></mesh>
        <mesh position={[-0.04, 0.16, 0.025]}><boxGeometry args={[0.72, 0.045, 0.02]} /><Flat color="#9CC4F5" /></mesh>
        <mesh position={[-0.1, 0.04, 0.025]}><boxGeometry args={[0.6, 0.045, 0.02]} /><Flat color={COLORS.cyan} /></mesh>
        <mesh position={[-0.06, -0.08, 0.025]}><boxGeometry args={[0.68, 0.045, 0.02]} /><Flat color="#9CC4F5" /></mesh>
        {/* Score ring: a dark disc with a three-quarter arc turning around it. */}
        <group position={[0.3, -0.4, 0.14]}>
          <mesh scale={[1, 1, 0.12]}><sphereGeometry args={[0.3, 28, 28]} /><Flat color={COLORS.deep} /></mesh>
          <Spin axis="z" speed={0.9} still={still}>
            <mesh position={[0, 0, 0.04]}><torusGeometry args={[0.24, 0.05, 10, 40, Math.PI * 1.5]} /><Flat color={COLORS.cyan} /></mesh>
          </Spin>
        </group>
      </group>
    ),
  },
  {
    label: 'Automation',
    Model: ({ still }) => (
      <>
        <Spin axis="z" speed={0.8} still={still} position={[-0.36, 0.12, 0]}>
          <mesh><torusGeometry args={[0.44, 0.11, 6, 8]} /><Metal /></mesh>
        </Spin>
        <Spin axis="z" speed={-0.8} still={still} position={[0.42, -0.14, 0.05]}>
          <mesh><torusGeometry args={[0.36, 0.1, 6, 8]} /><Metal color={COLORS.cyan} /></mesh>
        </Spin>
      </>
    ),
  },
  {
    label: 'Marketing',
    Model: () => (
      <>
        {[0.5, 0.85, 1.2].map((h, i) => (
          <mesh key={h} position={[-0.55 + i * 0.4, -0.6 + h / 2, 0]}><boxGeometry args={[0.3, h, 0.3]} /><Metal color={[COLORS.mid, COLORS.electric, COLORS.cyan][i]} /></mesh>
        ))}
        <mesh position={[0.72, 0.5, 0]}><torusGeometry args={[0.26, 0.04, 10, 40]} /><Flat color={COLORS.ice} /></mesh>
        <mesh position={[0.72, 0.5, 0]}><sphereGeometry args={[0.09, 12, 12]} /><Flat color={COLORS.cyan} /></mesh>
      </>
    ),
  },
  {
    label: 'UI/UX',
    Model: () => (
      <group rotation={[0.55, -0.5, 0]}>
        <mesh position={[0, -0.24, 0]}><boxGeometry args={[1.3, 0.04, 0.9]} /><Glass opacity={0.35} color={COLORS.electric} /></mesh>
        <mesh><boxGeometry args={[1.3, 0.04, 0.9]} /><Glass opacity={0.55} /></mesh>
        <mesh position={[0, 0.24, 0]}><boxGeometry args={[1.3, 0.04, 0.9]} /><meshStandardMaterial color={COLORS.ice} roughness={0.4} /></mesh>
        <mesh position={[0.5, 0.5, 0.3]} rotation={[0, 0, -0.5]}><coneGeometry args={[0.11, 0.34, 4]} /><Flat color={COLORS.white} /></mesh>
      </group>
    ),
  },
  {
    label: 'Support',
    Model: () => {
      const pulse = useMemo(() => {
        const pts = [[-0.5, 0], [-0.2, 0], [-0.08, 0.26], [0.08, -0.26], [0.2, 0.08], [0.5, 0.08]].map(([x, y]) => new THREE.Vector3(x, y, 0.1));
        return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: COLORS.white }));
      }, []);
      return (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.74, 0.74, 0.16, 6]} /><Metal /></mesh>
          <primitive object={pulse} />
        </>
      );
    },
  },
];

const COUNT = OBJECTS.length;
const STEP = (Math.PI * 2) / COUNT;

function Item({ index, item, selected, turnRef, onPick, still }) {
  const body = useRef();
  const face = useRef();
  const on = index === selected;
  const gap = Math.min((index - selected + COUNT) % COUNT, (selected - index + COUNT) % COUNT);
  const label = useCanvasTexture((ctx, w, h) => drawLabel(ctx, w, h, item.label, { color: on ? COLORS.cyan : '#D6E6FB', size: 0.46, weight: 600 }), [item.label, on], 384, 64);
  const angle = index * STEP;
  const spoke = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS)]);
    const line = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color: COLORS.cyan, dashSize: 0.14, gapSize: 0.14, transparent: true, opacity: 0.45 }));
    line.computeLineDistances();
    return line;
  }, [angle]);

  useFrame((_, delta) => {
    const s = damp(body.current.scale.x, on ? 1.22 : 0.86, 6, still ? 1000 : delta);
    body.current.scale.setScalar(s);
    // Keep every object facing the camera while the ring turns underneath it.
    face.current.rotation.y = -turnRef.current;
  });

  return (
    <>
      <primitive object={spoke} />
      <group position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}>
        <group ref={face}>
          <group ref={body}>
            <item.Model still={still} />
            {/* An invisible, generous hit area so small objects are easy to pick. */}
            <mesh
              onPointerOver={(e) => { e.stopPropagation(); setCursor(true); }}
              onPointerOut={() => setCursor(false)}
              onClick={(e) => { e.stopPropagation(); onPick(index); }}
            >
              <sphereGeometry args={[0.95, 12, 12]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </group>
          <sprite position={[0, -1.25, 0]} scale={[2.4, 0.4, 1]} visible={gap <= 1}>
            <spriteMaterial map={label} transparent depthWrite={false} />
          </sprite>
        </group>
      </group>
    </>
  );
}

// Services page: one object per service orbits a shared core. The selected one turns to the front.
export default function UniverseScene({ selected = 0, onSelect, still }) {
  const ring = useRef();
  const core = useRef();
  const turn = useRef(-selected * STEP);
  const target = useRef(-selected * STEP);
  useFit(11.4, 7.6);

  // Always turn the short way round.
  useEffect(() => {
    const want = -selected * STEP;
    let d = (want - target.current) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    target.current += d;
  }, [selected]);

  useFrame((state, delta) => {
    turn.current = still ? target.current : damp(turn.current, target.current, 4.5, delta);
    ring.current.rotation.y = turn.current;
    if (!still) core.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04);
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 7, 6]} intensity={2.4} />
      <group position={[0, 0.5, 0]}>
        <mesh ref={core}>
          <sphereGeometry args={[0.62, 40, 40]} />
          <meshStandardMaterial color={COLORS.electric} emissive={COLORS.electric} emissiveIntensity={0.6} metalness={0.4} roughness={0.25} />
        </mesh>
        <pointLight intensity={16} color={COLORS.cyan} distance={8} />
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RADIUS, 0.012, 8, 120]} />
          <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.5} />
        </mesh>
        <group ref={ring}>
          {OBJECTS.map((item, i) => (
            <Item key={item.label} index={i} item={item} selected={selected} turnRef={turn} onPick={(n) => onSelect && onSelect(n)} still={still} />
          ))}
        </group>
      </group>
    </>
  );
}
