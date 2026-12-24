// Blocks the restaurant floor plan into the running CozyClay studio as clay sculpts.
// Usage: node restaurant-3d/block-in-cozyclay.mjs <path to cozyclay.mjs>
// The plan is the same file the website's Three.js scene reads.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const plan = JSON.parse(readFileSync(join(here, '../client/src/components/three/scenes/restaurantLayout.json'), 'utf8'));
const cli = process.argv[2];
if (!cli) throw new Error('Pass the path to cozyclay.mjs');
const tmp = mkdtempSync(join(tmpdir(), 'cclay-'));

let n = 0;
const box = (size, position, color, extra = {}) => ({ id: 'p' + ++n, shape: 'box', size, position, color, ...extra });
const cyl = (size, position, color, extra = {}) => ({ id: 'p' + ++n, shape: 'cylinder', size, position, color, ...extra });

const WOOD = '#9a6a43';
const DARK = '#2b2f38';
const STEEL = '#b9bec6';
const { room } = plan;

function chair(x, z, facing) {
  // facing: direction the sitter looks, as [dx, dz]
  const [dx, dz] = facing;
  return [
    box([0.42, 0.06, 0.42], [x, 0.45, z], DARK, { material: 'fabric' }),
    box([dx ? 0.05 : 0.42, 0.45, dz ? 0.05 : 0.42], [x - dx * 0.2, 0.72, z - dz * 0.2], WOOD, { material: 'wood' }),
  ];
}

function table4([x, z]) {
  return [
    box([1.2, 0.05, 0.8], [x, 0.75, z], WOOD, { material: 'wood', roundness: 0.2 }),
    cyl([0.12, 0.72, 0.12], [x, 0.36, z], DARK, { material: 'metal' }),
    ...[-0.3, 0.3].flatMap((o) => [...chair(x + o, z - 0.62, [0, 1]), ...chair(x + o, z + 0.62, [0, -1])]),
  ];
}

function table2([x, z]) {
  return [
    cyl([0.8, 0.05, 0.8], [x, 0.75, z], WOOD, { material: 'wood' }),
    cyl([0.1, 0.72, 0.1], [x, 0.36, z], DARK, { material: 'metal' }),
    ...chair(x - 0.62, z, [1, 0]),
    ...chair(x + 0.62, z, [-1, 0]),
  ];
}

const shell = [
  box([room.w, 0.04, room.d], [0, 0.02, 0], '#b98a5e', { material: 'wood' }),
  box([4.8, 0.05, 3.1], [3.6, 0.025, -2.95], '#e6e6e2', { material: 'ceramic' }),
  box([room.w + 0.15, room.h, 0.15], [-0.075, room.h / 2, -room.d / 2 - 0.075], '#ece7dd', { material: 'concrete' }),
  { ...box([0.15, room.h, room.d], [-room.w / 2 - 0.075, room.h / 2, 0], '#ece7dd', { material: 'concrete' }), id: 'leftwall' },
  box([0.5, 2.1, 1.0], [0, -0.45, plan.door], '#000000', { parent: 'leftwall', op: 'subtract' }),
  ...plan.windows.map((z) => box([0.5, 1.4, 1.4], [0, 0.1, z], '#000000', { parent: 'leftwall', op: 'subtract' })),
  ...plan.windows.map((z) => box([0.03, 1.4, 1.4], [-room.w / 2 - 0.075, 1.6, z], '#bfe3f2', { material: 'glass' })),
  box([0.12, plan.partition.h, plan.partition.d], [plan.partition.x, plan.partition.h / 2, plan.partition.z], '#ece7dd', { material: 'concrete' }),
];

