import type { MetadataRoute } from "next";

import { isIndexable, siteUrl } from "@/config/site";

/**
 * Bloquea la indexación hasta que NEXT_PUBLIC_SITE_URL y
 * NEXT_PUBLIC_ALLOW_INDEXING=true estén configuradas en producción.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
