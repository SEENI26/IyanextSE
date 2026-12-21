import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';
import { aiEnabled } from '../config.js';
import { clean, validateLead } from '../lib/validate.js';
import { notifyLead } from '../lib/mailer.js';
import { askIya, AiUnavailableError } from '../lib/iya/ai.js';
import { fallbackReply } from '../lib/iya/fallback.js';
import { CONTACT } from '../lib/iya/prompt.js';
import { startSession, getSession, addMessage, isSessionId, saveLead, saveFeedback, pruneOldChats } from '../lib/iya/store.js';

const router = Router();

const limit = (minutes, max, message) => rateLimit({
  windowMs: minutes * 60 * 1000,
  limit: max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message },
});
const sessionLimiter = limit(10, 20, 'Too many new chats from this connection. Please try again in a few minutes.');
const messageLimiter = limit(10, 40, "You're sending messages quickly. Please wait a few minutes and try again.");
const leadLimiter = limit(10, 5, 'Too many enquiries from this connection. Please try again in a few minutes.');
const feedbackLimiter = limit(10, 60, 'Too many requests. Please try again shortly.');

const MAX_MESSAGE = 1000;
const MAX_MESSAGES_PER_SESSION = 80;
const meta = (req) => ({ ip: req.ip, user_agent: String(req.get('user-agent') || '').slice(0, 300) });

// Old chat logs are removed after the retention period: once at start-up, then daily.
const prune = () => pruneOldChats().then((n) => n && console.info(`[iya] removed ${n} old chat log file(s)`)).catch((e) => console.error('[iya] prune failed', e.message));
prune();
setInterval(prune, 24 * 60 * 60 * 1000).unref();

router.get('/status', (req, res) => res.json({ ok: true, ai: aiEnabled, contact: CONTACT }));

router.post('/session', sessionLimiter, async (req, res, next) => {
  try {
    const visitorId = isSessionId(req.body?.visitorId) ? req.body.visitorId : null;
    const sessionId = await startSession({ visitorId, ...meta(req) });
    return res.status(201).json({ ok: true, sessionId });
  } catch (err) {
    return next(err);
  }
});

router.post('/message', messageLimiter, async (req, res, next) => {
  try {
    const { sessionId } = req.body || {};
    const message = clean(req.body?.message, MAX_MESSAGE + 1);
    const lang = ['en', 'ta'].includes(req.body?.lang) ? req.body.lang : null;
    if (!isSessionId(sessionId)) return res.status(400).json({ ok: false, message: 'This chat has expired. Please start a new chat.', code: 'session' });
    if (!message) return res.status(422).json({ ok: false, message: 'Please type a message.' });
    if (message.length > MAX_MESSAGE) return res.status(422).json({ ok: false, message: `Please keep messages under ${MAX_MESSAGE} characters.` });

    const session = await getSession(sessionId);
    if (!session) return res.status(404).json({ ok: false, message: 'This chat has expired. Please start a new chat.', code: 'session' });
    if (session.messageCount >= MAX_MESSAGES_PER_SESSION) {
      return res.status(429).json({ ok: false, message: 'This chat has reached its message limit. Please contact the team directly or start a new chat.' });
    }

    await addMessage(sessionId, session, 'user', message);

    let answer;
    try {
      answer = await askIya(session.history, { lang });
    } catch (err) {
      logAiError(err);
      answer = fallbackReply(message, { lang });
    }

    const messageId = await addMessage(sessionId, session, 'assistant', answer.reply, { intent: answer.intent, fallback: Boolean(answer.fallback) });
    return res.json({ ok: true, messageId, ...answer });
  } catch (err) {
    return next(err);
  }
});

router.post('/lead', leadLimiter, async (req, res, next) => {
  try {
    const { data, fields, valid, isBot } = validateLead(req.body);
    if (isBot) return res.status(200).json({ ok: true });
    if (!valid) return res.status(422).json({ ok: false, message: 'Please check the highlighted fields.', fields });

    const sessionId = isSessionId(req.body?.sessionId) ? req.body.sessionId : null;
    const lead = await saveLead({
      session_id: sessionId,
      customer_name: data.name,
      business_name: data.business,
      phone: data.phone,
      email: data.email,
      service_type: data.service,
      project_description: data.description,
      preferred_contact: data.preferredContact,
      consent: data.consent,
    }, meta(req));

    // Saved first, so a mail failure cannot lose the enquiry.
    notifyLead(lead)
      .then((sent) => { if (!sent) console.info(`[iya] lead ${lead.id} saved (email not configured)`); })
      .catch((err) => console.error(`[iya] lead ${lead.id} saved but email failed: ${err.message}`));

    // Tell the assistant, so it does not offer the form again in this chat.
    if (sessionId) {
      const session = await getSession(sessionId);
      if (session) await addMessage(sessionId, session, 'assistant', '(The visitor submitted the enquiry form. It was saved and the IYANEXT team will contact them.)', { event: 'lead_submitted', lead_id: lead.id });
    }
    return res.status(201).json({ ok: true, id: lead.id });
  } catch (err) {
    return next(err);
  }
});

router.post('/feedback', feedbackLimiter, async (req, res, next) => {
  try {
    const { sessionId, messageId, rating } = req.body || {};
    if (!isSessionId(sessionId) || !isSessionId(messageId) || !['helpful', 'not_helpful'].includes(rating)) {
      return res.status(422).json({ ok: false, message: 'Invalid feedback.' });
    }
    await saveFeedback({ session_id: sessionId, message_id: messageId, rating, feedback: clean(req.body?.feedback, 500) });
    return res.status(201).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

function logAiError(err) {
  if (err instanceof AiUnavailableError) return console.warn(`[iya] AI unavailable: ${err.message}`);
  if (err instanceof Anthropic.AuthenticationError) return console.error('[iya] Claude rejected the API key: check ANTHROPIC_API_KEY');
  if (err instanceof Anthropic.PermissionDeniedError) return console.error(`[iya] Claude permission denied: ${err.message}`);
  if (err instanceof Anthropic.RateLimitError) return console.warn('[iya] Claude rate limit reached');
  if (err instanceof Anthropic.BadRequestError) return console.error(`[iya] Claude rejected the request: ${err.message}`);
  if (err instanceof Anthropic.APIError) return console.error(`[iya] Claude API error ${err.status}: ${err.message}`);
  return console.error('[iya] AI call failed:', err);
}

export default router;
