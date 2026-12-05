import type { NextConfig } from "next";

// Apps also served from their own subdomain: <slug>.heywrist.com/<path> shows
// heywrist.com/<slug>/<path>. App Store listings link the legal pages in both
// forms, so removing an app here breaks a live store link.
//
// These are config rules rather than middleware because Vercel applies them in
// its router, before any function runs. The middleware that did this before ran
// on every request and was billed about 85 ms of Active CPU per call, roughly 40
// minutes a month of the Hobby plan's 4 hours, which helped get the team paused
// in December 2026.
const subdomainApps = [
  "screenaway",
  "autosleepy",
  "recordy",
  "streaky",
  "watery",
  "chatty",
  "notes",
  "chronofit",
  "lumina",
  "structured",
  "betterchannels",
  "pdf",
];

const onSubdomain = (app: string) => [
  { type: "host" as const, value: `${app}.heywrist.com` },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Watery was renamed Quench in the App Store, but its pages still live
      // under /watery because that is the slug the shipped app and the App
      // Store `privacyPolicyUrl` both point at. Anyone reading the app's name
      // and typing /quench/privacy got a 404, so send the whole /quench prefix
      // to the pages that exist. Strictly additive: /quench had no route of
      // its own.
      {
        source: "/quench/:path*",
        destination: "/watery/:path*",
        permanent: false,
      },
      // A doubled prefix on a subdomain goes to the clean URL (308), e.g.
      // notes.heywrist.com/notes/privacy -> notes.heywrist.com/privacy.
      ...subdomainApps.flatMap((app) => [
        {
          source: `/${app}`,
          has: onSubdomain(app),
          destination: "/",
          permanent: true,
        },
        {
          source: `/${app}/:path*`,
          has: onSubdomain(app),
          destination: "/:path*",
          permanent: true,
        },
      ]),
    ];
  },
  async rewrites() {
    return {
      // beforeFiles, so a subdomain's /privacy resolves to /<slug>/privacy
      // before Next looks for a page at /privacy. Left alone on subdomains:
      // /api (global routes), Next's and Vercel's own assets, /icons and the
      // favicon. Everything else in public/ would be rewritten, so keep
      // subdomain-visible files under icons/.
      //
      // Order matters: Next feeds each rewrite's result to the rules after it,
      // so the root rule comes last (listed first, "/" -> "/notes" would then
      // match the general rule and become "/notes/notes").
      beforeFiles: subdomainApps.flatMap((app) => [
        {
          source:
            "/:path((?!api(?:/|$)|_next|_vercel|icons/|favicon\\.ico$).+)",
          has: onSubdomain(app),
          destination: `/${app}/:path`,
        },
        { source: "/", has: onSubdomain(app), destination: `/${app}` },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
