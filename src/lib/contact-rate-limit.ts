import { createHash } from 'node:crypto';
import { isIP } from 'node:net';

const windowMs = 10 * 60 * 1000;
const maxAttempts = 5;
const maxBuckets = 4096;
const attempts = new Map<string, { count: number; expires: number }>();

function clientKey(request: Request) {
  // Vercel overwrites this header at its ingress. Use one shared bucket elsewhere.
  const ip =
    process.env.VERCEL === '1'
      ? request.headers.get('x-vercel-forwarded-for')?.trim()
      : null;
  return ip && isIP(ip)
    ? createHash('sha256').update(ip).digest('hex')
    : 'shared';
}

export function contactRetryAfter(request: Request) {
  const now = Date.now();
  const key = clientKey(request);
  const existing = attempts.get(key);

  if (existing && existing.expires > now) {
    if (existing.count >= maxAttempts)
      return Math.ceil((existing.expires - now) / 1000);
    existing.count++;
    return 0;
  }

  for (const [bucket, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(bucket);
  }
  if (attempts.size >= maxBuckets) return Math.ceil(windowMs / 1000);
  attempts.set(key, { count: 1, expires: now + windowMs });
  return 0;
}
