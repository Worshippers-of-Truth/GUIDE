import { createHmac, timingSafeEqual } from "node:crypto";

export function guideCookieValue(fingerprint: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`wot-guide:${fingerprint}`)
    .digest("hex");
}

export function guideCookieMatches(
  cookie: string,
  fingerprint: string,
  secret: string,
): boolean {
  const expected = guideCookieValue(fingerprint, secret);
  const left = Buffer.from(cookie);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function requestHasGuideCookie(
  cookie: string | undefined,
  fingerprint: string | undefined,
  secret: string,
): boolean {
  if (!cookie || !fingerprint) return false;
  try {
    return guideCookieMatches(cookie, fingerprint, secret);
  } catch {
    return false;
  }
}
