# heywrist.com

Next.js 16 app pages, support, terms and privacy policies. Use Node 22.12+ and `npm ci`, then `npm run dev` for local work. Never submit test addresses to the live waitlist.

## Deployment

**28 December 2026: staged on Cloudflare.** The public apex and www still resolve to Vercel. Cloudflare refused to attach them while the existing A records are present (100117). Check DNS and Worker bindings before assuming a cutover. A Git push can still update the Vercel origin.

1. Run `npm run lint`, `npm run build:worker` and `npm run check:routing`. The build packages only public files, prerendered documents, Next data and browser assets under `out/assets`. Keep route changes in `next.config.ts` and `worker/site.mjs` consistent.
2. With Wrangler signed in to the site account, run `npm run deploy`. This rebuilds and deploys `heywrist-site` to [workers.dev](https://heywrist-site.ball-breaker.workers.dev/) and any domains already attached. Once attached, this immediately changes production. A Git push never deploys the Worker.
3. Check the public URLs with `npm run check:live`. This also checks existing app subdomains, which stay on their own DNS records. Verify the Worker separately before attachment. Send `X-Heywrist-Preview-Www: 1` to workers.dev to test the www redirect.

**One-time domain attachment:** compare every route to the live site first. Coordinate the replacement of only the two conflicting A records with the DNS administrator. `npm run attach:domains` applies `wrangler.domains.jsonc` to the already deployed Worker. Keep all mail and app DNS intact. Verify both hosts, mail and subdomains, then repeat route checks from three locations every five minutes for 30 minutes.

**Fallback:** from the checkout with the built `out/` directory, run `npm run deploy:vercel`. This deploys `ORIGIN=vercel` in one step without changing DNS. It uses the public origin `heywrist-ruby.vercel.app`, so requests cannot loop through the apex. The www and HTTP redirects run in both modes. Run `npm run deploy` to return to static hosting. Keep the Vercel project available: the waitlist still uses its API, and older documents can request legacy JavaScript there.

## Page counts

The static Worker increments one daily D1 counter per known page on the apex. It skips prefetches, common bots, probes and workers.dev. Counts are document requests, including reloads. The counter stores only the UTC date, page path and total. No cookies or client beacon are used. The Vercel build retains its original analytics. `worker/schema.sql` defines the existing table.

```sh
npx wrangler d1 execute heywrist-page-counts --remote --command 'SELECT day,path,views FROM page_counts ORDER BY day DESC,path LIMIT 100'
```
