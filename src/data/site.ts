// Site-wide constants. Every absolute URL the site prints (canonical links,
// Open Graph, JSON-LD, the sitemap) is built from SITE_URL: www.heywrist.com
// redirects here, and <slug>.heywrist.com pages declare these URLs as their
// canonical form.
export const SITE_URL = "https://heywrist.com";

// The wordmark and title suffix stay "HeyWrist"; the policies and copyright
// lines name the publisher "Hey Wrist".
export const SITE_NAME = "HeyWrist";
export const PUBLISHER_NAME = "Hey Wrist";
export const CONTACT_EMAIL = "founder@heywrist.com";

export const X_HANDLE = "awesome_fingers";
export const X_URL = `https://x.com/${X_HANDLE}`;

export function appStoreUrl(appStoreId: string): string {
  return `https://apps.apple.com/app/id${appStoreId}`;
}
