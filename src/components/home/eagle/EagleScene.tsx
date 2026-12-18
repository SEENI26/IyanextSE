"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * 3D particle eagle for the homepage hero.
 *
 * The flat eagle mark (/icon.svg) is sampled with Canvas 2D into a point cloud
 * that keeps the logo's own pixel colours. Points get a gentle dome of depth so
 * the mark reads as an object when it tilts. On first view the points fly in
 * from a loose sphere and settle into the eagle; the pointer pushes nearby
 * points away and the whole mark leans toward it.
 *
 * Loaded only in the browser (see EagleStage), paused when off screen.
 */

type Cloud = {
  count: number;
  positions: Float32Array;
  starts: Float32Array;
  colors: Float32Array;
  seeds: Float32Array;
};

const LOGO_SRC = "/icon.svg";
const MAX_POINTS = 9000;
const HALF_SIZE = 1.38; // world units from centre to edge of the mark

/** Small deterministic PRNG so the cloud looks the same on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function sampleLogo(src: string, size = 280): Promise<Cloud> {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  await img.decode();

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.drawImage(img, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;

  const raw: number[] = [];
  for (let y = 0; y < size; y += 2) {
    for (let x = (y / 2) % 2; x < size; x += 2) {
      const i = (y * size + x) * 4;
      if (data[i + 3] < 110) continue;
      raw.push(x, y, data[i], data[i + 1], data[i + 2]);
    }
  }

  const available = raw.length / 5;
  const stride = Math.max(1, Math.ceil(available / MAX_POINTS));
  const count = Math.floor(available / stride);
  const rand = mulberry32(1987);

  const positions = new Float32Array(count * 3);
  const starts = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  for (let n = 0; n < count; n++) {
    const k = n * stride * 5;
    const px = (raw[k] / size - 0.5) * 2;
    const py = -(raw[k + 1] / size - 0.5) * 2;
    const r2 = Math.min(1, px * px + py * py);

    positions[n * 3] = px * HALF_SIZE;
    positions[n * 3 + 1] = py * HALF_SIZE;
    positions[n * 3 + 2] = (1 - r2) * 0.32 + (rand() - 0.5) * 0.1;

    // Start on a loose shell around the mark
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const radius = 2.6 + rand() * 1.8;
    starts[n * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    starts[n * 3 + 1] = Math.sin(phi) * Math.sin(theta) * radius * 0.7;
    starts[n * 3 + 2] = Math.cos(phi) * radius - 1;

    colors[n * 3] = raw[k + 2] / 255;
    colors[n * 3 + 1] = raw[k + 3] / 255;
    colors[n * 3 + 2] = raw[k + 4] / 255;

    seeds[n] = rand();
  }

  return { count, positions, starts, colors, seeds };
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform float uSize;
  uniform float uPixelRatio;

  attribute vec3 aStart;
  attribute vec3 aColor;
  attribute float aSeed;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Staggered assembly: each point waits a little, then eases into place.
    float delay = aSeed * 0.45;
    float t = clamp((uProgress - delay) / 0.55, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 3.0);
    vec3 p = mix(aStart, position, t);

    // Idle shimmer, tiny so the mark stays crisp.
    p.z += sin(uTime * 0.8 + aSeed * 6.2831) * 0.025;
    p.xy += vec2(sin(uTime * 0.6 + aSeed * 12.0), cos(uTime * 0.5 + aSeed * 9.0)) * 0.005;

    // Pointer: push points out of the way and toward the viewer.
    vec2 d = p.xy - uPointer;
    float dist = length(d);
    float force = smoothstep(0.6, 0.0, dist) * uPointerStrength * t;
    p.xy += normalize(d + 0.0001) * force * 0.32;
    p.z += force * 0.5;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.7 + aSeed * 0.6) / -mv.z;

    vColor = aColor * (1.18 + force * 0.8);
    vAlpha = mix(0.35, 1.0, t);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

type PointerState = { x: number; y: number; inside: boolean };

function EagleCloud({ cloud, pointer, onReady }: { cloud: Cloud; pointer: React.RefObject<PointerState>; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const viewport = useThree((s) => s.viewport);
  const smooth = useRef({ x: 0, y: 0, strength: 0 });

  // Initial uniform values. Fiber builds the material from them once; the frame
  // loop then updates the live material through the `points` ref. Geometry and
  // material are declared in JSX, so fiber disposes them on unmount.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPointer: { value: new THREE.Vector2(99, 99) },
      uPointerStrength: { value: 0 },
      uSize: { value: 17 },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame((state, delta) => {
    const mesh = points.current;
    if (!mesh) return;
    const u = mesh.material.uniforms;
    const dt = Math.min(delta, 0.05);
    u.uPixelRatio.value = state.viewport.dpr;
    u.uTime.value = state.clock.elapsedTime;
    u.uProgress.value = Math.min(1, u.uProgress.value + dt / 2.6);

    const p = pointer.current;
    const s = smooth.current;
    const k = 1 - Math.exp(-dt * 6);
    s.x += (p.x - s.x) * k;
    s.y += (p.y - s.y) * k;
    s.strength += ((p.inside ? 1 : 0) - s.strength) * k;

    // Pointer from normalised canvas space (-1..1) to the mark's plane.
    const g = group.current;
    if (!g) return;
    const scale = g.scale.x || 1;
    u.uPointer.value.set((s.x * viewport.width) / 2 / scale, (s.y * viewport.height) / 2 / scale);
    u.uPointerStrength.value = s.strength;

    const t = state.clock.elapsedTime;
    const targetY = s.x * 0.32 * s.strength + Math.sin(t * 0.3) * 0.08;
    const targetX = -s.y * 0.18 * s.strength + Math.cos(t * 0.25) * 0.04;
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });

  // Fit the mark to the smaller side of the stage.
  const fit = Math.min(viewport.width, viewport.height) / (HALF_SIZE * 2.15);

  return (
    <group ref={group} scale={fit}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cloud.positions, 3]} />
          <bufferAttribute attach="attributes-aStart" args={[cloud.starts, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[cloud.colors, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[cloud.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function EagleScene({ onReady }: { onReady: () => void }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerState>({ x: 0, y: 0, inside: false });
  const [cloud, setCloud] = useState<Cloud | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let alive = true;
    sampleLogo(LOGO_SRC)
      .then((c) => alive && c.count > 0 && setCloud(c))
      .catch(() => {
        /* keep the static mark */
      });
    return () => {
      alive = false;
    };
  }, []);

  // Track the pointer over the whole hero, not just the canvas.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const field = (el.closest("[data-eagle-field]") as HTMLElement | null) ?? el;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.current.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      pointer.current.inside = true;
    };
    const onLeave = () => {
      pointer.current.inside = false;
    };
    field.addEventListener("pointermove", onMove, { passive: true });
    field.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => {
      field.removeEventListener("pointermove", onMove);
      field.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden="true">
      {cloud && (
        <Canvas
          flat
          linear
          dpr={[1, 1.75]}
          frameloop={visible ? "always" : "never"}
          camera={{ position: [0, 0, 4.4], fov: 40 }}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <EagleCloud cloud={cloud} pointer={pointer} onReady={onReady} />
        </Canvas>
      )}
    </div>
  );
}
