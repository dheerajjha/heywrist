import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// Everything may be crawled. Retired apps' pages stay crawlable so that their
// noindex tags can be seen.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
