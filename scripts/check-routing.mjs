#!/usr/bin/env node
// Checks every app URL form the App Store listings use, by HTTP status.
//
//   npm run check:routing   after `npm run build`: starts `next start` on a free
//                           port and sends each request with the subdomain's Host
//                           header.
//   npm run check:live      the same requests against production.
//
// The URL list comes from the build: the subdomain apps from the host rules in
// routes-manifest.json, the pages from app-path-routes-manifest.json. So a new
// app or a new policy page is covered without editing this file. A legal link
// that 404s fails App Review guideline 3.1.2, and the listings link both
// heywrist.com/<slug>/privacy and <slug>.heywrist.com/privacy.
//
// Sends only GET requests; /api/analytics/view is probed with GET, which the
// route refuses (405) without writing anything.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import { spawn } from 'node:child_process';

const live = process.argv.includes('--live');
const cwd = process.cwd();
const nextDir = join(cwd, '.next');
const read = (f) => JSON.parse(readFileSync(join(nextDir, f), 'utf8'));
if (!existsSync(join(nextDir, 'routes-manifest.json'))) {
  console.error('No build found: run `npm run build` first.');
  process.exit(1);
}

const routes = read('routes-manifest.json');
const subdomainApps = [
  ...new Set(
    routes.rewrites.beforeFiles
      .flatMap((r) => r.has ?? [])
      .filter((h) => h.type === 'host' && h.value.endsWith('.heywrist.com'))
      .map((h) => h.value.replace('.heywrist.com', '')),
  ),
];
const pages = new Set(
  Object.entries(read('app-path-routes-manifest.json'))
    .filter(([e]) => e.endsWith('/page'))
    .map(([, r]) => r),
);
const appSlugs = [...pages].filter((p) => /^\/[a-z0-9-]+$/.test(p) && p !== '/_not-found').map((p) => p.slice(1));
const icons = new Set(readdirSync(join(cwd, 'public/icons')));
const subpages = ['privacy', 'terms', 'support'];

// [host, path, expected status, expected Location path (redirects only)]
const cases = [['heywrist.com', '/', 200]];
for (const slug of appSlugs) {
  cases.push(['heywrist.com', `/${slug}`, 200]);
  for (const sub of subpages) cases.push(['heywrist.com', `/${slug}/${sub}`, pages.has(`/${slug}/${sub}`) ? 200 : 404]);
}
for (const app of subdomainApps) {
  const host = `${app}.heywrist.com`;
  cases.push([host, '/', 200]);
  for (const sub of subpages) cases.push([host, `/${sub}`, pages.has(`/${app}/${sub}`) ? 200 : 404]);
  cases.push([host, `/${app}`, 308, '/']);
  cases.push([host, `/${app}/privacy`, 308, '/privacy']);
  cases.push([host, `/icons/${app}.png`, icons.has(`${app}.png`) ? 200 : 404]);
  cases.push([host, '/api/analytics/view', 405]);
}
cases.push(['heywrist.com', '/quench/privacy', 307, '/watery/privacy']);
cases.push(['heywrist.com', '/privacy', 404]);

function request(host, path, base) {
  return new Promise((resolve) => {
    const opts = live
      ? { host, path, method: 'GET', headers: { 'user-agent': 'heywrist-check-routing' } }
      : { host: '127.0.0.1', port: base, path, method: 'GET', headers: { host } };
    const req = (live ? https : http).request(opts, (res) => {
      res.resume();
      resolve({ status: res.statusCode, location: res.headers.location ?? '' });
    });
    req.setTimeout(20000, () => req.destroy(new Error('timeout')));
    req.on('error', (e) => resolve({ status: 0, error: e.code || e.message }));
    req.end();
  });
}

const freePort = () =>
  new Promise((resolve) => {
    const s = net.createServer().listen(0, () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

let server;
let port;
if (!live) {
  port = await freePort();
  server = spawn(join(cwd, 'node_modules/.bin/next'), ['start', '-p', String(port)], { cwd, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    up = (await request('heywrist.com', '/', port)).status === 200;
    if (!up) await new Promise((r) => setTimeout(r, 500));
  }
  if (!up) {
    server.kill();
    console.error('next start did not come up');
    process.exit(1);
  }
}

const failures = [];
let skipped = 0;
for (const [host, path, want, wantLocation] of cases) {
  const got = await request(host, path, port);
  if (live && got.status === 0 && got.error === 'ENOTFOUND') {
    skipped++; // no DNS record for this subdomain (a retired app)
    continue;
  }
  const locationPath = got.location ? new URL(got.location, `https://${host}`).pathname : '';
  const ok = got.status === want && (wantLocation === undefined || locationPath === wantLocation);
  if (!ok) failures.push(`${host}${path}: got ${got.status || got.error}${got.location ? ' -> ' + got.location : ''}, want ${want}${wantLocation ? ' -> ' + wantLocation : ''}`);
}
server?.kill();

console.log(`${live ? 'Live' : 'Local'} routing check: ${cases.length - skipped - failures.length} of ${cases.length - skipped} URLs as expected${skipped ? `, ${skipped} skipped (no DNS)` : ''}; ${subdomainApps.length} subdomain apps, ${appSlugs.length} app pages.`);
if (failures.length) {
  for (const f of failures) console.error('  FAIL ' + f);
  process.exit(1);
}
