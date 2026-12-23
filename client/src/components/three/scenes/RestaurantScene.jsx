import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { damp, setCursor, usePointerTilt } from '../helpers.js';
import plan from './restaurantLayout.json';
import { DISHES, DOOR_Z, EYE, HOTSPOTS, OFFSET, STATUS_COLOR, STOPS, TABLES, canWalk } from './restaurantTour.js';

// A whole restaurant: storefront, reception, dining room, service counter and kitchen.
// The model is built in Blender (restaurant-3d/build_restaurant.py) from restaurantLayout.json,
// the floor plan first blocked in CozyClay, and exported to /models/restaurant.glb.
// This file lights it, puts the live screens on its displays, draws the order's route in the
// cutaway overview, and runs the walk-through tour (camera, walking, picking, lighting moods).
// Units are metres. x is right, y is up, z is toward the cutaway side.

const MODEL = '/models/restaurant.glb';
const R = plan.room;
const HX = R.w / 2;
const C = plan.counter;
const P = plan.pass;
const B = plan.board;
const FLOW = { table: plan.tables4[2], period: 6.4 };
const FONT = '"Space Grotesk", "Inter", system-ui, sans-serif';
const OFF = new THREE.Vector3(...OFFSET);
const OVERVIEW_DIR = new THREE.Vector3(10.5, 8.5, 12.5).normalize();
const NO_TOUR = { stop: 'overview', mood: 'day' };

// Lighting for the three moods. Numbers are light intensities unless named otherwise.
const MOODS = {
  day: { sun: 3.4, sunColor: '#ffeccf', hemi: 0.28, env: 0.5, bg: '#dbe6f2', warm: 4, work: 6, bulb: 2.4, sign: 0.5, down: 0.7, sconce: 0.4, street: 0, glow: 0.12, exposure: 1 },
  evening: { sun: 1.2, sunColor: '#ff9a5e', hemi: 0.13, env: 0.26, bg: '#e2ab8c', warm: 9, work: 6.5, bulb: 4, sign: 2.4, down: 2, sconce: 2.6, street: 7, glow: 0.5, exposure: 1 },
  night: { sun: 0.14, sunColor: '#8fb0ff', hemi: 0.05, env: 0.09, bg: '#0a1222', warm: 11, work: 7, bulb: 4.6, sign: 3.6, down: 2.6, sconce: 3.6, street: 11, glow: 0.8, exposure: 1.06 },
};
const MOOD_KEYS = ['sun', 'hemi', 'env', 'warm', 'work', 'bulb', 'sign', 'down', 'sconce', 'street', 'glow', 'exposure'];

let draco;
function withDraco(loader) {
  if (!draco) {
    draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
  }
  loader.setDRACOLoader(draco);
}

// ---------------------------------------------------------------- painted textures
function canvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Order tickets as plain blocks: a coloured header for where the order came from, bars for its lines.
function paintTickets(ctx, w, h, title, tickets) {
  ctx.fillStyle = '#07182c';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0f2a4a';
  ctx.fillRect(0, 0, w, h * 0.17);
  ctx.fillStyle = '#eaf6ff';
  ctx.font = `700 ${Math.round(h * 0.09)}px ${FONT}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(title, w * 0.035, h * 0.09);
  const gap = w * 0.025;
  const cw = (w - gap * (tickets.length + 1)) / tickets.length;
  tickets.forEach((t, i) => {
    const x = gap + i * (cw + gap);
    const y = h * 0.23;
    const ch = h * (0.42 + t.lines * 0.075);
    ctx.fillStyle = '#f4f8fb';
    roundRect(ctx, x, y, cw, ch, 8);
    ctx.fill();
    ctx.fillStyle = t.online ? '#af23de' : '#00b89d';
    roundRect(ctx, x, y, cw, h * 0.13, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(h * 0.065)}px ${FONT}`;
    ctx.fillText(t.online ? 'ONLINE' : 'TABLE', x + cw * 0.08, y + h * 0.068);
    ctx.fillStyle = '#9fb1c2';
    for (let l = 0; l < t.lines; l++) ctx.fillRect(x + cw * 0.08, y + h * (0.19 + l * 0.085), cw * (0.5 + ((l * 37 + i * 17) % 30) / 100), h * 0.035);
  });
}

