import plan from './restaurantLayout.json';

// Shared by the tour's controls (DOM) and its 3D scene. No three.js in here.
// Positions are metres in the model's own space: x right, y up, z toward the cutaway side.

export const OFFSET = [0.75, -1.35, 0.3];
export const DOOR_Z = plan.door;
export const EYE = 1.6;

export const STOPS = [
  { id: 'exterior', label: 'Exterior', hint: 'The storefront and entrance', pos: [-17, 3.2, 4.5], look: [-6, 1.5, -0.6], fov: 38 },
  { id: 'reception', label: 'Reception', hint: 'Select the reception stand', pos: [-3.4, 1.55, -1.0], look: [-5.42, 1.0, 0.25], fov: 50 },
  { id: 'dining', label: 'Dining Hall', short: 'Dining', hint: 'Select a table', pos: [-5.1, 1.85, -0.85], look: [0.4, 0.7, 1.9], fov: 62 },
  { id: 'food', label: 'Food Display', short: 'Food', hint: 'Select a dish', pos: [2.5, 1.75, 4.2], look: [1.4, 0.8, 3.0], fov: 46 },
  { id: 'kitchen', label: 'Kitchen', hint: 'The commercial kitchen', pos: [5.45, 1.7, -1.95], look: [2.4, 0.95, -3.8], fov: 64 },
  { id: 'billing', label: 'Billing', hint: 'The billing counter', pos: [-0.35, 1.5, -1.2], look: [-1.1, 1.22, -2.6], fov: 42 },
];
export const OVERVIEW = { id: 'overview', label: 'Overview', hint: 'How an order moves: table and online orders reach the kitchen board' };
export const MOODS = ['day', 'evening', 'night'];

// Where the small location markers sit, and which stop each one opens.
export const HOTSPOTS = [
  { id: 'reception', at: [-5.42, 1.62, 0.25] },
  { id: 'food', at: [1.4, 1.42, 3.0] },
  { id: 'kitchen', at: [3.5, 2.05, -2.6] },
  { id: 'billing', at: [-1.1, 1.78, -2.6] },
];

// ---------------------------------------------------------------- sample data (demonstration only)
const t4 = plan.tables4;
const t2 = plan.tables2;
export const TABLES = [
  { id: 'table4_0', no: 1, type: 'Family Table', seats: 4, status: 'Reserved', order: 'None', at: t4[0], r: 1.05 },
  { id: 'table4_1', no: 2, type: 'Four-Seater', seats: 4, status: 'Occupied', order: '4 dishes, served', at: t4[1], r: 1.05 },
  { id: 'table4_2', no: 3, type: 'Four-Seater', seats: 4, status: 'Occupied', order: '4 dishes, served', at: t4[2], r: 1.05 },
  { id: 'table4_3', no: 4, type: 'Family Table', seats: 4, status: 'Occupied', order: '4 dishes, served', at: t4[3], r: 1.05 },
  { id: 'table4_4', no: 5, type: 'Four-Seater', seats: 4, status: 'Available', order: 'None', at: t4[4], r: 1.05 },
  { id: 'table6_0', no: 6, type: 'Six-Seater', seats: 6, status: 'Reserved', order: 'None', at: t4[5], r: 1.42 },
  { id: 'table2_0', no: 7, type: 'Couple Table', seats: 2, status: 'Occupied', order: '2 dishes, served', at: t2[0], r: 0.98 },
  { id: 'table2_1', no: 8, type: 'Premium Dining', seats: 2, status: 'Available', order: 'None', at: t2[1], r: 0.98 },
];
export const STATUS_COLOR = { Available: '#1fa971', Occupied: '#e04a3f', Reserved: '#f08c1a' };

