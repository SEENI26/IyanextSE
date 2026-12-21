import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import readline from 'node:readline';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { config } from '../../config.js';

// File storage for Nex, one JSON object per line, with the same records the brief describes as
// tables: chat_sessions, chat_messages, chat_feedback (monthly files, pruned after
// CHAT_RETENTION_MONTHS) and chat_leads (kept, like contact form enquiries).

const dir = path.join(config.dataDir, 'chat');
const RETENTION_MONTHS = Math.max(1, Number(process.env.CHAT_RETENTION_MONTHS) || 6);
const MONTHLY = ['chat_sessions', 'chat_messages', 'chat_feedback'];

const month = (d = new Date()) => d.toISOString().slice(0, 7);
const fileFor = (table, d) => path.join(dir, MONTHLY.includes(table) ? `${table}-${month(d)}.jsonl` : `${table}.jsonl`);

async function append(table, record) {
  await fs.mkdir(dir, { recursive: true });
  await fs.appendFile(fileFor(table), JSON.stringify(record) + '\n', 'utf8');
}

// ---- conversation memory -------------------------------------------------------------------
const MAX_TURNS = 24; // messages sent to the model per request
const IDLE_MS = 3 * 60 * 60 * 1000;
const MAX_SESSIONS = 5000;
const sessions = new Map();

export const isSessionId = (id) => typeof id === 'string' && /^[0-9a-f-]{36}$/i.test(id);

export async function startSession({ visitorId, ip, userAgent }) {
  const id = randomUUID();
  const now = new Date().toISOString();
  sessions.set(id, { history: [], messageCount: 0, lastActivity: Date.now() });
  trimSessions();
  await append('chat_sessions', { session_id: id, visitor_id: visitorId || null, started_at: now, status: 'active', ip, user_agent: userAgent });
  return id;
}

export async function getSession(id) {
  let s = sessions.get(id);
  if (!s) {
    // The server restarted (for example after a deploy): rebuild the recent turns from this month's log.
    const history = await loadHistory(id);
    if (history === null) return null;
    s = { history, messageCount: history.filter((m) => m.role === 'user').length, lastActivity: Date.now() };
    sessions.set(id, s);
    trimSessions();
  }
  s.lastActivity = Date.now();
  return s;
}

export async function addMessage(id, session, role, text, extra = {}) {
  const record = { id: randomUUID(), session_id: id, sender: role === 'user' ? 'visitor' : 'iya', message: text, created_at: new Date().toISOString(), ...extra };
  session.history.push({ role, text });
  if (session.history.length > MAX_TURNS) session.history.splice(0, session.history.length - MAX_TURNS);
  if (role === 'user') session.messageCount += 1;
  await append('chat_messages', record);
  return record.id;
}

async function loadHistory(id) {
  const file = fileFor('chat_messages');
  try {
    const stat = await fs.stat(file);
    if (stat.size > 50 * 1024 * 1024) return null;
  } catch {
    return null;
  }
  const history = [];
  const lines = readline.createInterface({ input: createReadStream(file, 'utf8'), crlfDelay: Infinity });
  for await (const line of lines) {
    if (!line.includes(id)) continue;
    try {
      const r = JSON.parse(line);
      if (r.session_id === id) history.push({ role: r.sender === 'visitor' ? 'user' : 'assistant', text: r.message });
    } catch { /* skip a damaged line */ }
  }
  return history.length ? history.slice(-MAX_TURNS) : null;
}

function trimSessions() {
  const now = Date.now();
  for (const [key, s] of sessions) if (now - s.lastActivity > IDLE_MS) sessions.delete(key);
  while (sessions.size > MAX_SESSIONS) sessions.delete(sessions.keys().next().value);
}

// ---- leads and feedback ----------------------------------------------------------------------
export async function saveLead(lead, meta) {
  const record = { id: randomUUID(), ...lead, created_at: new Date().toISOString(), lead_status: 'new', ...meta };
  await append('chat_leads', record);
  return record;
}

export async function saveFeedback(feedback) {
  const record = { id: randomUUID(), ...feedback, created_at: new Date().toISOString() };
  await append('chat_feedback', record);
  return record;
}

// ---- retention -------------------------------------------------------------------------------
export async function pruneOldChats() {
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - RETENTION_MONTHS);
  const oldest = month(cutoff);
  let names = [];
  try { names = await fs.readdir(dir); } catch { return 0; }
  let removed = 0;
  for (const name of names) {
    const m = name.match(/^(chat_sessions|chat_messages|chat_feedback)-(\d{4}-\d{2})\.jsonl$/);
    if (m && m[2] < oldest) { await fs.unlink(path.join(dir, name)); removed += 1; }
  }
  return removed;
}
