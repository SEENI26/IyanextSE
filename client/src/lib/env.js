// Small capability checks shared by the motion and 3D code.
let webgl;

export function hasWebGL() {
  if (webgl !== undefined) return webgl;
  try {
    const canvas = document.createElement('canvas');
    webgl = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch (err) {
    webgl = false;
  }
  return webgl;
}

export function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Devices that should get the still, prerendered version of a 3D scene instead of downloading
// Three.js: people who asked for less motion or less data, slow connections, and low-end phones.
let light;
export function wantsLightMode() {
  if (light !== undefined) return light;
  if (typeof navigator === 'undefined') return false;
  const net = navigator.connection || {};
  const slowNet = !!net.saveData || /^(slow-2g|2g|3g)$/.test(net.effectiveType || '');
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const weak = coarse && ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
  light = prefersReducedMotion() || slowNet || !!weak;
  return light;
}
