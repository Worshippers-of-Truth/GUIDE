export const GUIDE_COOKIE_NAME = "wot-guide";
export const GUIDE_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export function isGuideHoldEnabled(): boolean {
  const raw = process.env.GUIDE_HOLD_ENABLED?.trim().toLowerCase();
  if (raw === "0" || raw === "false" || raw === "off" || raw === "open") {
    return false;
  }
  return true;
}

export function getGuidePasswordHash(): string | undefined {
  const hash = process.env.GUIDE_PASSWORD_HASH?.trim();
  return hash || undefined;
}

export function getGuidePasswordPlain(): string | undefined {
  const plain = process.env.GUIDE_PASSWORD?.trim();
  return plain || undefined;
}

export function getGuideSecret(): string {
  return (
    process.env.GUIDE_SECRET?.trim() ||
    getGuidePasswordHash() ||
    getGuidePasswordPlain() ||
    "wot-guide-dev-insecure"
  );
}

/** Cookie is bound to this so a password change closes old doors. */
export function getGuideFingerprint(): string | undefined {
  return getGuidePasswordHash() || getGuidePasswordPlain();
}

export function hasGuidePassword(): boolean {
  return Boolean(getGuideFingerprint());
}
