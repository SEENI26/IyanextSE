// Vite plugin: keeps the parts of Three.js that no scene uses out of the build.
// React Three Fiber registers every Three.js class, so that any of them can be written as a JSX tag
// (<mesh>, <boxGeometry>...). This looks up which tags the site's scenes really use and registers
// only those classes; the bundler then drops the rest.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');
const FIBER = /@react-three\/fiber\/dist\/react-three-fiber\.esm\.js$/;
const IMPORT = "import * as THREE from 'three';";
const REGISTER = 'extend(THREE)';
// Tags used inside libraries rather than in our own files: Drei's PerspectiveCamera.
const LIBRARY_TAGS = ['perspectiveCamera', 'group'];

export function usedClasses() {
  const tags = new Set(LIBRARY_TAGS);
  for (const file of fs.readdirSync(src, { recursive: true })) {
    if (!/\.jsx?$/.test(file)) continue;
    const code = fs.readFileSync(path.join(src, file), 'utf8');
    if (!/@react-three\/fiber|from 'three'/.test(code) && !/components\/(three|products)\//.test(file)) continue;
    for (const m of code.matchAll(/<([a-z][A-Za-z0-9]*)/g)) tags.add(m[1]);
  }
  return [...tags].map((t) => t[0].toUpperCase() + t.slice(1)).filter((name) => typeof THREE[name] === 'function').sort();
}

export default function threeCatalogue() {
  return {
    name: 'three-catalogue',
    apply: 'build',
    transform(code, id) {
      if (!FIBER.test(id.split('?')[0])) return null;
      // A new version of the library may be written differently. Stop then, instead of quietly
      // shipping scenes with missing parts.
      const uses = code.replace(/\/\/.*$/gm, '').match(/\bTHREE\b/g) || [];
      if (uses.length !== 2 || !code.includes(IMPORT) || !code.includes(REGISTER)) {
        throw new Error('three-catalogue: @react-three/fiber has changed; check scripts/three-catalogue.mjs');
      }
      const names = usedClasses().join(', ');
      return { code: code.replace(IMPORT, `import { ${names} } from 'three';`).replace(REGISTER, `extend({ ${names} })`), map: null };
    },
  };
}
