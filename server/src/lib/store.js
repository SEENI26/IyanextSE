import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { config } from '../config.js';

const file = path.join(config.dataDir, 'enquiries.jsonl');

// Appends one enquiry per line. Simple, durable and easy to move into a database later:
// swap this module for one that writes to Postgres or MongoDB and nothing else changes.
export async function saveEnquiry(data, meta) {
  const record = { id: randomUUID(), receivedAt: new Date().toISOString(), ...data, ...meta };
  await fs.mkdir(config.dataDir, { recursive: true });
  await fs.appendFile(file, JSON.stringify(record) + '\n', 'utf8');
  return record;
}