export const DISHES = {
  biryani: { name: 'Special Chicken Biryani', price: 250, category: 'Main Course', hot: true },
  friedrice: { name: 'Vegetable Fried Rice', price: 160, category: 'Main Course', hot: true },
  pizza: { name: 'Pepperoni Pizza', price: 320, category: 'Main Course', hot: true },
  burger: { name: 'Burger with Fries', price: 180, category: 'Snacks', hot: true },
  dosa: { name: 'Dosa with Chutney and Sambar', price: 90, category: 'South Indian', hot: true },
  idli: { name: 'Idli with Sambar', price: 60, category: 'South Indian', hot: true },
  meal: { name: 'Indian Meals', price: 150, category: 'Main Course', hot: true },
  chicken: { name: 'Grilled Chicken', price: 280, category: 'Starters', hot: true },
  pasta: { name: 'Pasta in Tomato Sauce', price: 220, category: 'Main Course', hot: true },
  dessert: { name: 'Chocolate Cake', price: 120, category: 'Desserts', hot: false },
  juice: { name: 'Fresh Orange Juice', price: 80, category: 'Beverages', hot: false },
};

export const PANELS = {
  reception: {
    title: 'Restaurant Reception',
    rows: [['Table Reservations', '18'], ['Today\u2019s Bookings', '32'], ['Waiting Customers', '5'], ['Active Orders', '12']],
    next: { label: 'Explore Dining Hall', stop: 'dining' },
  },
  kitchen: {
    title: 'Kitchen Management',
    rows: [['Active Orders', '12'], ['Preparing', '7'], ['Ready', '5'], ['Pending', '0']],
    next: { label: 'Go to Billing', stop: 'billing' },
  },
  billing: {
    title: 'Billing Management',
    rows: [['Today\u2019s Orders', '86'], ['Completed Bills', '74'], ['Pending Payments', '12'], ['Today\u2019s Sales', '\u20B942,500']],
    next: { label: 'Back to Exterior', stop: 'exterior' },
  },
};

// ---------------------------------------------------------------- walking
// Boxes the visitor cannot enter: [x0, x1, z0, z1], each with about 30 cm of clearance.
const pad = 0.3;
const box = (x, z, w, d) => [x - w / 2 - pad, x + w / 2 + pad, z - d / 2 - pad, z + d / 2 + pad];
const c = plan.counter;
const p = plan.pass;
const pa = plan.partition;
const BARRIERS = [
  ...t4.slice(0, 5).map(([x, z]) => box(x, z, 1.25, 1.75)),
  box(t4[5][0], t4[5][1], 1.95, 1.95),
  ...t2.map(([x, z]) => box(x, z, 1.75, 0.85)),
  [c.x - c.w / 2 - 0.4, c.x + c.w / 2 + 0.35, -4.6, -1.62],
  box(pa.x, pa.z, 0.16, pa.d),
  box(p.x, p.z, p.w, p.d + 0.12),
  [pa.x, 6.1, -4.6, -3.62 + pad],
  box(plan.island[0], plan.island[1], 1.85, 0.74),
  ...plan.plants.map(([x, z]) => box(x, z, 0.3, 0.3)),
  box(-5.42, 0.25, 0.5, 0.64),
  box(2.8, 0.6, 0.1, 0.1),
  box(2.8, 3.0, 0.1, 0.1),
  ...plan.windows.map((z) => box(-6.5, z, 0.4, 1.5)),
  box(-7.35, plan.windows[0] + 0.95, 1.0, 1.9),
  [-14.7, -8.4, DOOR_Z - 1.75, DOOR_Z - 1.0],
  [-14.7, -8.4, DOOR_Z + 1.0, DOOR_Z + 1.75],
];

export function canWalk(x, z, door) {
  const inside = x > -5.7 && x < 5.7 && z > -4.2 && z < 4.2;
  const doorway = x >= -6.75 && x <= -5.6 && Math.abs(z - DOOR_Z) < 0.55 && door > 0.7;
  const outside = x < -6.5 && x > -17.5 && Math.abs(z) < 9;
  if (!inside && !doorway && !outside) return false;
  return !BARRIERS.some(([x0, x1, z0, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
}
