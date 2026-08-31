import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  GUIDE_COOKIE_NAME,
  getGuideFingerprint,
  getGuideSecret,
  isGuideHoldEnabled,
} from "@/lib/hold/config";
import { requestHasGuideCookie } from "@/lib/hold/hmac";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isGuideHoldEnabled()) {
    return NextResponse.next();
  }

  if (pathname === "/held" || pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    return NextResponse.next();
  }

  const fingerprint = getGuideFingerprint();
  const cookie = request.cookies.get(GUIDE_COOKIE_NAME)?.value;
  if (requestHasGuideCookie(cookie, fingerprint, getGuideSecret())) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/held", request.url));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|avif)$).*)",
  ],
};
