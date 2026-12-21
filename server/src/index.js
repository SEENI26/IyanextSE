import { createApp } from './app.js';
import { config, mailEnabled } from './config.js';

const server = createApp().listen(config.port, () => {
  console.log(`IYANEXT server on http://localhost:${config.port}`);
  console.log(mailEnabled ? 'Email notifications: on' : 'Email notifications: off (set SMTP_* and MAIL_* in .env)');
});

// Finish in-flight requests before the process exits.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
