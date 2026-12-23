// First-party event log: WhatsApp and phone clicks, by product. Sent to our own server
// (/api/events), which appends them to a file next to the stored enquiries. No cookies, no
// third parties, nothing that identifies the visitor. Form submissions are logged by the server
// itself when an enquiry is saved, so they are counted even if this script is blocked.
import { productSlugForPath } from '../content/products.js';

export function track(type, { product = 'none', page } = {}) {
  if (typeof window === 'undefined') return;
  const body = JSON.stringify({ type, product, page: page || window.location.pathname });
  try {
    if (navigator.sendBeacon && navigator.sendBeacon('/api/events', new Blob([body], { type: 'application/json' }))) return;
  } catch (err) { /* fall through to fetch */ }
  fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
}

// One listener for the whole site: any WhatsApp or phone link, wherever it is on the page.
// The product comes from the nearest [data-product] element, else from the page's URL.
export function listenForContactClicks() {
  const onClick = (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const type = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? 'whatsapp_click' : href.startsWith('tel:') ? 'phone_click' : null;
    if (!type) return;
    const holder = a.closest('[data-product]');
    const product = holder ? holder.getAttribute('data-product') : productSlugForPath(window.location.pathname);
    track(type, { product });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
