import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';

// First-party event log: one JSON line per event in data/events.jsonl, next to the enquiries.
// Events: enquiry_submit (written by the server when an enquiry is saved), whatsapp_click and
// phone_click (sent by the browser). Each line holds only the time, the event, the product and
// the page path: no IP address, no cookies, nothing that identifies a visitor.
// Summarise with: npm run events --prefix server

const file = path.join(config.dataDir, 'events.jsonl');

// Product slugs, as in client/src/content/products.js, and the names the forms send.
export const PRODUCT_SLUGS = [
  'school-erp', 'offline-billing-software', 'online-billing-software',
  'boutique-management-software', 'restaurant-ordering-system', 'hotel-management-system',
];
const PRODUCT_BY_SERVICE = {
  'GleeDesks School ERP': 'school-erp',
  'Offline Billing Software': 'offline-billing-software',
  'Online Billing Software': 'online-billing-software',
  'Boutique Management Software': 'boutique-management-software',
  'Restaurant Ordering System': 'restaurant-ordering-system',
  'Hotel Management System': 'hotel-management-system',
};
export const productForService = (service) => PRODUCT_BY_SERVICE[service] || 'none';

export const CLICK_TYPES = ['whatsapp_click', 'phone_click'];
const PAGE = /^\/[a-z0-9\-/]{0,119}$/;

// Returns a clean event, or null when the input is not one we record.
export function cleanClick(body) {
  const input = body && typeof body === 'object' ? body : {};
  if (!CLICK_TYPES.includes(input.type)) return null;
  const product = PRODUCT_SLUGS.includes(input.product) ? input.product : 'none';
  const page = typeof input.page === 'string' && PAGE.test(input.page) ? input.page : '';
  return { type: input.type, product, page };
}

export const cleanPage = (page) => (typeof page === 'string' && PAGE.test(page) ? page : '');

export async function recordEvent(event) {
  const line = { at: new Date().toISOString(), ...event };
  await fs.mkdir(config.dataDir, { recursive: true });
  await fs.appendFile(file, JSON.stringify(line) + '\n', 'utf8');
  return line;
}

export async function readEvents() {
  try {
    const text = await fs.readFile(file, 'utf8');
    return text.split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}
