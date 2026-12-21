import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  port: Number(process.env.PORT) || 4000,
  isProduction: process.env.NODE_ENV === 'production',
  // Set to 1 when running behind one reverse proxy (Hostinger, Nginx, Render) so rate limiting sees real client IPs.
  trustProxy: Number(process.env.TRUST_PROXY) || 0,
  clientDist: process.env.CLIENT_DIST || path.resolve(here, '../../client/dist'),
  dataDir: process.env.DATA_DIR || path.resolve(here, '../data'),
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || '',
    to: process.env.MAIL_TO || '',
  },
};

export const mailEnabled = Boolean(config.mail.host && config.mail.from && config.mail.to);
