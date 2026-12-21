import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { useCanvasTexture, useFit } from '../helpers.js';
import { SCREENS } from './productScreens.js';

// The product stand: a laptop showing the product's real screenshot, phones
// showing its real app screens (only when the product has them), and a round
// platform underneath. Everything is built in code, so there is no model file.

const BODY = '#1C2E5A';
const OPEN = -0.24; // lid angle when open, in radians from upright
const BASE_Y = -0.32; // resting turn of the whole stand

const W = 3.3; // laptop width
const D = 2.2; // laptop depth
const LID_H = 2.14;
const DISPLAY_W = 3.0;
const DISPLAY_H = 1.875; // 16:10

function roundedShape(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// A rounded slab centred on the origin, its thickness along z.
function slabGeometry(w, h, r, depth) {
  const bevel = Math.min(0.012, depth / 4);
  const inner = depth - bevel * 2;
  const g = new THREE.ExtrudeGeometry(roundedShape(w - bevel * 2, h - bevel * 2, r), {
    depth: inner, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 14,
  });
  g.translate(0, 0, -inner / 2);
  return g;
}

// A flat rounded rectangle whose texture coordinates run 0 to 1 across it.
function panelGeometry(w, h, r) {
  const g = new THREE.ShapeGeometry(roundedShape(w, h, r), 14);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  uv.needsUpdate = true;
  return g;
}

// Geometry made in code and passed by prop is ours to dispose.
function useGeometry(make, deps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const g = useMemo(make, deps);
  useEffect(() => () => g.dispose(), [g]);
  return g;
}

// Loads one image as a texture. Returns null until it is ready.
function useImageTexture(src) {
  const invalidate = useThree((s) => s.invalidate);
  const [texture, setTexture] = useState(null);
  useEffect(() => {
    setTexture(null);
    if (!src) return undefined;
    let alive = true;
    let loaded = null;
    new THREE.TextureLoader().load(src, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      if (!alive) { t.dispose(); return; }
      loaded = t;
      setTexture(t);
      invalidate();
    });
    return () => {
      alive = false;
      if (loaded) loaded.dispose();
    };
  }, [src, invalidate]);
  return texture;
}

function useFontsReady() {
  const [ready, setReady] = useState(0);
  useEffect(() => {
    let on = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (on) setReady(1); });
    return () => { on = false; };
  }, []);
  return ready;
}

function roundRect(ctx, x, y, w, h, r) {
  if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h);
}

function drawKeys(ctx, w, h) {
  ctx.fillStyle = '#0F1934';
  ctx.fillRect(0, 0, w, h);
  const rows = 5;
  const cols = 14;
  const gap = w * 0.011;
  const kw = (w - gap * (cols + 1)) / cols;
  const kh = (h - gap * (rows + 1)) / rows;
  ctx.fillStyle = '#1D2B52';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = gap + c * (kw + gap);
      const y = gap + r * (kh + gap);
      if (r === rows - 1 && c === 4) { roundRect(ctx, x, y, kw * 6 + gap * 5, kh, 8); c += 5; continue; }
      roundRect(ctx, x, y, kw, kh, 8);
    }
  }
}

