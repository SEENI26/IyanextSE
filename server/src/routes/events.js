import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { cleanClick, recordEvent } from '../lib/events.js';

const router = Router();

// Generous limit: a visitor may click several contact links, but nobody needs hundreds.
const limiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 60, standardHeaders: true, legacyHeaders: false, message: { ok: false } });

// POST /api/events { type: 'whatsapp_click' | 'phone_click', product, page }
router.post('/', limiter, async (req, res, next) => {
  try {
    const event = cleanClick(req.body);
    if (!event) return res.status(400).json({ ok: false });
    await recordEvent(event);
    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

export default router;
