/**
 * Fixed-window rate limiter, per key, in-memory.
 *
 * Designed for a single-process Node runtime. For multi-instance deployments,
 * swap the Map for a shared store (Redis). Each check increments the current
 * window's counter and returns whether the caller is within the limit, plus
 * the remaining budget and the window's end timestamp for Retry-After.
 */

type Window = { count: number; resetAt: number };

const buckets = new Map<string, Window>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const window: Window = { count: 1, resetAt: now + windowMs };
    buckets.set(key, window);
    return { ok: true, remaining: limit - 1, resetAt: window.resetAt };
  }
  existing.count += 1;
  const ok = existing.count <= limit;
  return { ok, remaining: Math.max(0, limit - existing.count), resetAt: existing.resetAt };
}

/** Periodic cleanup to keep the map from growing without bound. */
let sweeping = false;
export function sweepExpired() {
  if (sweeping) return;
  sweeping = true;
  const now = Date.now();
  for (const [key, window] of buckets) {
    if (window.resetAt <= now) buckets.delete(key);
  }
  sweeping = false;
}
