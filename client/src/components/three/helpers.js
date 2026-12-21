import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export const COLORS = { navy: '#003B82', deep: '#012552', electric: '#1677E8', mid: '#0F5FC2', cyan: '#62D9F5', ice: '#D8F6FF', white: '#FFFFFF' };

// A texture painted with the 2D canvas API (labels, icons, window grids). Disposed on unmount.
export function useCanvasTexture(draw, deps, width = 256, height = 256) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'), width, height);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

export function drawLabel(ctx, w, h, text, { color = '#FFFFFF', size = 0.5, weight = 700 } = {}) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${Math.round(h * size)}px "Space Grotesk", "Inter", system-ui, sans-serif`;
  ctx.fillText(text, w / 2, h / 2, w * 0.94);
}

// Eases a group's rotation toward the pointer for a light parallax.
export function usePointerTilt(ref, { x = 0.25, y = 0.18, baseX = 0, baseY = 0, still = false } = {}) {
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g || still) return;
    const k = 1 - Math.exp(-delta * 4);
    g.rotation.y += (baseY + state.pointer.x * x - g.rotation.y) * k;
    g.rotation.x += (baseX - state.pointer.y * y - g.rotation.x) * k;
  });
}

// Keeps a box of the given world size inside the view on any canvas shape.
export function useFit(width, height) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  useEffect(() => {
    if (camera.isOrthographicCamera) {
      camera.zoom = Math.min(size.width / width, size.height / height);
    } else {
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const dir = camera.position.clone().normalize();
      const dist = Math.max(height / 2 / t, width / 2 / (t * (size.width / size.height)));
      camera.position.copy(dir.multiplyScalar(dist));
    }
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size, width, height]);
}

export function setCursor(on) {
  document.body.style.cursor = on ? 'pointer' : '';
}

export const damp = (current, target, lambda, delta) => current + (target - current) * (1 - Math.exp(-lambda * delta));
