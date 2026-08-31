import "server-only";

import { cookies } from "next/headers";
import { GUIDE_COOKIE_MAX_AGE, GUIDE_COOKIE_NAME } from "./config";
import { guideCookieValue } from "./hmac";

export async function writeGuideCookie(
  fingerprint: string,
  secret: string,
): Promise<void> {
  const jar = await cookies();
  jar.set(GUIDE_COOKIE_NAME, guideCookieValue(fingerprint, secret), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: GUIDE_COOKIE_MAX_AGE,
  });
}
