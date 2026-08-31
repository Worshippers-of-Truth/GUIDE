type Bucket = { count: number; resetAt: number };

const attempts = new Map<string, Bucket>();

export function allowUnlockAttempt(
  key: string,
  limit = 8,
  windowMs = 5 * 60_000,
): boolean {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || now >= current.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
