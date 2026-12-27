// Only publish browser assets and prerendered output. The Node waitlist
// handler and Next's server bundles must never be served as files.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('.next/prerender-manifest.json', 'utf8'));
const pages = [];
rmSync('out/assets', { recursive: true, force: true });
cpSync('public', 'out/assets', { recursive: true, filter: src => !src.endsWith('.DS_Store') });
cpSync('.next/static', 'out/assets/_next/static', { recursive: true });
for (const path of Object.keys(manifest.routes)) {
  const stem = path === '/' ? '/index' : path;
  const src = `.next/server/app${stem}`;
  const dst = `out/assets${stem}`;
  if (existsSync(`${src}.body`)) {
    cpSync(`${src}.body`, dst);
    continue;
  }
  pages.push(path);
  cpSync(`${src}.html`, `${dst}.html`);
  // The direct /_not-found route is a 200 on Vercel. Only the real 404
  // response carries Next's noindex tag.
  if (path === '/_not-found') {
    const html = readFileSync(`${src}.html`, 'utf8');
    writeFileSync('out/assets/404.html', html);
    writeFileSync(`${dst}.html`, html.replace('<meta name="robots" content="noindex"/>', ''));
  }
  // Preserve existing Next clients' navigation and segment prefetch URLs.
  for (const suffix of ['.rsc', '.segments']) {
    if (existsSync(src + suffix)) cpSync(src + suffix, dst + suffix, { recursive: true });
  }
}
writeFileSync('out/pages.json', JSON.stringify(pages));
console.log(`Packaged ${pages.length} documents for Workers Static Assets.`);
