import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { validateEnquiry } from '../lib/validate.js';
import { saveEnquiry } from '../lib/store.js';
import { notifyTeam } from '../lib/mailer.js';
import { recordEvent, productForService, cleanPage } from '../lib/events.js';

const router = Router();

// A double click, or a retry after a dropped connection, must not store the same enquiry twice.
// The same email, service and message inside this window gets the first enquiry's reference back.
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const recent = new Map();
function duplicateOf(data) {
  const now = Date.now();
  for (const [key, hit] of recent) if (now - hit.at > DUPLICATE_WINDOW_MS) recent.delete(key);
  const key = [data.email.toLowerCase(), data.service, data.description].join('|');
  return { key, hit: recent.get(key) };
}

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'Too many enquiries from this connection. Please try again in a few minutes.' },
});

router.post('/', limiter, async (req, res, next) => {
  try {
    const { data, fields, valid, isBot } = validateEnquiry(req.body);
    // Bots that fill the hidden field get a normal-looking answer and nothing is stored.
    if (isBot) return res.status(200).json({ ok: true });
    if (!valid) return res.status(422).json({ ok: false, message: 'Please check the highlighted fields.', fields });

    const { key, hit } = duplicateOf(data);
    if (hit) return res.status(200).json({ ok: true, id: hit.id, duplicate: true });

    const record = await saveEnquiry(data, { ip: req.ip, userAgent: String(req.get('user-agent') || '').slice(0, 300) });

    recent.set(key, { id: record.id, at: Date.now() });

    // Counted in the event log by product (the product chosen in the form, if it is one).
    recordEvent({ type: 'enquiry_submit', product: productForService(data.service), page: cleanPage(data.page) || '/contact' })
      .catch((err) => console.error(`[events] could not record enquiry ${record.id}: ${err.message}`));

    // The enquiry is already saved, so a mail failure must not lose it or fail the request.
    notifyTeam(record)
      .then((sent) => { if (!sent) console.info(`[contact] ${record.id} saved (email not configured)`); })
      .catch((err) => console.error(`[contact] ${record.id} saved but email failed: ${err.message}`));

    return res.status(201).json({ ok: true, id: record.id });
  } catch (err) {
    return next(err);
  }
});

export default router;
