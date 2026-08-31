import type { MetadataRoute } from "next";
import { NAV } from "@/lib/chapters";
import { isGuideHoldEnabled } from "@/lib/hold/config";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isGuideHoldEnabled()) return [];

  const origin = "https://guide.worshippersoftruth.com";
  return NAV.flatMap((group) =>
    group.items.map((item) => ({
      url: `${origin}${item.href}`,
      changeFrequency: "weekly" as const,
    })),
  );
}
