// Metadata and JSON-LD for the app pages and the homepage. The root layout
// sets metadataBase and `canonical: "./"`, so every page's canonical URL and
// og:url resolve to its own path on SITE_URL.
import type { Metadata } from "next";
import type { LiveApp } from "@/data/apps";
import { CONTACT_EMAIL, PUBLISHER_NAME, SITE_NAME, SITE_URL, X_URL } from "@/data/site";

export const baseOpenGraph = {
  type: "website",
  siteName: SITE_NAME,
  locale: "en_US",
  url: "./",
} as const;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// Store genres that have a schema.org application category search engines
// accept. Productivity has none, so an app filed under it takes the category of
// its second genre.
const CATEGORY: Record<string, string> = {
  Business: "BusinessApplication",
  Education: "EducationalApplication",
  Finance: "FinanceApplication",
  "Health & Fitness": "HealthApplication",
  Lifestyle: "LifestyleApplication",
  Utilities: "UtilitiesApplication",
};

function applicationCategory(app: LiveApp): string {
  for (const genre of app.store.genres) {
    if (CATEGORY[genre]) return CATEGORY[genre];
  }
  return "UtilitiesApplication";
}

/** For an app's layout: the title template its policy pages use, and its icon as og:image. */
export function appLayoutMetadata(app: LiveApp): Metadata {
  return {
    title: { default: app.storeName, template: `%s | ${app.name}` },
    description: app.description,
    openGraph: {
      ...baseOpenGraph,
      images: [{ url: `/icons/${app.slug}.png`, width: 512, height: 512, alt: `${app.name} app icon` }],
    },
  };
}

/** For an app's landing page: the store name as the title. */
export function appPageMetadata(app: LiveApp): Metadata {
  return { title: app.storeName, description: app.description };
}

function operatingSystem(app: LiveApp): string {
  const min = app.store.minimumOsVersion;
  const parts = [`iOS ${min} or later`];
  if (app.store.iPad) parts.push(`iPadOS ${min} or later`);
  if (app.store.appleWatch) parts.push("watchOS");
  return parts.join(", ");
}

export function appJsonLd(app: LiveApp) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: app.storeName,
    alternateName: app.name,
    description: app.description,
    url: `${SITE_URL}/${app.slug}`,
    image: `${SITE_URL}/icons/${app.slug}.png`,
    screenshot: app.screenshots.map((s) => `${SITE_URL}${s.src}`),
    operatingSystem: operatingSystem(app),
    applicationCategory: applicationCategory(app),
    downloadUrl: app.appStoreUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: PUBLISHER_NAME, url: SITE_URL },
    ...(app.links.source ? { sameAs: [app.links.source] } : {}),
  };
}

export function siteJsonLd(apps: readonly LiveApp[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: PUBLISHER_NAME,
        alternateName: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icons/heywrist.png`,
        email: CONTACT_EMAIL,
        sameAs: [X_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "ItemList",
        name: `${PUBLISHER_NAME} apps on the App Store`,
        numberOfItems: apps.length,
        itemListElement: apps.map((app, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: app.storeName,
          url: `${SITE_URL}/${app.slug}`,
        })),
      },
    ],
  };
}
