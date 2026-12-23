// Prints the first-party event log as counts by product: enquiries, WhatsApp clicks, phone clicks.
// Usage: npm run events --prefix server            (all time)
//        npm run events --prefix server -- 30      (last 30 days)
import { readEvents } from '../src/lib/events.js';

const days = Number(process.argv[2]) || 0;
const since = days ? Date.now() - days * 86400000 : 0;
const events = (await readEvents()).filter((e) => !since || Date.parse(e.at) >= since);
const types = ['enquiry_submit', 'whatsapp_click', 'phone_click'];
const rows = {};
for (const e of events) {
  rows[e.product] = rows[e.product] || Object.fromEntries(types.map((t) => [t, 0]));
  if (e.type in rows[e.product]) rows[e.product][e.type] += 1;
}
console.log(`${events.length} events${days ? ` in the last ${days} days` : ''}\n`);
console.log(['product'.padEnd(30), 'enquiries', 'whatsapp', 'phone'].join('  '));
for (const [product, c] of Object.entries(rows).sort()) {
  console.log([product.padEnd(30), String(c.enquiry_submit).padStart(9), String(c.whatsapp_click).padStart(8), String(c.phone_click).padStart(5)].join('  '));
}
