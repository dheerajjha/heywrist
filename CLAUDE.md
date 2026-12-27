# heywrist.com

The website for the heywrist apps: a landing page per app, plus its privacy policy, terms and support pages. Next.js 16.2 (App Router), React 19, Tailwind 4. This Next.js version changes APIs that older ones had, so read the matching guide in `node_modules/next/dist/docs/` before using an API you haven't checked.

- **Layout:** each app lives at `src/app/<slug>/`, with `privacy/`, `terms/` and `support/` subpages using `src/app/components/PolicyLayout.tsx`.
  - Slugs are the apps' repository names, not their store names: `chatty` is Sona, `notes` is Dexter, `watery` is Quench (`next.config.ts` redirects `/quench/*` there).
  - Pass `slug` to PolicyLayout explicitly. Without it, links are derived from the display name, so a rename sends the breadcrumb and the Terms link to a 404.
- **Live apps:** the homepage and each live app's landing page and header/footer are built from data, so an app's copy lives in one place.
  - `src/data/appStore.ts` is a snapshot of each App Store record (name, version, genres, iPad and Watch support, store description), taken from Apple's lookup API and committed; nothing is fetched at build or request time. `src/data/apps.ts` holds the site copy written from it; `screenshots.ts` and `themes.ts` hold the images and colors.
  - Copy describes the live version only, with no prices. Take data-handling claims only from the app's privacy page or store description.
  - Pocketd is open source: its privacy policy and support live on GitHub, so it has no subpages here.
  - Screenshots are imported from `src/assets/` so they are served from `/_next/`; on `<slug>.heywrist.com` the subdomain rewrite catches everything else except `/icons/`, so a file in `public/` outside `icons/` breaks there.
- **Retired apps** (`structured`, `autosleepy`, `betterchannels`, `chronofit`, `lumina`, `flappybody`, `pdf`) keep their routes and policy pages for old links. Their layouts use `components/RetiredApp.tsx`, which marks every page noindex.
- **Search:** the root layout sets `canonical: "./"`, so every page names its own heywrist.com path as canonical, also when served from a subdomain. `src/app/robots.ts` and `src/app/sitemap.ts` list the homepage and the live apps' landing, support and privacy pages.
  - `src/data/recordyGuide.ts` supplies the static `/recordy/transcribe-audio/<locale>` pages, alternate language links, support links and sitemap entries. Check the free duration limit, import and share labels against the distributed Recordy build before changing the instructions.
  - Recordy links from this site share the App Store campaign `hw-recordy-web` in `src/data/site.ts`. It includes the landing page and guides in every language. Use a separate campaign for links inside another app.
- **Subdomains:** host-based rules in `next.config.ts` serve `<slug>.heywrist.com/<path>` from `/<slug>/<path>` for the apps listed in `subdomainApps`, and 308 a doubled prefix to the clean URL. tickd.heywrist.com is retired; Tickd's pages are at heywrist.com/tickd.
  - Don't add middleware (`src/proxy.ts` or `src/middleware.ts`). Vercel bills about 85 ms of Active CPU for every call; this site's middleware ran on every request and helped exhaust the team's Hobby allowance (4 h a month), which took the site and every app's legal pages offline in December 2026. Vercel's router applies the config rules without running a function, and the pages are static, so a page view costs no CPU.
- **Live store links:** App Store listings link to these pages in both forms, `heywrist.com/<slug>/privacy` and `<slug>.heywrist.com/privacy`, so renaming a slug or dropping a subdomain breaks a live store link.
  - The bare `/privacy` path returns 404, so never link it.
  - Check every changed URL by HTTP status (`npm run check:live` covers every app's legal URLs; for one URL, `curl -s -o /dev/null -w "%{http_code}" -L <url>`). A legal link that is present but 404s fails App Review guideline 3.1.2.
- **Privacy pages** state what the build in the store does today.
  - When an app's data handling changes, update its page so it's true by the time that build goes live.
  - Audit a page against every property of every analytics call that app sends, and against any AI text the app's backend retains.
- **Production data:** `/api/waitlist` writes waitlist emails to a production MongoDB (`MONGODB_URI`, `MONGODB_DB`). Don't send test data to the deployed site.
  - Cloudflare counts document requests by UTC day and known path in D1 `heywrist-page-counts` (query in README). Use `DocumentLink` for internal navigation so each page requests its HTML. No cookies, visitor identifiers, query strings or extra analytics requests. Vercel builds keep their original analytics. Keep Mongo's old `pageviews` collection dormant.
- **Commands:** `npm run dev`, `npm run build`, `npm run lint`.
  - `npm run build` ends with `scripts/check-static-build.mjs`, which fails the build (on Vercel too) if a page renders per request or middleware exists.
  - `npm run check:routing` (after a build) serves the build locally and requests every app's landing, privacy, terms and support URL in both forms, plus the subdomain redirects, by HTTP status. `npm run check:live` sends the same requests to production. The URL list comes from the build, so a new app is covered automatically. Run the first before pushing a routing or new-app change and the second after its deploy.
- **Deploys:** `npm run deploy` builds and publishes Cloudflare Worker `heywrist-site` with static assets; every attached hostname updates immediately. A push can update the Vercel origin and app subdomains but never publishes the Worker. Keep both builds working. Mirror redirects and headers in `worker/site.mjs`. The waitlist still runs on Vercel.
  - 28 Dec 2026: workers.dev staged; apex and www still on Vercel. Attachment failed with 100117 (existing A records). See README for the separate `npm run attach:domains` step after parity checks and DNS coordination. Never change app subdomains or mail records.
  - Keep the built output for `npm run deploy:vercel`, the one-deploy fallback through `heywrist-ruby.vercel.app`. Restore static hosting with `npm run deploy`. Verify the actual domain bindings and HTTP responses after each change.
- `/typeroster` is the native Mac font manager. Its Help menu and store record use `/typeroster/support` and `/typeroster/privacy`; its sample font credits are on `/typeroster/terms`.
