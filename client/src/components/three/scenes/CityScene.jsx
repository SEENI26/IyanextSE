import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS, damp, drawLabel, setCursor, useCanvasTexture, useFit } from '../helpers.js';

// Building shapes. Each page maps its own keys onto these.
const KINDS = {
  school: { label: 'SCHOOL', size: [3.6, 1.5, 2], wall: '#FFFFFF', glass: COLORS.electric, roof: COLORS.ice, cols: 6, rows: 2 },
  hotel: { label: 'HOTEL', size: [2.2, 4.6, 2.2], wall: COLORS.electric, glass: COLORS.ice, roof: COLORS.electric, cols: 5, rows: 9 },
  store: { label: 'STORE', size: [2.6, 1.7, 2.2], wall: COLORS.cyan, glass: COLORS.navy, roof: '#8CE6FA', cols: 4, rows: 1 },
  boutique: { label: 'BOUTIQUE', size: [2.3, 1.5, 2], wall: COLORS.ice, glass: COLORS.cyan, roof: COLORS.electric, cols: 2, rows: 1 },
  dine: { label: 'DINE', size: [2.6, 1.3, 2.3], wall: COLORS.deep, glass: COLORS.cyan, roof: '#0A2F66', cols: 4, rows: 1 },
  hq: { label: 'HQ', size: [2, 3.4, 2], wall: '#BFEFFF', glass: COLORS.mid, roof: COLORS.ice, cols: 1, rows: 12, metal: true },
};

// World size the camera keeps in view.
const FIT = [21, 15.5];

const LAYOUTS = {
  // Home: five buildings on an even ring around the IYANEXT hub, the two tallest at the back.
  home: [
    { key: 'school', kind: 'school', at: [-5.2, 0.08], size: [2.34, 1.8, 3.12] },
    { key: 'hotel', kind: 'hotel', at: [0.08, -5.2], size: [2.34, 3.9, 2.34] },
    { key: 'store', kind: 'store', at: [4.16, -2.13], size: [2.6, 1.95, 2.6] },
    { key: 'boutique', kind: 'boutique', at: [-2.13, 4.16], size: [2.34, 1.8, 2.34] },
    { key: 'dine', kind: 'dine', at: [3.77, 3.77], size: [2.34, 1.45, 2.86], label: 'RESTAURANT', stem: 0.35 },
  ],
  solutions: [
    { key: 'stay', kind: 'hotel', at: [-0.8, -3.6] },
    { key: 'edu', kind: 'school', at: [-3.7, -0.4] },
    { key: 'retail', kind: 'store', at: [2.4, -1.2] },
    { key: 'corp', kind: 'hq', at: [4.4, -3.6] },
    { key: 'fashion', kind: 'boutique', at: [-1.4, 3.5] },
    { key: 'food', kind: 'dine', at: [3.1, 3.1] },
  ],
};

