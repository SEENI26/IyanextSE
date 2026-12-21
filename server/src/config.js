import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  port: Number(process.env.PORT) || 4000,
  isProduction: process.env.NODE_ENV === 'production',
  // Which proxies may set X-Forwarded-For, so rate limiting sees real client IPs.
  // TRUST_PROXY overrides it (a hop count such as 1, or an Express trust list). By default only
  // proxies on the same machine or a private network are trusted, which covers Hostinger's
  // front proxy while a visitor connecting directly still cannot fake their IP.
  trustProxy: trustProxySetting(process.env.TRUST_PROXY),
  clientDist: process.env.CLIENT_DIST || path.resolve(here, '../../client/dist'),
  // Must survive redeploys: Hostinger publishes every build into a new folder. ENQUIRY_DIR is the
  // persistent folder the earlier version of the site was given, so it is honoured too.
  dataDir: process.env.DATA_DIR || process.env.ENQUIRY_DIR || path.resolve(here, '../data'),
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || '',
    to: process.env.MAIL_TO || '',
  },
};

// Nex, the website chat assistant. The key only ever lives on the server.
config.ai = {
  apiKey: process.env.ANTHROPIC_API_KEY || '',
  model: process.env.NEX_MODEL || 'claude-opus-5-5',
  effort: process.env.NEX_EFFORT || 'low',
};

export const aiEnabled = Boolean(config.ai.apiKey);

function trustProxySetting(value) {
  if (value === undefined || value === '') return 'loopback, linklocal, uniquelocal';
  if (/^\d+$/.test(value)) return Number(value);
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

export const mailEnabled = Boolean(config.mail.host && config.mail.from && config.mail.to);
