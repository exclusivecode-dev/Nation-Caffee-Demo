/**
 * Coffee Nation — minimal fixed-window in-memory rate limiter.
 *
 * Good enough for a single-process Next.js server: keyed buckets in a Map,
 * lazy sweep of expired entries. Swap for Redis/upstash if we ever run
 * multiple instances — the call signature is designed to keep that easy.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

const SWEEP_INTERVAL_MS = 30_000;
const MAX_BUCKETS = 10_000; // hard cap so a flood of unique keys can't OOM us

let lastSweep = Date.now();

function sweep(now: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
  lastSweep = now;
}

/**
 * Count one request against `key`. Fixed window: the bucket resets
 * `windowMs` after its first request in the window.
 *
 * @example checkRateLimit(`inquiry:${ip}`) // 10 requests / minute (defaults)
 */
export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Lazy periodic cleanup — no timers, no background work.
  if (now - lastSweep >= SWEEP_INTERVAL_MS || buckets.size >= MAX_BUCKETS) {
    sweep(now);
  }

  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (bucket.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Best-effort client IP for rate-limit keys. Behind the Caddy gateway the
 * real client IP arrives in x-forwarded-for (possibly a chain — take the
 * first hop); fall back to a shared "local" bucket.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return "local";
}
