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
  // Same public Apple campaign provider as sonapro.chat. Pool the Recordy
  // website links across languages to reach Apple's reporting threshold.
  if (appStoreId === "6760845363") {
    return `https://apps.apple.com/app/apple-store/id${appStoreId}?pt=127480247&ct=hw-recordy-web&mt=8`;
  }
  return `https://apps.apple.com/app/id${appStoreId}`;
}
