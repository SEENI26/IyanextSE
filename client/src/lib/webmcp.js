// WebMCP: tells an AI agent working in the visitor's browser what it can do on this website, as
// named tools, so it does not have to guess from the page (https://webmachinelearning.github.io/webmcp).
// The tools only do what a visitor can already do here: read about IYANEXT, read a page, and send
// an enquiry through the same API as the contact form. Browsers without WebMCP skip all of this.
import { SITE, LISTED, PAGES, abs } from '../seo.js';

const text = (value) => ({ content: [{ type: 'text', text: value }] });
const READ_ONLY = { readOnlyHint: true };

function pathOf(input) {
  let p = String(input || '').trim();
  try { if (/^https?:\/\//i.test(p)) p = new URL(p).pathname; } catch (err) { return null; }
  p = '/' + p.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  return LISTED[p] ? p : null;
}

const TOOLS = [
  {
    name: 'get_company_info',
    title: 'IYANEXT company details',
    description: 'Who IYANEXT is and how to reach the company: what it does, email, phone numbers, WhatsApp, where it is based and how pricing works.',
    inputSchema: { type: 'object', properties: {} },
    annotations: READ_ONLY,
    execute: async () => text(JSON.stringify({
      name: SITE.name,
      url: `${SITE.url}/`,
      description: SITE.description,
      email: SITE.email,
      phones: SITE.phones,
      whatsapp: SITE.whatsapp,
      basedIn: `${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.countryName}`,
      founder: `${SITE.founder.name}, ${SITE.founder.jobTitle}`,
      contactPage: abs('/contact'),
      pricing: 'Quoted per project after a written scope. No fixed prices are published.',
    }, null, 2)),
  },
  {
    name: 'list_pages',
    title: 'List the pages of iyanext.com',
    description: 'Every public page of iyanext.com with its path, title, a one-sentence description and the section it belongs to (Services, Products, Portfolio and so on).',
    inputSchema: { type: 'object', properties: {} },
    annotations: READ_ONLY,
    execute: async () => text(JSON.stringify(Object.entries(LISTED).map(([path, m]) => ({
      path, url: abs(path), title: m.title, description: m.description, section: m.parent ? PAGES[m.parent].nav : m.nav,
    })), null, 2)),
  },
  {
    name: 'get_page',
    title: 'Read a page of iyanext.com',
    description: 'The full text of one page of iyanext.com as Markdown. Give the page path from list_pages, for example "/services/website-development".',
    inputSchema: {
      type: 'object',
      properties: { path: { type: 'string', description: 'Page path such as "/products/school-erp", or the full https://iyanext.com/... address' } },
      required: ['path'],
    },
    annotations: READ_ONLY,
    execute: async ({ path } = {}) => {
      const p = pathOf(path);
      if (!p) throw new Error(`There is no page at "${path}". Call list_pages for the pages that exist.`);
      const response = await fetch(p, { headers: { Accept: 'text/markdown' } });
      if (!response.ok) throw new Error(`The page could not be read (HTTP ${response.status}).`);
      return text(await response.text());
    },
  },
  {
    name: 'send_enquiry',
    title: 'Send an enquiry to IYANEXT',
    description: 'Sends a project enquiry to the IYANEXT team, exactly as the contact form on /contact does. The team replies by email. Use the person\'s own details and words, and only after they have agreed to send it and to be contacted about it.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The person\'s full name' },
        email: { type: 'string', description: 'Email address the team should reply to' },
        country: { type: 'string', description: 'The person\'s country, for example "India"' },
        service: { type: 'string', description: 'The service or product the enquiry is about, for example "Website Development", "Custom Software Development", "AI Development", "Mobile App Development", "GleeDesks School ERP" or "A product demo"' },
        description: { type: 'string', description: 'What they want to build or ask, in a sentence or more (at least 10 characters)' },
        company: { type: 'string', description: 'Company or organisation name (optional)' },
        phone: { type: 'string', description: 'Phone number with country code (optional)' },
        consent: { type: 'boolean', description: 'Must be true: the person has agreed that IYANEXT may contact them about this enquiry' },
      },
      required: ['name', 'email', 'country', 'service', 'description', 'consent'],
    },
    annotations: { readOnlyHint: false },
    execute: async (input = {}) => {
      if (input.consent !== true) throw new Error('Not sent: ask the person to confirm that IYANEXT may contact them about this enquiry, then call again with consent set to true.');
      try {
        // Loaded only when an agent sends an enquiry, so other visitors do not download it.
        const { sendEnquiry } = await import('./api.js');
        const result = await sendEnquiry({
          name: input.name, email: input.email, phone: input.phone || '', company: input.company || '', country: input.country,
          service: input.service, description: input.description, consent: true, website: '', page: window.location.pathname,
        });
        return text(`The enquiry was sent to IYANEXT${result.id ? ` (reference ${result.id})` : ''}. The team replies by email.`);
      } catch (error) {
        const fields = error.fields ? ' ' + Object.values(error.fields).join(' ') : '';
        throw new Error(`Not sent: ${error.message}${fields}`);
      }
    },
  },
];

// Called once when the page loads (main.jsx).
export function registerAgentTools() {
  if (typeof navigator === 'undefined') return;
  const context = navigator.modelContext || (typeof document !== 'undefined' && document.modelContext);
  if (!context || typeof context.registerTool !== 'function') return;
  for (const tool of TOOLS) {
    try {
      const done = context.registerTool(tool);
      if (done && typeof done.catch === 'function') done.catch(() => {});
    } catch (err) { /* a tool the browser will not take must not stop the page from loading */ }
  }
}
