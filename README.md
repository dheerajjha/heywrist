# heywrist.com

Next.js 16 app pages, support, terms and privacy policies. Use Node 22.12+ and `npm ci`, then `npm run dev` for local work. Never submit test addresses to the live waitlist.

## Deployment

**2 January 2027: Cloudflare Worker `heywrist-site` serves heywrist.com, www and 11 app subdomains.** Publish with `npm run deploy` or use `npm run deploy:built` after checking the build below. Pushing to GitHub can update the Vercel fallback, but does not publish these pages.

1. Run `npm run lint`, `npm run build:worker`, `npm run check:routing` and `npm run check:worker`. The build packages public files, prerendered documents, Next data and browser assets under `out/assets`. Keep `next.config.ts`, `worker/site.mjs` and the explicit host routes in `wrangler.jsonc` consistent. The static build uses Cloudflare-specific website disclosures on QuillSign and TypeRoster.
2. With Wrangler signed in to the site account, `npm run deploy:built` publishes the checked `out/` with the current Worker and routes. `npm run deploy` rebuilds first. Both update [workers.dev](https://heywrist-site.ball-breaker.workers.dev/) and every proxied hostname immediately. A Git push never deploys the Worker.
3. Run `npm run check:live` against public DNS. Before enabling proxy, test the actual TLS host, path and route with e.g. `curl -sSI --connect-to recordy.heywrist.com:443:config.heywrist.com:443 https://recordy.heywrist.com/privacy`. Check for `x-heywrist-site: static` and `x-matched-path: /recordy/privacy`. Also compare `/robots.txt`: Cloudflare's Bot Preference Sync can replace that response after the Worker runs.

**Switch:** use the existing DNS records, Full (strict) TLS and the 13 exact Worker routes. Change only the proxy status of the listed web hosts. No Worker custom domains, wildcard routes, record replacements or changes to mail, config or API hosts. Verify from three locations at cutover and every five minutes for 30 minutes.

**Rollback:** turn proxy off (DNS only) on affected records. Leave both services running through DNS cache expiry. Keep the Vercel project available: waitlist POSTs and missing legacy JS chunks still go to the fixed HTTPS alias `heywrist-ruby.vercel.app`. Never send those requests back through a site route.

## Page counts

The static Worker increments one daily D1 counter per known page on the apex. It skips prefetches, common bots, probes and workers.dev. Counts are document requests, including reloads. The counter stores only the UTC date, page path and total. No cookies or client beacon are used. The Vercel build retains its original analytics. `worker/schema.sql` defines the existing table.

```sh
npx wrangler d1 execute heywrist-page-counts --remote --command 'SELECT day,path,views FROM page_counts ORDER BY day DESC,path LIMIT 100'
```
