#!/usr/bin/env node
// Fails the build if any page would render per request or if middleware
// (src/middleware.ts or src/proxy.ts) exists.
//
// Why: Vercel's Hobby plan allows 4 hours of Active CPU a month for the whole
// team (heywrist.com, resuai.co, resumecheckers.com). This site's middleware
// ran on every request, billed about 85 ms each, and in December 2026 the team
// went over and was paused, taking every app's privacy and support pages
// offline. Subdomains are served by host rules in next.config.ts, which
// Vercel's router applies without running a function. Runs after `next build`
// (see package.json), on Vercel too, so a regression fails the deploy.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const nextDir = join(process.cwd(), '.next');
const read = (f) => JSON.parse(readFileSync(join(nextDir, f), 'utf8'));
const problems = [];

const appPaths = read('app-path-routes-manifest.json');
const prerender = read('prerender-manifest.json');
const staticRoutes = new Set(Object.keys(prerender.routes));
const ssgRoutes = new Set(Object.keys(prerender.dynamicRoutes));
const hasHtml = (route) => existsSync(join(nextDir, 'server/app', route === '/' ? 'index.html' : `${route}.html`));

const pages = Object.entries(appPaths).filter(([e]) => e.endsWith('/page')).map(([, r]) => r);
for (const route of pages) {
  if (!(staticRoutes.has(route) || ssgRoutes.has(route) || hasHtml(route))) problems.push(`page ${route} is rendered on every request`);
}

const fnConfig = join(nextDir, 'server/functions-config-manifest.json');
if (existsSync(fnConfig) && read('server/functions-config-manifest.json').functions?.['/_middleware']) {
  problems.push('a middleware/proxy file exists (src/middleware.ts or src/proxy.ts)');
}
if (Object.keys(read('server/middleware-manifest.json').middleware ?? {}).length) {
  problems.push('an edge middleware exists (src/middleware.ts)');
}

if (problems.length) {
  console.error('\nStatic-build check failed: this build would spend Vercel Active CPU on every visit.');
  for (const p of problems) console.error(`  - ${p}`);
  console.error(
    '\nThe Hobby plan allows 4 hours of Active CPU a month for the whole team; going over pauses heywrist.com and\n' +
      "every app's legal pages. Serve subdomains and redirects from next.config.ts, and keep pages free of\n" +
      'headers(), cookies(), searchParams and force-dynamic.\n',
  );
  process.exit(1);
}
console.log(`Static-build check passed: all ${pages.length} pages prerendered, no middleware.`);