const c = plan.counter;
const counter = [
  box([c.w, c.h - 0.05, c.d], [c.x, (c.h - 0.05) / 2, c.z], '#1f3a5f', { material: 'wood' }),
  box([c.w + 0.1, 0.05, c.d + 0.1], [c.x, c.h - 0.025, c.z], '#e9e4da', { material: 'stone', finish: 'gloss' }),
  box([0.36, 0.26, 0.04], [plan.pos[0], c.h + 0.25, plan.pos[1]], '#15181d', { material: 'plastic', rotation: [-15, 0, 0] }),
  box([0.2, 0.12, 0.2], [plan.pos[0], c.h + 0.06, plan.pos[1]], '#15181d', { material: 'plastic' }),
  box([0.5, 0.45, 0.45], [plan.coffee[0], c.h + 0.225, plan.coffee[1]], STEEL, { material: 'metal' }),
  box([0.9, 0.4, 0.5], [plan.pastry[0], c.h + 0.2, plan.pastry[1]], '#cfe8f2', { material: 'glass' }),
  box([plan.shelf.w, 0.04, 0.3], [plan.shelf.x, 1.45, plan.shelf.z], WOOD, { material: 'wood' }),
  box([plan.shelf.w, 0.04, 0.3], [plan.shelf.x, 1.9, plan.shelf.z], WOOD, { material: 'wood' }),
  box([2.2, 0.7, 0.04], [plan.shelf.x, 2.5, -room.d / 2 + 0.03], '#1b1e24', { material: 'plastic' }),
  ...plan.stools.flatMap(([x, z]) => [
    cyl([0.36, 0.06, 0.36], [x, 0.74, z], DARK, { material: 'fabric' }),
    cyl([0.06, 0.72, 0.06], [x, 0.36, z], STEEL, { material: 'metal' }),
  ]),
];

const p = plan.pass;
const kitchen = [
  box([p.w, p.h, p.d], [p.x, p.h / 2, p.z], STEEL, { material: 'metal' }),
  box([1.1, 0.9, 0.75], [plan.range[0], 0.45, plan.range[1]], STEEL, { material: 'metal' }),
  box([1.0, 0.9, 0.75], [plan.fryer[0], 0.45, plan.fryer[1]], STEEL, { material: 'metal' }),
  box([1.0, 0.9, 0.7], [plan.sink[0], 0.45, plan.sink[1]], STEEL, { material: 'metal' }),
  box([0.8, 2.0, 0.75], [plan.fridge[0], 1.0, plan.fridge[1]], STEEL, { material: 'metal' }),
  box([1.8, 0.9, 0.7], [plan.island[0], 0.45, plan.island[1]], STEEL, { material: 'metal' }),
  box([plan.hood.w, 0.5, 0.85], [plan.hood.x, 2.25, plan.hood.z], STEEL, { material: 'metal' }),
  box([0.5, 0.5, 0.5], [plan.hood.x, 2.75, plan.hood.z - 0.1], STEEL, { material: 'metal' }),
  box([plan.board.w, plan.board.h, 0.05], [plan.board.x, plan.board.y, plan.board.z], '#0c1a2e', { material: 'plastic', finish: 'gloss' }),
];

const extras = [
  ...plan.tables2.flatMap(table2),
  ...plan.plants.flatMap(([x, z]) => [
    cyl([0.42, 0.45, 0.42], [x, 0.225, z], '#ecebe6', { material: 'ceramic', taper: -0.25 }),
    { id: 'p' + ++n, shape: 'blob', size: [0.75, 0.95, 0.75], position: [x, 0.95, z], color: '#3f6b34', material: 'foliage', detail: { amount: 0.5 } },
  ]),
];

const groups = [
  ['Restaurant / Shell', shell],
  ['Restaurant / Counter', counter],
  ['Restaurant / Kitchen', kitchen],
  ['Restaurant / Dining back row', plan.tables4.slice(0, 3).flatMap(table4)],
  ['Restaurant / Dining front row', plan.tables4.slice(3).flatMap(table4)],
  ['Restaurant / Two-tops and plants', extras],
];

for (const [name, parts] of groups) {
  const file = join(tmp, 'args.json');
  writeFileSync(file, JSON.stringify({ name, x: 0, z: 0, recipe: { version: 1, parts } }));
  try {
    const out = execFileSync('node', [cli, 'live', 'tool', 'sculpt_object', '--args-file', file, '--timeout', '120000'], { encoding: 'utf8' });
    console.log(name, parts.length, 'parts ->', out.trim().slice(0, 300));
  } catch (err) {
    console.log(name, 'FAILED', String(err.stdout || err.message).slice(0, 600), String(err.stderr || '').slice(0, 400));
  }
}
