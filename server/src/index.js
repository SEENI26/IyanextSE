import { createApp } from './app.js';
import { config, mailEnabled, aiEnabled } from './config.js';

const server = createApp().listen(config.port, () => {
  console.log(`IYANEXT server on http://localhost:${config.port}`);
  console.log(mailEnabled ? 'Email notifications: on' : 'Email notifications: off (set SMTP_* and MAIL_* in .env)');
  console.log(aiEnabled ? `Nex chat assistant: on (${config.ai.model})` : 'Nex chat assistant: AI off, basic answers only (set ANTHROPIC_API_KEY)');
});

// Finish in-flight requests before the process exits.
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
