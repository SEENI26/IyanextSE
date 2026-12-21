import Anthropic from '@anthropic-ai/sdk';
import { config, aiEnabled } from '../../config.js';
import { SYSTEM_PROMPT, REPLY_SCHEMA } from './prompt.js';

let client = null;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: config.ai.apiKey, timeout: 45_000, maxRetries: 2 });
  return client;
}

// Server-side refusal fallbacks are a beta. If the API rejects the beta request shape,
// the plain request is used from then on.
let useFallbacks = true;

const LANG_NOTE = {
  en: '(The visitor set the chat language to English.)',
  ta: '(The visitor set the chat language to Tamil. Reply in Tamil script.)',
};

export class AiUnavailableError extends Error {}

// history: [{ role: 'user' | 'assistant', text }] oldest first, ending with the visitor's new message.
export async function askIya(history, { lang } = {}) {
  if (!aiEnabled) throw new AiUnavailableError('ANTHROPIC_API_KEY is not set');

  const messages = history.map((m) => ({ role: m.role, content: m.text }));
  const last = messages[messages.length - 1];
  if (lang && LANG_NOTE[lang]) last.content = [{ type: 'text', text: last.content }, { type: 'text', text: LANG_NOTE[lang] }];

  const params = {
    model: config.ai.model,
    max_tokens: 16000,
    // The instructions are identical for every visitor, so they are cached.
    system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
    messages,
    output_config: {
      effort: config.ai.effort,
      format: { type: 'json_schema', schema: REPLY_SCHEMA },
    },
  };

  let response;
  try {
    response = useFallbacks
      ? await getClient().beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
      : await getClient().messages.create(params);
  } catch (err) {
    if (useFallbacks && err instanceof Anthropic.BadRequestError) {
      console.warn(`[iya] request with refusal fallbacks was rejected (${err.message}); continuing without them`);
      useFallbacks = false;
      response = await getClient().messages.create(params);
    } else {
      throw err;
    }
  }

  if (response.stop_reason === 'refusal') throw new AiUnavailableError(`refused (${response.stop_details?.category ?? 'no category'})`);
  if (response.stop_reason === 'max_tokens') throw new AiUnavailableError('reply was cut off at max_tokens');

  const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new AiUnavailableError('reply was not valid JSON');
  }

  const u = response.usage || {};
  console.info(`[iya] ${response.model} in=${u.input_tokens} cache_read=${u.cache_read_input_tokens ?? 0} cache_write=${u.cache_creation_input_tokens ?? 0} out=${u.output_tokens}`);
  return normalise(data);
}

// The schema already shapes the reply; this keeps the website safe if a field is off anyway.
function normalise(d) {
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const hint = d && typeof d.lead_hint === 'object' && d.lead_hint ? d.lead_hint : {};
  const reply = str(d?.reply, 2000);
  if (!reply) throw new AiUnavailableError('reply was empty');
  return {
    reply,
    language: ['en', 'ta', 'tanglish'].includes(d.language) ? d.language : 'en',
    intent: str(d.intent, 40) || 'other',
    quickReplies: (Array.isArray(d.quick_replies) ? d.quick_replies : []).map((q) => str(q, 40)).filter(Boolean).slice(0, 4),
    showLeadForm: d.show_lead_form === true,
    showContact: d.show_contact === true,
    leadHint: {
      service: str(hint.service, 80),
      description: str(hint.description, 600),
      name: str(hint.name, 80),
      business: str(hint.business, 120),
      phone: str(hint.phone, 20),
      email: str(hint.email, 120),
    },
  };
}