function drawShadow(ctx, w, h) {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(1,37,82,0.55)');
  g.addColorStop(0.5, 'rgba(1,37,82,0.2)');
  g.addColorStop(0.82, 'rgba(1,37,82,0.05)');
  g.addColorStop(0.96, 'rgba(1,37,82,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Shown on the laptop when a product has no screenshot yet: its own name, nothing invented.
function drawNameScreen(ctx, w, h, { name, tag }) {
  const acc = '#62D9F5'; // always light: some product colours are too dark to read on navy
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#012552');
  g.addColorStop(1, '#003B82');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += w / 16) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y <= h; y += w / 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  ctx.fillStyle = acc;
  ctx.fillRect(w * 0.09, h * 0.33, w * 0.09, h * 0.015);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = acc;
  ctx.font = `600 ${Math.round(h * 0.052)}px "Inter", system-ui, sans-serif`;
  ctx.fillText(String(tag || '').toUpperCase().split('').join('\u200A'), w * 0.09, h * 0.27);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${Math.round(h * 0.15)}px "Space Grotesk", "Inter", system-ui, sans-serif`;
  const words = String(name || '').split(' ');
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const next = line ? line + ' ' + word : word;
    if (ctx.measureText(next).width > w * 0.82 && line) { lines.push(line); line = word; } else line = next;
  });
  if (line) lines.push(line);
  lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, w * 0.09, h * 0.54 + i * h * 0.17));
}

function Laptop({ product, lidRef }) {
  const fonts = useFontsReady();
  const shot = product.shot || null;
  const photo = useImageTexture(shot ? shot.src : null);
  const keys = useCanvasTexture(drawKeys, [], 1024, 360);
  // Drawn when there is no screenshot: an illustrated sample if the product asks for one, otherwise its name.
  const nameScreen = useCanvasTexture(
    (ctx, w, h) => (SCREENS[product.screen] || drawNameScreen)(ctx, w, h, product),
    [product.screen, product.name, product.tag, fonts],
    1600, 1000
  );

  const base = useGeometry(() => slabGeometry(W, D, 0.12, 0.1), []);
  const lid = useGeometry(() => slabGeometry(W, LID_H, 0.12, 0.06), []);
  const bezel = useGeometry(() => panelGeometry(W - 0.08, LID_H - 0.08, 0.09), []);
  const display = useGeometry(() => panelGeometry(DISPLAY_W, DISPLAY_H, 0.03), []);
  const pad = useGeometry(() => panelGeometry(1.05, 0.62, 0.05), []);

  // Fit the screenshot inside the display without cropping it.
  const aspect = shot ? shot.aspect : DISPLAY_W / DISPLAY_H;
  const wide = aspect > DISPLAY_W / DISPLAY_H;
  const iw = wide ? DISPLAY_W : DISPLAY_H * aspect;
  const ih = wide ? DISPLAY_W / aspect : DISPLAY_H;

  return (
    <group>
      <mesh geometry={base} rotation-x={-Math.PI / 2} position={[0, 0.05, 0]}>
        <meshStandardMaterial color={BODY} metalness={0.8} roughness={0.32} envMapIntensity={1.1} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.1012, -0.3]}>
        <planeGeometry args={[2.92, 1.04]} />
        <meshStandardMaterial map={keys} roughness={0.75} metalness={0.2} />
      </mesh>
      <mesh geometry={pad} rotation-x={-Math.PI / 2} position={[0, 0.1012, 0.66]}>
        <meshStandardMaterial color="#24386B" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh rotation-z={Math.PI / 2} position={[0, 0.1, -D / 2 + 0.04]}>
        <cylinderGeometry args={[0.05, 0.05, 2.6, 20]} />
        <meshStandardMaterial color="#111D3E" metalness={0.7} roughness={0.4} />
      </mesh>
      <group ref={lidRef} position={[0, 0.1, -D / 2 + 0.04]} rotation-x={OPEN}>
        <mesh geometry={lid} position={[0, LID_H / 2, 0]}>
          <meshStandardMaterial color={BODY} metalness={0.8} roughness={0.32} envMapIntensity={1.1} />
        </mesh>
        <mesh geometry={bezel} position={[0, LID_H / 2, 0.0306]}>
          <meshStandardMaterial color="#05070D" roughness={0.25} metalness={0.4} />
        </mesh>
        <mesh geometry={display} position={[0, LID_H / 2 + 0.02, 0.0312]}>
          {shot ? (
            <meshBasicMaterial key="backing" color={shot.bg || '#F6F7FD'} toneMapped={false} />
          ) : (
            <meshBasicMaterial key="name" map={nameScreen} toneMapped={false} />
          )}
        </mesh>
        {shot && photo ? (
          <mesh position={[0, LID_H / 2 + 0.02, 0.0318]}>
            <planeGeometry args={[iw, ih]} />
            <meshBasicMaterial map={photo} toneMapped={false} />
          </mesh>
        ) : null}
      </group>
    </group>
  );
}

const PHONE_SLOTS = [
  { p: [-2.2, 1.08, 0.4], r: [0, 0.42, 0.04], s: 0.82 },
  { p: [2.15, 1.34, -0.05], r: [0, -0.42, -0.04], s: 0.82 },
  { p: [2.0, 0.62, 1.25], r: [-0.1, -0.3, 0.03], s: 0.64 },
];

function Phone({ src, slot, index, still }) {
  const float = useRef();
  const pop = useRef();
  const screen = useImageTexture(src);
  const body = useGeometry(() => slabGeometry(0.74, 1.56, 0.11, 0.075), []);
  const glass = useGeometry(() => panelGeometry(0.66, 1.443, 0.085), []);

  useLayoutEffect(() => {
    if (still || !pop.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(pop.current.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.8, ease: 'back.out(1.6)', delay: 0.45 + index * 0.12 });
    });
    return () => ctx.revert();
  }, [still, index]);

  useFrame((state) => {
    if (still || !float.current) return;
    const t = state.clock.elapsedTime * 0.9 + index * 2.1;
    float.current.position.y = slot.p[1] + Math.sin(t) * 0.07;
    float.current.rotation.z = slot.r[2] + Math.sin(t * 0.7) * 0.025;
  });

  return (
    <group ref={float} position={slot.p} rotation={slot.r} scale={slot.s}>
      <group ref={pop}>
        <mesh geometry={body}>
          <meshStandardMaterial color="#17264D" metalness={0.75} roughness={0.3} envMapIntensity={1.1} />
        </mesh>
        <mesh geometry={glass} position={[0, 0, 0.0385]}>
          {/* Separate keys: a material must be created with its image, not handed one later. */}
          {screen ? <meshBasicMaterial key="shot" map={screen} toneMapped={false} /> : <meshBasicMaterial key="blank" color="#0B1430" toneMapped={false} />}
        </mesh>
      </group>
    </group>
  );
}

const DASHES = 40;

function Platform({ acc, still }) {
  const dashes = useRef();
  const pulse = useRef();
  const pulseMat = useRef();
  const shadow = useCanvasTexture(drawShadow, [], 256, 256);

  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < DASHES; i++) {
      const a = (i / DASHES) * Math.PI * 2;
      m.position.set(Math.cos(a) * 2.06, 0, Math.sin(a) * 2.06);
      m.rotation.set(0, -a + Math.PI / 2, 0);
      m.updateMatrix();
      dashes.current.setMatrixAt(i, m.matrix);
    }
    dashes.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    if (still) return;
    dashes.current.rotation.y += delta * 0.12;
    const u = (state.clock.elapsedTime % 3.4) / 3.4;
    pulse.current.scale.setScalar(1 + u * 0.2);
    pulseMat.current.opacity = 0.5 * (1 - u);
  });

  return (
    <group>
      {/* Soft shadow on the page under the platform */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.2, 0]}>
        <planeGeometry args={[6.5, 6.5]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.5} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[2.66, 2.72, 0.08, 96]} />
        <meshStandardMaterial color="#D8E6FA" metalness={0.25} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.36, 2.42, 0.1, 96]} />
        <meshStandardMaterial color="#F3F8FF" metalness={0.35} roughness={0.22} envMapIntensity={1.1} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position={[0, 0.0, 0]}>
        <torusGeometry args={[2.38, 0.02, 12, 128]} />
        <meshBasicMaterial color={acc} toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.003, 0]}>
        <ringGeometry args={[1.72, 1.742, 96]} />
        <meshBasicMaterial color={acc} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <instancedMesh ref={dashes} args={[undefined, undefined, DASHES]} position={[0, 0.006, 0]}>
        <boxGeometry args={[0.15, 0.008, 0.026]} />
        <meshBasicMaterial color="#0F5FC2" transparent opacity={0.5} toneMapped={false} />
      </instancedMesh>
      <mesh ref={pulse} rotation-x={-Math.PI / 2} position={[0, -0.095, 0]}>
        <ringGeometry args={[2.44, 2.48, 96]} />
        <meshBasicMaterial ref={pulseMat} color={acc} transparent opacity={0.4} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Contact shadow of the laptop on the platform */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0.1]}>
        <planeGeometry args={[4.9, 3.6]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.55} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function ProductScene({ product, still }) {
  const rig = useRef();
  const kit = useRef();
  const lid = useRef();
  const spin = useRef({ y: 0 });
  const prevKey = useRef(null);
  const get = useThree((s) => s.get);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  useFit(6.3, 4.6);

  // Let go of the stand when the pointer leaves it, so it settles back.
  useEffect(() => {
    const el = gl.domElement;
    const reset = () => get().pointer.set(0, 0);
    el.addEventListener('pointerleave', reset);
    return () => el.removeEventListener('pointerleave', reset);
  }, [gl, get]);

  // Entrance, and a shorter version each time the product changes.
  useLayoutEffect(() => {
    if (!lid.current || !kit.current) return undefined;
    if (still) {
      invalidate();
      return undefined;
    }
    const first = prevKey.current == null || prevKey.current === product.k;
    prevKey.current = product.k;
    const ctx = gsap.context(() => {
      gsap.fromTo(lid.current.rotation, { x: first ? 1.5 : 0.5 }, { x: OPEN, duration: first ? 1.5 : 0.9, ease: 'power3.out', delay: first ? 0.2 : 0 });
      gsap.fromTo(spin.current, { y: first ? -0.9 : -1.3 }, { y: 0, duration: 1.3, ease: 'power3.out' });
      gsap.fromTo(kit.current.scale, { x: 0.88, y: 0.88, z: 0.88 }, { x: 1, y: 1, z: 1, duration: 0.9, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, [product.k, still, invalidate]);

  useFrame((state, delta) => {
    const g = rig.current;
    if (!g) return;
    if (still) { g.rotation.set(0, BASE_Y, 0); return; }
    const t = state.clock.elapsedTime;
    const k = 1 - Math.exp(-delta * 3.2);
    const ty = BASE_Y + Math.sin(t * 0.35) * 0.1 + state.pointer.x * 0.55 + spin.current.y;
    const tx = -state.pointer.y * 0.1;
    g.rotation.y += (ty - g.rotation.y) * k;
    g.rotation.x += (tx - g.rotation.x) * k;
    kit.current.position.y = Math.sin(t * 0.8) * 0.03;
  });

  const phones = product.phones || [];

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-3.5, 2.2, 3]} intensity={14} color={product.acc} distance={9} />
      <group position={[0, -0.5, 0]}>
        <group ref={rig} rotation-y={BASE_Y}>
          <Platform acc={product.acc} still={still} />
          <group ref={kit}>
            <Laptop product={product} lidRef={lid} />
            {phones.slice(0, PHONE_SLOTS.length).map((src, i) => (
              <Phone key={src} src={src} slot={PHONE_SLOTS[i]} index={i} still={still} />
            ))}
          </group>
        </group>
      </group>
    </>
  );
}