// Lettering painted flat on the roof (Solutions city).
function RoofLabel({ text, kind, width, height }) {
  const label = useCanvasTexture((ctx, cw, ch) => drawLabel(ctx, cw, ch, text, { color: kind.roof === COLORS.electric || kind.roof === '#0A2F66' ? '#FFFFFF' : COLORS.navy, size: 0.5 }), [kind, text], 256, 64);
  return (
    <mesh position={[0, height + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[Math.min(width, 2.2) * 0.9, Math.min(width, 2.2) * 0.225]} />
      <meshBasicMaterial map={label} transparent />
    </mesh>
  );
}

// An upright name tag on a short stem above the roof. It always faces the viewer, so it stays readable.
function PinLabel({ text, active, height, stem, fonts }) {
  const size = useThree((s) => s.size);
  const pill = useMemo(() => {
    const H = 96;
    const font = '700 44px "Space Grotesk", "Inter", system-ui, sans-serif';
    const gap = 5;
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = font;
    const widths = text.split('').map((ch) => probe.measureText(ch).width);
    const textWidth = widths.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
    const W = Math.ceil(textWidth + 76);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const r = (H - 8) / 2;
    ctx.beginPath();
    ctx.moveTo(4 + r, 4);
    ctx.arcTo(W - 4, 4, W - 4, H - 4, r);
    ctx.arcTo(W - 4, H - 4, 4, H - 4, r);
    ctx.arcTo(4, H - 4, 4, 4, r);
    ctx.arcTo(4, 4, W - 4, 4, r);
    ctx.closePath();
    ctx.fillStyle = active ? COLORS.cyan : 'rgba(1, 27, 61, 0.94)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = COLORS.cyan;
    ctx.stroke();
    ctx.font = font;
    ctx.fillStyle = active ? COLORS.deep : '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    let x = (W - textWidth) / 2;
    text.split('').forEach((ch, i) => { ctx.fillText(ch, x, H / 2 + 3); x += widths[i] + gap; });
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return { texture, aspect: W / H };
    // "fonts" redraws the tag once the web fonts have loaded.
  }, [text, active, fonts]);
  useEffect(() => () => pill.texture.dispose(), [pill]);

  // Same fit as the scene (see useFit below): keep the tag at least 24px tall on small screens.
  const pixelsPerUnit = Math.min(size.width / FIT[0], size.height / FIT[1]);
  const tall = Math.max(0.85, 24 / pixelsPerUnit);
  return (
    <>
      <mesh position={[0, height + stem / 2, 0]}>
        <boxGeometry args={[0.035, stem, 0.035]} />
        <meshBasicMaterial color={COLORS.cyan} />
      </mesh>
      <sprite position={[0, height + stem + tall * 0.58, 0]} scale={[tall * pill.aspect, tall, 1]} renderOrder={10}>
        <spriteMaterial map={pill.texture} transparent depthTest={false} toneMapped={false} />
      </sprite>
    </>
  );
}

// The centre of the home city: a slowly turning square plinth with the IYANEXT eagle floating above it.
function EagleHub({ still }) {
  const orb = useRef();
  const pulse = useRef();
  const plinth = useRef();
  const [eagle, setEagle] = useState(null);
  const disc = useCanvasTexture((ctx, w) => {
    const c = w / 2;
    const glow = ctx.createRadialGradient(c, c, w * 0.3, c, c, w * 0.5);
    glow.addColorStop(0, 'rgba(98, 217, 245, 0.7)');
    glow.addColorStop(1, 'rgba(98, 217, 245, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, w);
    const face = ctx.createRadialGradient(c, c * 0.8, 0, c, c, w * 0.34);
    face.addColorStop(0, '#FFFFFF');
    face.addColorStop(0.7, '#E6F5FF');
    face.addColorStop(1, '#C9EEFF');
    ctx.beginPath();
    ctx.arc(c, c, w * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = face;
    ctx.fill();
    ctx.lineWidth = w * 0.012;
    ctx.strokeStyle = COLORS.cyan;
    ctx.stroke();
  }, [], 512, 512);

  useEffect(() => {
    let alive = true;
    const texture = new THREE.TextureLoader().load('/iyanext-eagle.svg', (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      if (alive) setEagle(t);
    });
    return () => { alive = false; texture.dispose(); };
  }, []);

  useFrame((state, delta) => {
    if (still) return;
    const t = state.clock.elapsedTime;
    plinth.current.rotation.y -= delta * 0.32;
    orb.current.position.y = 2.55 + Math.sin(t * 1.4) * 0.12;
    const k = (t * 0.36) % 1;
    pulse.current.scale.setScalar(0.5 + k * 0.8);
    pulse.current.material.opacity = 0.9 * (1 - k);
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <circleGeometry args={[2.2, 48]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[2.15, 2.2, 64]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.8} />
      </mesh>
      <mesh ref={pulse} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[2, 2.08, 64]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.5} />
      </mesh>
      <group ref={plinth}>
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[2.3, 0.32, 2.3]} />
          <meshStandardMaterial color="#0B3F8F" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[1.55, 0.32, 1.55]} />
          <meshStandardMaterial color={COLORS.cyan} emissive={COLORS.cyan} emissiveIntensity={0.7} />
        </mesh>
      </group>
      <group ref={orb} position={[0, 2.55, 0]}>
        <sprite scale={[3.3, 3.3, 1]} renderOrder={8}>
          <spriteMaterial map={disc} transparent depthTest={false} toneMapped={false} />
        </sprite>
        {eagle ? (
          <sprite scale={[1.62, 1.62 * (448 / 500), 1]} renderOrder={9}>
            <spriteMaterial map={eagle} transparent depthTest={false} toneMapped={false} />
          </sprite>
        ) : null}
      </group>
    </group>
  );
}

function Building({ def, kind, active, onOver, onOut, onPick, still, pins, fonts }) {
  const group = useRef();
  const [w, h, d] = def.size || kind.size;
  const text = def.label || kind.label;
  const walls = useCanvasTexture((ctx, cw, ch) => {
    ctx.fillStyle = kind.wall;
    ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = kind.glass;
    const gx = cw / kind.cols;
    const gy = ch / kind.rows;
    for (let r = 0; r < kind.rows; r++) for (let c = 0; c < kind.cols; c++) ctx.fillRect(c * gx + gx * 0.2, r * gy + gy * 0.22, gx * 0.6, gy * 0.56);
  }, [kind]);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.1, h + 0.1, d + 0.1)), [w, h, d]);

  useFrame((_, delta) => {
    group.current.position.y = still ? (active ? 0.4 : 0) : damp(group.current.position.y, active ? 0.4 : 0, 8, delta);
  });

  return (
    <group position={[def.at[0], 0, def.at[1]]}>
      <group ref={group}>
        <mesh
          position={[0, h / 2, 0]}
          onPointerOver={(e) => { e.stopPropagation(); setCursor(true); onOver(def.key); }}
          onPointerOut={() => { setCursor(false); onOut(def.key); }}
          onClick={(e) => { e.stopPropagation(); onPick(def.key); }}
        >
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial attach="material-0" map={walls} metalness={kind.metal ? 0.9 : 0.1} roughness={kind.metal ? 0.2 : 0.7} />
          <meshStandardMaterial attach="material-1" map={walls} />
          <meshStandardMaterial attach="material-2" color={kind.roof} roughness={0.6} />
          <meshStandardMaterial attach="material-3" color={kind.wall} />
          <meshStandardMaterial attach="material-4" map={walls} metalness={kind.metal ? 0.9 : 0.1} roughness={kind.metal ? 0.2 : 0.7} />
          <meshStandardMaterial attach="material-5" map={walls} />
        </mesh>
        {pins ? <PinLabel text={text} active={active} height={h} stem={def.stem || 0.6} fonts={fonts} /> : <RoofLabel text={text} kind={kind} width={w} height={h} />}
        <lineSegments position={[0, h / 2, 0]} geometry={edges} visible={active}>
          <lineBasicMaterial color={COLORS.cyan} />
        </lineSegments>
      </group>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} visible={active}>
        <ringGeometry args={[Math.max(w, d) * 0.78, Math.max(w, d) * 0.84, 4, 1, Math.PI / 4]} />
        <meshBasicMaterial color={COLORS.cyan} />
      </mesh>
    </group>
  );
}

