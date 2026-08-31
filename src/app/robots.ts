import type { MetadataRoute } from "next";
import { isGuideHoldEnabled } from "@/lib/hold/config";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (isGuideHoldEnabled()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://guide.worshippersoftruth.com/sitemap.xml",
  };
}