function pinTexture(text, dot = '#00b89d') {
  const probe = document.createElement('canvas').getContext('2d');
  const h = 128;
  probe.font = `700 ${Math.round(h * 0.46)}px ${FONT}`;
  const w = Math.ceil(probe.measureText(text).width + h * 1.15);
  const t = canvasTexture(w, h, (ctx) => {
    ctx.font = `700 ${Math.round(h * 0.46)}px ${FONT}`;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(2,27,56,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    roundRect(ctx, 8, 8, w - 16, h - 22, (h - 22) / 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(8 + (h - 22) / 2, 8 + (h - 22) / 2, h * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#021b38';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, h * 0.72, h * 0.44);
  });
  t.userData.aspect = w / h;
  return t;
}

function Pin({ texture, position, height = 0.5 }) {
  return (
    <sprite position={position} scale={[height * texture.userData.aspect, height, 1]} renderOrder={5}>
      <spriteMaterial map={texture} transparent depthTest={false} toneMapped={false} />
    </sprite>
  );
}

// ---------------------------------------------------------------- the Blender model
// Makes the exported materials behave well in a real-time renderer and collects the parts the tour drives.
function prepare(root, tex) {
  const made = [];
  const screens = {
    screen_pos: new THREE.MeshBasicMaterial({ map: tex.pos, toneMapped: false }),
    screen_board: new THREE.MeshBasicMaterial({ map: tex.board, toneMapped: false }),
  };
  made.push(...Object.values(screens));
  const seen = new Set();
  const out = { fan: null, shell: null, exterior: null, doors: [], picks: {}, mats: {} };
  const LIT = { bulb: 'bulb', heat_lamp: 'heat', flame: 'flame', led: 'led', sign_lit: 'sign', downlight: 'down', sconce: 'sconce' };
  root.traverse((o) => {
    if (o.name === 'fan_blades') out.fan = o;
    else if (o.name === 'shell') out.shell = o;
    else if (o.name === 'exterior_set') out.exterior = o;
    else if (o.name === 'door_a') out.doors[0] = o;
    else if (o.name === 'door_b') out.doors[1] = o;
    if (/^(table[246]_\d+|dish_[a-z]+|reception|pos)$/.test(o.name)) out.picks[o.name] = o;
    if (!o.isMesh) return;
    const name = o.material.name;
    if (screens[name]) {
      o.material = screens[name];
      return;
    }
    const clear = name.startsWith('glass') || name === 'juice';
    const lit = name in LIT;
    o.castShadow = !clear && !lit && name !== 'lawn';
    o.receiveShadow = !clear && !lit;
    if (seen.has(o.material)) return;
    seen.add(o.material);
    const m = o.material;
    if (clear) {
      // Real transmission costs a second render of the scene; thin blended glass reads the same at this size.
      m.transmission = 0;
      m.transparent = true;
      m.depthWrite = false;
      m.opacity = name === 'glass' ? 0.16 : name === 'juice' ? 0.92 : 0.78;
      m.roughness = 0.04;
      m.envMapIntensity = 1.6;
    }
    if (lit) out.mats[LIT[name]] = m;
    [m.map, m.normalMap, m.roughnessMap].forEach((t) => {
      if (t) t.anisotropy = 8;
    });
  });
  // The two cutaway walls and the ceiling let the sun through, so a walk-through stays daylit.
  if (out.shell) out.shell.traverse((o) => { o.castShadow = false; });
  out.dispose = () => made.forEach((m) => m.dispose());
  return out;
}

const dirOf = (yaw, pitch, out) => out.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------- tour camera
// Flies between the stops, lets the visitor look around and, in free mode, walk with collision.
function TourRig({ tour, parts, root, still }) {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const rig = useRef({ pos: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 38, door: 0, travel: null, ready: false, overview: true, drag: null, pinch: null, touches: new Map() });
  const live = useRef(tour);
  live.current = tour;
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3() }), []);
  const overview = tour.stop === 'overview';

  // Fly to the current stop, or to the selected dish or table.
  useEffect(() => {
    const r = rig.current;
    if (r.travel) r.travel.kill();
    r.travel = null;
    if (overview) {
      r.overview = true;
      invalidate();
      return undefined;
    }
    const local = (name) => {
      const o = parts.picks[name];
      if (!o || !root.current) return null;
      return root.current.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
    };
    let dest = STOPS.find((s) => s.id === tour.stop) || STOPS[0];
    const f = tour.focus;
    if (f && f.type === 'dish') {
      const p = local(`dish_${f.key}`);
      if (p) dest = { pos: [p.x + 0.2, p.y + 0.34, p.z + 0.48], look: [p.x, p.y + 0.03, p.z], fov: 30 };
    } else if (f && f.type === 'table') {
      const p = local(f.id);
      if (p) dest = { pos: [Math.min(p.x + 1.5, 5.4), 2.25, Math.min(p.z + 2.0, 4.15)], look: [p.x, 0.75, p.z], fov: 50 };
    }
    const end = new THREE.Vector3(...dest.pos);
    const endDir = new THREE.Vector3(...dest.look).sub(end).normalize();
    const land = (p, d, fov) => {
      r.pos.copy(p);
      r.yaw = Math.atan2(-d.x, -d.z);
      r.pitch = Math.asin(THREE.MathUtils.clamp(d.y, -1, 1));
      r.fov = fov;
    };
    const first = !r.ready;
    if (still || (r.overview && !first)) {
      land(end, endDir, dest.fov);
      r.ready = true;
      r.overview = false;
      invalidate();
      return undefined;
    }
    if (first) {
      // Open on a wide shot of the building and settle toward the storefront.
      const wide = new THREE.Vector3(-23.5, 5.4, 9.5);
      land(wide, new THREE.Vector3(-6, 1.6, -0.4).sub(wide).normalize(), 40);
      r.ready = true;
    }
    r.overview = false;
    const start = r.pos.clone();
    const startDir = dirOf(r.yaw, r.pitch, new THREE.Vector3());
    const startFov = r.fov;
    const via = [];
    const outside = (p) => p.x < -6.2;
    const inKitchen = (p) => p.x > 1.3 && p.z < -1.45;
    if (outside(start) !== outside(end)) {
      const dOut = new THREE.Vector3(-8.4, EYE, DOOR_Z);
      const dIn = new THREE.Vector3(-4.8, EYE, DOOR_Z);
      via.push(...(outside(end) ? [dIn, dOut] : [dOut, dIn]));
    }
    if (inKitchen(start) !== inKitchen(end)) {
      const gap = new THREE.Vector3(5.55, 1.65, -0.75);
      if (inKitchen(start)) via.unshift(gap);
      else via.push(gap);
    }
    const curve = via.length ? new THREE.CatmullRomCurve3([start, ...via, end], false, 'centripetal') : null;
    const length = curve ? curve.getLength() : start.distanceTo(end);
    const o = { u: 0 };
    const stopId = tour.stop;
    r.travel = gsap.to(o, {
      u: 1,
      duration: first ? 3.6 : THREE.MathUtils.clamp(length / 2.8, 1.5, 7.5),
      ease: 'power2.inOut',
      onUpdate: () => {
        const u = o.u;
        const d = tmp.a.copy(startDir);
        if (curve) {
          curve.getPointAt(u, r.pos);
          const ahead = curve.getPointAt(Math.min(1, u + 0.08), tmp.b).sub(r.pos);
          ahead.y *= 0.3;
          if (ahead.lengthSq() > 1e-6) d.lerp(ahead.normalize(), smooth(0, 0.22, u));
          d.lerp(endDir, smooth(0.62, 1, u));
        } else {
          r.pos.lerpVectors(start, end, u);
          d.lerp(endDir, u);
        }
        if (d.lengthSq() < 1e-6) d.copy(endDir);
        d.normalize();
        r.yaw = Math.atan2(-d.x, -d.z);
        r.pitch = Math.asin(THREE.MathUtils.clamp(d.y, -1, 1));
        r.fov = startFov + (dest.fov - startFov) * u;
      },
      onComplete: () => {
        r.travel = null;
        if (!f && live.current.onArrive) live.current.onArrive(stopId);
      },
    });
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour.stop, tour.focus, tour.resetKey, parts]);

  useEffect(() => () => {
    if (rig.current.travel) rig.current.travel.kill();
  }, []);

  // Drag to look. In free mode also: wheel and pinch to zoom, keys to walk.
  const explore = !!tour.explore;
  useEffect(() => {
    if (overview) return undefined;
    const el = gl.domElement;
    const r = rig.current;
    const keys = tour.keys ? tour.keys.current : new Set();
    const zoom = (k) => {
      r.fov = THREE.MathUtils.clamp(r.fov * k, 26, 78);
      invalidate();
    };
    const down = (e) => {
      r.touches.set(e.pointerId, [e.clientX, e.clientY]);
      r.drag = r.touches.size === 1 ? { x: e.clientX, y: e.clientY } : null;
      r.pinch = null;
    };
    const move = (e) => {
      if (!r.touches.has(e.pointerId)) return;
      r.touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (r.touches.size === 2 && explore) {
        const [a, b] = [...r.touches.values()];
        const dist = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (r.pinch) zoom(r.pinch / Math.max(dist, 1));
        r.pinch = dist;
        return;
      }
      if (!r.drag || r.travel) return;
      r.yaw += (e.clientX - r.drag.x) * 0.0042;
      r.pitch = THREE.MathUtils.clamp(r.pitch + (e.clientY - r.drag.y) * 0.003, -0.75, 0.6);
      r.drag = { x: e.clientX, y: e.clientY };
      invalidate();
    };
    const up = (e) => {
      r.touches.delete(e.pointerId);
      r.drag = null;
      r.pinch = null;
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    const off = [
      () => el.removeEventListener('pointerdown', down),
      () => window.removeEventListener('pointermove', move),
      () => window.removeEventListener('pointerup', up),
      () => window.removeEventListener('pointercancel', up),
    ];
    if (explore) {
      // The visitor chose to explore, so the wheel zooms here instead of scrolling the page.
      const wheel = (e) => {
        e.preventDefault();
        zoom(1 + THREE.MathUtils.clamp(e.deltaY, -120, 120) * 0.0012);
      };
      const MOVE = { w: 'w', a: 'a', s: 's', d: 'd', arrowup: 'w', arrowleft: 'a', arrowdown: 's', arrowright: 'd' };
      const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      const keyDown = (e) => {
        const k = MOVE[e.key.toLowerCase()];
        if (!k || typing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        keys.add(k);
      };
      const keyUp = (e) => {
        const k = MOVE[e.key.toLowerCase()];
        if (k) keys.delete(k);
      };
      const touch = el.style.touchAction;
      el.style.touchAction = 'none';
      el.addEventListener('wheel', wheel, { passive: false });
      window.addEventListener('keydown', keyDown);
      window.addEventListener('keyup', keyUp);
      off.push(() => {
        el.style.touchAction = touch;
        el.removeEventListener('wheel', wheel);
        window.removeEventListener('keydown', keyDown);
        window.removeEventListener('keyup', keyUp);
        keys.clear();
      });
    }
    return () => off.forEach((fn) => fn());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overview, explore, gl, invalidate]);

  useFrame((state, delta) => {
    const r = rig.current;
    const t = live.current;
    const aspect = size.width / size.height;
    const dt = Math.min(delta, 0.05);
    if (t.stop === 'overview') {
      // The cutaway view, fitted to the canvas like the other product scenes.
      const k = Math.tan(THREE.MathUtils.degToRad(15));
      const dist = Math.max(10.4 / 2 / k, 17.4 / 2 / (k * aspect));
      camera.position.copy(OVERVIEW_DIR).multiplyScalar(dist);
      camera.fov = 30;
      camera.near = 0.5;
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      r.door = damp(r.door, 0.45, 3, dt);
    } else {
      if (t.explore && !r.travel && t.keys) {
        const keys = t.keys.current;
        const f = (keys.has('w') ? 1 : 0) - (keys.has('s') ? 1 : 0);
        const s = (keys.has('d') ? 1 : 0) - (keys.has('a') ? 1 : 0);
        if (f || s) {
          const step = (2.3 * dt) / Math.hypot(f, s);
          const dx = (-Math.sin(r.yaw) * f + Math.cos(r.yaw) * s) * step;
          const dz = (-Math.cos(r.yaw) * f - Math.sin(r.yaw) * s) * step;
          // Try each axis on its own so the visitor slides along a wall instead of sticking to it.
          if (canWalk(r.pos.x + dx, r.pos.z, r.door)) r.pos.x += dx;
          if (canWalk(r.pos.x, r.pos.z + dz, r.door)) r.pos.z += dz;
          r.pos.y = damp(r.pos.y, EYE, 4, dt);
        }
      }
      const near = Math.hypot(r.pos.x + HX, r.pos.z - DOOR_Z) < 3.6;
      r.door = still ? (near ? 1 : 0) : damp(r.door, near ? 1 : 0, 2.6, dt);
      camera.position.copy(r.pos).add(OFF);
      camera.lookAt(dirOf(r.yaw, r.pitch, tmp.c).add(camera.position));
      // A narrow canvas keeps the same width of view by opening the lens.
      const half = Math.tan(THREE.MathUtils.degToRad(r.fov / 2)) * Math.min(1.9, Math.max(1, 1.45 / aspect));
      camera.fov = THREE.MathUtils.radToDeg(Math.atan(half)) * 2;
      camera.near = 0.14;
      camera.updateProjectionMatrix();
    }
    if (parts.doors[0]) parts.doors[0].rotation.y = r.door * 1.42;
    if (parts.doors[1]) parts.doors[1].rotation.y = -r.door * 1.42;
  });
  return null;
}

function Model({ still, film, labels, tour }) {
  const gltf = useLoader(GLTFLoader, MODEL, withDraco);
  const scene = useThree((s) => s.scene);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const touring = tour.stop !== 'overview';

  const tex = useMemo(() => {
    const board = canvasTexture(640, 384, (c, w, h) => paintTickets(c, w, h, 'KITCHEN BOARD', [{ lines: 3 }, { lines: 2, online: true }, { lines: 4 }, { lines: 2, online: true }]));
    const pos = canvasTexture(512, 320, (c, w, h) => paintTickets(c, w, h, 'ORDERS', [{ lines: 3 }, { lines: 2, online: true }, { lines: 3 }]));
    // The model's UVs follow the glTF convention, which is upside down for a canvas.
    board.flipY = false;
    pos.flipY = false;
    const glow = canvasTexture(128, 128, (c, w, h) => {
      const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    });
    const marker = canvasTexture(128, 128, (c, w, h) => {
      c.strokeStyle = 'rgba(255,255,255,0.95)';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(w / 2, h / 2, 46, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = '#1677e8';
      c.beginPath();
      c.arc(w / 2, h / 2, 30, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(w / 2, h / 2, 9, 0, Math.PI * 2);
      c.fill();
    });
    return {
      board, pos, glow, marker,
      pins: { table: pinTexture('Table orders'), online: pinTexture('Online orders'), kitchen: pinTexture('Kitchen board') },
      tables: TABLES.map((t) => pinTexture(`Table ${String(t.no).padStart(2, '0')}`, '#1677e8')),
    };
  }, []);
  const parts = useMemo(() => prepare(gltf.scene, tex), [gltf, tex]);

  const flow = useMemo(() => {
    const posAt = new THREE.Vector3(plan.pos[0], C.h + 0.36, plan.pos[1] + 0.05);
    const arc = (a, b, lift) => new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).setY(Math.max(a.y, b.y) + lift), b);
    const curves = {
      table: arc(new THREE.Vector3(FLOW.table[0], 0.9, FLOW.table[1]), posAt, 1.5),
      online: arc(new THREE.Vector3(-HX - 0.1, 1.5, plan.door), posAt, 1.0),
      kitchen: arc(posAt, new THREE.Vector3(B.x, B.y, B.z + 0.08), 1.3),
    };
    return {
      curves,
      trails: Object.values(curves).map((c) => new THREE.TubeGeometry(c, 40, 0.012, 6)),
      dot: new THREE.SphereGeometry(0.07, 16, 12),
      trailMat: new THREE.MeshBasicMaterial({ color: '#00e8c6', transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false }),
      dotMat: new THREE.MeshBasicMaterial({ color: '#b7fff3', toneMapped: false }),
      halo: new THREE.SpriteMaterial({ map: tex.glow, color: '#00e8c6', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
      steam: [0, 1, 2, 3, 4, 5, 6].map(() => new THREE.SpriteMaterial({ map: tex.glow, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })),
      ring: new THREE.RingGeometry(0.9, 1, 56),
      rings: TABLES.map(() => new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })),
      dishRing: new THREE.MeshBasicMaterial({ color: '#1677e8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
      marker: new THREE.SpriteMaterial({ map: tex.marker, transparent: true, depthWrite: false, toneMapped: false }),
      lampGlow: new THREE.SpriteMaterial({ map: tex.glow, color: '#ffc98a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
      fog: new THREE.Fog('#dbe6f2', 26, 70),
    };
  }, [tex]);

  useEffect(() => () => {
    parts.dispose();
    [tex.board, tex.pos, tex.glow, tex.marker, ...Object.values(tex.pins), ...tex.tables].forEach((t) => t.dispose());
    [...flow.trails, flow.dot, flow.trailMat, flow.dotMat, flow.halo, ...flow.steam, flow.ring, ...flow.rings, flow.dishRing, flow.marker, flow.lampGlow].forEach((x) => x.dispose());
  }, [parts, tex, flow]);

  // The walls and ceiling that close the room, and the street outside, exist only on the tour.
  useEffect(() => {
    if (parts.shell) parts.shell.visible = touring;
    if (parts.exterior) parts.exterior.visible = touring;
    scene.fog = touring ? flow.fog : null;
    invalidate();
    return () => {
      scene.fog = null;
    };
  }, [parts, touring, scene, flow, invalidate]);
  useEffect(() => () => {
    gl.toneMappingExposure = 1;
    setCursor(false);
  }, [gl]);

  // ---- lighting moods
  const mood = useRef(null);
  if (!mood.current) {
    const m = MOODS[tour.mood] || MOODS.day;
    mood.current = { ...m, bgColor: new THREE.Color(m.bg), sunC: new THREE.Color(m.sunColor), tween: null };
  }
  useEffect(() => {
    const cur = mood.current;
    const to = MOODS[tour.mood] || MOODS.day;
    if (cur.tween) cur.tween.kill();
    const from = { ...cur, bgColor: cur.bgColor.clone(), sunC: cur.sunC.clone() };
    const bg = new THREE.Color(to.bg);
    const sun = new THREE.Color(to.sunColor);
    const o = { t: 0 };
    const apply = () => {
      MOOD_KEYS.forEach((k) => { cur[k] = from[k] + (to[k] - from[k]) * o.t; });
      cur.bgColor.lerpColors(from.bgColor, bg, o.t);
      cur.sunC.lerpColors(from.sunC, sun, o.t);
      invalidate();
    };
    if (still) {
      o.t = 1;
      apply();
    } else {
      cur.tween = gsap.to(o, { t: 1, duration: 1.6, ease: 'power1.inOut', onUpdate: apply });
    }
    return () => {
      if (cur.tween) cur.tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour.mood]);

  const root = useRef(null);
  const dots = useRef([]);
  const steam = useRef([]);
  const rings = useRef([]);
  const tags = useRef([]);
  const markers = useRef([]);
  const dishRing = useRef(null);
  const lights = useRef({ warm: [], street: [] });
  const hover = useRef(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  usePointerTilt(root, { x: 0.3, y: 0.045, still: still || film || touring });

  // Steam rises from the stock pot on the range and from the hot plates on the pass.
  const vents = useMemo(() => [
    [plan.range[0] - 0.36, 1.2, plan.range[1] - 0.17], [plan.range[0] - 0.36, 1.2, plan.range[1] - 0.17], [plan.range[0] - 0.36, 1.2, plan.range[1] - 0.17],
    [P.x - 1.3, P.h + 0.08, P.z + 0.12], [P.x + 0.9, P.h + 0.08, P.z + 0.12], [FLOW.table[0] - 0.3, 0.84, FLOW.table[1] + 0.22], [0, -10, 0],
  ], []);
  const lamps = useMemo(() => [
    ...plan.tables4.slice(0, 5).map(([x, z]) => [x, 1.84, z]),
    [plan.tables4[5][0] - 0.5, 1.84, plan.tables4[5][1]], [plan.tables4[5][0] + 0.5, 1.84, plan.tables4[5][1]],
    ...plan.counterLamps.map((x) => [x, 2.04, C.z]),
  ], []);

  // The selected hot dish steams too.
  const focus = tour.focus;
  useEffect(() => {
    const o = focus && focus.type === 'dish' && DISHES[focus.key] && DISHES[focus.key].hot ? parts.picks[`dish_${focus.key}`] : null;
    if (o && root.current) {
      const p = root.current.worldToLocal(o.getWorldPosition(new THREE.Vector3()));
      vents[6] = [p.x, p.y + 0.07, p.z];
    } else vents[6] = [0, -10, 0];
  }, [focus, parts, vents]);

  // ---- picking
  const showTables = touring && (tour.stop === 'dining' || !!tour.explore || (tour.selection && tour.selection.type === 'table'));
  const dishesLive = touring && (tour.stop === 'food' || !!tour.explore || (focus && focus.type === 'dish'));
  const pickOf = (e) => {
    for (let o = e.object; o; o = o.parent) {
      const n = o.name;
      if (dishesLive && n.startsWith('dish_')) return { type: 'dish', key: n.slice(5), object: o };
      if (/^table[246]_\d+$/.test(n)) return { type: 'table', id: n };
      if (n === 'reception') return { type: 'panel', id: 'reception' };
      if (n === 'pos') return { type: 'panel', id: 'billing' };
      if (o === gltf.scene) break;
    }
    const p = root.current.worldToLocal(tmp.copy(e.point));
    if (p.x > 1.3 && p.x < 6 && p.z < -1.0 && p.y > 0.3 && p.y < 2.9) return { type: 'panel', id: 'kitchen' };
    return null;
  };
  const handlers = touring ? {
    onPointerMove: (e) => {
      e.stopPropagation();
      const p = pickOf(e);
      hover.current = p;
      setCursor(!!p);
      if (still) invalidate();
    },
    onPointerOut: () => {
      hover.current = null;
      setCursor(false);
    },
    onClick: (e) => {
      e.stopPropagation();
      if (e.delta > 8) return;
      const p = pickOf(e);
      if (p && tour.onPick) tour.onPick({ type: p.type, id: p.id, key: p.key });
    },
  } : {};

  useFrame((state, delta) => {
    const t = still ? 2.4 : state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const overview = !touring;

    // order route (overview only)
    const u = (t % FLOW.period) / FLOW.period;
    [['table', 0.02, 0.4], ['online', 0.12, 0.44], ['kitchen', 0.5, 0.86]].forEach(([key, s, e], i) => {
      const dot = dots.current[i];
      if (!dot) return;
      const k = (u - s) / (e - s);
      dot.visible = overview && k > 0 && k < 1;
      if (!dot.visible) return;
      flow.curves[key].getPoint(k * k * (3 - 2 * k), tmp);
      dot.position.copy(tmp);
      dot.scale.setScalar(0.6 + Math.sin(k * Math.PI) * 0.6);
    });
    steam.current.forEach((s, i) => {
      if (!s) return;
      const k = (t * 0.2 + i * 0.37) % 1;
      const [x, y, z] = vents[i];
      const big = i < 3 ? 1 : i === 6 ? 0.42 : 0.55;
      s.position.set(x + Math.sin(t * 0.8 + i * 2.1) * 0.05 * big, y + k * 0.8 * big, z);
      s.scale.setScalar((0.16 + k * 0.36) * big);
      s.material.opacity = 0.2 * Math.sin(k * Math.PI);
    });
    if (parts.fan && !still) parts.fan.rotation.y = -t * 2.2;
    if (touring && root.current) root.current.rotation.set(0, 0, 0);

    // table status rings and number tags
    const h = hover.current;
    const sel = tour.selection;
    TABLES.forEach((tb, i) => {
      const ring = rings.current[i];
      if (!ring) return;
      const hot = (h && h.type === 'table' && h.id === tb.id) || (sel && sel.type === 'table' && sel.id === tb.id);
      const m = flow.rings[i];
      m.color.set(STATUS_COLOR[(tour.status && tour.status[tb.id]) || tb.status]);
      m.opacity = damp(m.opacity, showTables ? (hot ? 1 : 0.6) : 0, 8, dt);
      ring.visible = m.opacity > 0.01;
      ring.scale.setScalar(tb.r * damp(ring.scale.x / tb.r, hot ? 1.08 : 1, 8, dt));
      if (tags.current[i]) tags.current[i].visible = ring.visible;
    });
    if (dishRing.current) {
      const on = h && h.type === 'dish' && h.object;
      if (on) {
        root.current.worldToLocal(h.object.getWorldPosition(tmp));
        dishRing.current.position.set(tmp.x, tmp.y + 0.004, tmp.z);
      }
      flow.dishRing.opacity = damp(flow.dishRing.opacity, on ? 0.95 : 0, 10, dt);
      dishRing.current.visible = flow.dishRing.opacity > 0.01;
    }
    markers.current.forEach((m, i) => {
      if (!m) return;
      m.visible = touring && !focus && HOTSPOTS[i].id !== tour.stop && !(sel && sel.type === 'panel' && sel.id === HOTSPOTS[i].id);
      m.scale.setScalar(0.24 + Math.sin(t * 2.4 + i) * 0.03);
    });

    // lighting mood
    const L = lights.current;
    const md = mood.current;
    if (L.sun) {
      L.sun.intensity = md.sun;
      L.sun.color.copy(md.sunC);
    }
    if (L.hemi) L.hemi.intensity = md.hemi;
    if (L.work) L.work.intensity = md.work;
    L.warm.forEach((l) => { if (l) l.intensity = md.warm; });
    L.street.forEach((l) => { if (l) l.intensity = touring ? md.street : 0; });
    const mats = parts.mats;
    if (mats.bulb) mats.bulb.emissiveIntensity = md.bulb;
    if (mats.heat) mats.heat.emissiveIntensity = Math.min(3.2, md.bulb);
    if (mats.sign) mats.sign.emissiveIntensity = md.sign;
    if (mats.down) mats.down.emissiveIntensity = md.down;
    if (mats.sconce) mats.sconce.emissiveIntensity = md.sconce;
    flow.lampGlow.opacity = md.glow;
    scene.environmentIntensity = md.env;
    if (scene.background && scene.background.isColor) scene.background.copy(md.bgColor);
    flow.fog.color.copy(md.bgColor);
    gl.toneMappingExposure = md.exposure;
  });

  return (
    <group ref={root}>
      <hemisphereLight ref={(el) => { lights.current.hemi = el; }} args={['#fff6e8', '#4a5262', 0.28]} />
      {/* Afternoon sun through the storefront. */}
      <directionalLight
        ref={(el) => { lights.current.sun = el; }}
        position={[-11, 12.5, 6.5]}
        intensity={3.4}
        color="#ffeccf"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.025}
        shadow-camera-left={-12}
        shadow-camera-right={9.5}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-near={2}
        shadow-camera-far={44}
      />
      {/* Warm pools under the pendants and a cooler working light in the kitchen. */}
      {[[-2.65, 1.75, 0.6], [-2.65, 1.75, 3.0], [1.4, 1.75, 1.8], [C.x, 1.95, C.z + 0.3], [4.4, 1.9, 1.7], [-4.7, 2.2, -1.0]].map((p, i) => (
        <pointLight key={i} ref={(el) => { lights.current.warm[i] = el; }} position={p} intensity={4} distance={6} decay={2} color={i === 3 ? '#ffc98a' : '#ffbf7a'} />
      ))}
      <pointLight ref={(el) => { lights.current.work = el; }} position={[3.4, 2.4, -3.0]} intensity={6} distance={6.5} decay={2} color="#f1f6ff" />
      {[[-HX - 0.9, 2.0, DOOR_Z], [-HX - 5.6, 0.9, DOOR_Z]].map((p, i) => (
        <pointLight key={i} ref={(el) => { lights.current.street[i] = el; }} position={p} intensity={0} distance={9} decay={2} color="#ffcf90" />
      ))}

      <primitive object={gltf.scene} {...handlers} />

      {flow.trails.map((g, i) => <mesh key={i} geometry={g} material={flow.trailMat} visible={!touring} />)}
      {[0, 1, 2].map((i) => (
        <group key={i} ref={(el) => { dots.current[i] = el; }} visible={false}>
          <mesh geometry={flow.dot} material={flow.dotMat} />
          <sprite material={flow.halo} scale={[0.7, 0.7, 1]} />
        </group>
      ))}
      {flow.steam.map((m, i) => <sprite key={i} ref={(el) => { steam.current[i] = el; }} material={m} />)}
      {lamps.map((p, i) => <sprite key={i} material={flow.lampGlow} position={p} scale={[0.95, 0.95, 1]} />)}

      {TABLES.map((tb, i) => (
        <React.Fragment key={tb.id}>
          <mesh ref={(el) => { rings.current[i] = el; }} geometry={flow.ring} material={flow.rings[i]} position={[tb.at[0], 0.032, tb.at[1]]} rotation={[-Math.PI / 2, 0, 0]} scale={tb.r} visible={false} />
          <group ref={(el) => { tags.current[i] = el; }} visible={false}>
            <Pin texture={tex.tables[i]} position={[tb.at[0], 1.32, tb.at[1]]} height={0.2} />
          </group>
        </React.Fragment>
      ))}
      <mesh ref={dishRing} geometry={flow.ring} material={flow.dishRing} rotation={[-Math.PI / 2, 0, 0]} scale={0.165} visible={false} />
      {HOTSPOTS.map((hs, i) => (
        <sprite
          key={hs.id}
          ref={(el) => { markers.current[i] = el; }}
          material={flow.marker}
          position={hs.at}
          visible={false}
          onClick={(e) => { e.stopPropagation(); if (e.delta <= 8 && tour.onPick) tour.onPick({ type: 'hotspot', id: hs.id }); }}
          onPointerOver={() => setCursor(true)}
          onPointerOut={() => setCursor(false)}
        />
      ))}

      {labels && !touring ? (
        <>
          <Pin texture={tex.pins.table} position={[FLOW.table[0], 2.05, FLOW.table[1]]} />
          <Pin texture={tex.pins.online} position={[-HX + 0.2, 3.75, plan.door]} />
          <Pin texture={tex.pins.kitchen} position={[B.x, B.y + 1.5, B.z + 0.3]} />
        </>
      ) : null}
      <TourRig tour={tour} parts={parts} root={root} still={still} />
    </group>
  );
}

// Ambient occlusion and tone mapping. Small or reduced-motion views keep the plain renderer.
function Pipeline({ enabled }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);

  const composer = useMemo(() => {
    if (!enabled) return null;
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    const c = new EffectComposer(gl, target);
    c.addPass(new RenderPass(scene, camera));
    const ao = new GTAOPass(scene, camera, 1, 1);
    ao.blendIntensity = 0.9;
    ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.3, thickness: 1.2, scale: 1.1, samples: 16 });
    // Labels, glows, steam and glass cast no occlusion: keep them out of the AO depth pass.
    ao._overrideVisibility = function hideOverlays() {
      const cache = this._visibilityCache;
      this.scene.traverse((o) => {
        const skip = o.isSprite || o.isPoints || o.isLine || (o.isMesh && o.material.transparent);
        if (skip && o.visible) {
          o.visible = false;
          cache.push(o);
        }
      });
    };
    c.addPass(ao);
    c.addPass(new OutputPass());
    return c;
  }, [enabled, gl, scene, camera]);

  useEffect(() => {
    if (!composer) return undefined;
    composer.setPixelRatio(dpr);
    composer.setSize(size.width, size.height);
    return undefined;
  }, [composer, size, dpr]);
  useEffect(() => () => {
    if (!composer) return;
    composer.passes.forEach((p) => p.dispose && p.dispose());
    composer.dispose();
  }, [composer]);

  useEffect(() => {
    const before = { background: scene.background, env: scene.environmentIntensity };
    scene.background = new THREE.Color(MOODS.day.bg);
    return () => {
      scene.background = before.background;
      scene.environmentIntensity = before.env;
    };
  }, [scene]);

  // Taking the render step over (priority 1) is what lets the composer draw the frame.
  useFrame(() => {
    if (composer) composer.render();
    else gl.render(scene, camera);
  }, 1);
  return null;
}

export default function RestaurantScene({ still, film = false, labels = true, tour }) {
  const width = useThree((s) => s.size.width);
  const setDpr = useThree((s) => s.setDpr);
  // Phones get a lighter frame: no ambient occlusion pass and fewer pixels.
  useEffect(() => {
    if (width < 720) setDpr(Math.min(window.devicePixelRatio || 1, 1.25));
  }, [setDpr, width]);

  return (
    <>
      <Pipeline enabled={!still && width >= 720} />
      <group position={OFFSET}>
        <Suspense fallback={null}>
          <Model still={still} film={film} labels={labels} tour={tour || NO_TOUR} />
        </Suspense>
      </group>
    </>
  );
}
