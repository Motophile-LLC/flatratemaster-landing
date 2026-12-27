import type { MetadataRoute } from "next";
import { LAST_MODIFIED, SITE_URL, TRADE_PAGES } from "@/lib/seo-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_MODIFIED);

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/flat-rate-pay-audit`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/trades`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...TRADE_PAGES.map((trade) => ({
      url: `${SITE_URL}/trades/${trade.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