function Link({ to, index, still }) {
  const packet = useRef();
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.08, 0), new THREE.Vector3(to[0], 0.08, to[1])]);
    const l = new THREE.Line(geometry, new THREE.LineDashedMaterial({ color: COLORS.cyan, dashSize: 0.28, gapSize: 0.2 }));
    l.computeLineDistances();
    return l;
  }, [to]);
  useFrame((state) => {
    const t = still ? 0.5 : (state.clock.elapsedTime * 0.35 + index * 0.23) % 1;
    packet.current.position.set(to[0] * t, 0.16, to[1] * t);
  });
  return (
    <>
      <primitive object={line} />
      <mesh ref={packet}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color={COLORS.ice} />
      </mesh>
    </>
  );
}

// The business city used on Home and Solutions. Hovering lifts a building; clicking selects it.
// Home has the eagle hub and upright name tags; Solutions keeps its cube hub and roof lettering.
export default function CityScene({ variant = 'home', selected, onSelect, onHover, still }) {
  const world = useRef();
  const hub = useRef();
  const [hovered, setHovered] = useState(null);
  const layout = LAYOUTS[variant] || LAYOUTS.home;
  useFit(FIT[0], FIT[1]);
  const home = variant === 'home';
  const [fonts, setFonts] = useState(0);
  useEffect(() => {
    let on = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (on) setFonts(1); });
    return () => { on = false; };
  }, []);

  useFrame((state, delta) => {
    if (still) return;
    world.current.rotation.y = damp(world.current.rotation.y, state.pointer.x * 0.12, 4, delta);
    if (hub.current) {
      hub.current.position.y = 0.55 + Math.sin(state.clock.elapsedTime * 1.6) * 0.12;
      hub.current.rotation.y += delta * 0.6;
    }
  });

  const over = (key) => { setHovered(key); if (onHover) onHover(key); };
  const out = (key) => { setHovered((h) => (h === key ? null : h)); if (onHover) onHover(null); };

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-6, 12, 4]} intensity={2.2} />
      <group ref={world} position={[0, -2, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[13, 13]} />
          <meshBasicMaterial color="#0B4DA6" transparent opacity={0.55} />
        </mesh>
        <gridHelper args={[13, 13, COLORS.cyan, COLORS.cyan]} position={[0, 0.02, 0]} material-transparent material-opacity={0.28} />
        {home ? <EagleHub still={still} /> : (
          <mesh ref={hub} position={[0, 0.55, 0]}>
            <boxGeometry args={[0.9, 0.6, 0.9]} />
            <meshStandardMaterial color={COLORS.cyan} emissive={COLORS.cyan} emissiveIntensity={0.7} />
          </mesh>
        )}
        {layout.map((def, i) => <Link key={def.key} to={def.at} index={i} still={still} />)}
        {layout.map((def) => (
          <Building key={def.key} def={def} kind={KINDS[def.kind]} active={selected === def.key || hovered === def.key} onOver={over} onOut={out} onPick={(k) => onSelect && onSelect(k)} still={still} pins={home} fonts={fonts} />
        ))}
      </group>
    </>
  );
}
