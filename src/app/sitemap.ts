import type { MetadataRoute } from "next";
import { isExternal, LIVE_APPS } from "@/data/apps";
import { SITE_URL } from "@/data/site";
import { guidePath, recordyGuides } from "@/data/recordyGuide";

// The homepage, each live app's landing page, and its support and privacy
// pages when they are on this site (Pocketd's live on GitHub).
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...recordyGuides.map(({ lang }) => guidePath(lang))];
  for (const app of LIVE_APPS) {
    paths.push(`/${app.slug}`);
    for (const href of [app.links.support, app.links.privacy]) {
      if (!isExternal(href)) paths.push(href);
    }
  }
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
