const WINDOW_MS = 60 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const MAX_TRACKED_ADDRESSES = 10_000;

type RateLimitEntry = { count: number; resetAt: number };
const submissions = new Map<string, RateLimitEntry>();

export function checkRateLimit(address: string, now = Date.now()) {
  const entry = submissions.get(address);

  if (!entry || entry.resetAt <= now) {
    if (submissions.size >= MAX_TRACKED_ADDRESSES) {
      for (const [key, value] of submissions) {
        if (value.resetAt <= now) submissions.delete(key);
      }
    }
    if (submissions.size >= MAX_TRACKED_ADDRESSES) {
      return { allowed: false, retryAfter: 60 };
    }
    submissions.set(address, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (entry.count >= MAX_SUBMISSIONS) {
    return { allowed: false, retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)) };
  }

  entry.count += 1;
  return { allowed: true, retryAfter: 0 };
}
