import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import worker from '../worker/site.mjs';

const read = file => JSON.parse(readFileSync(file, 'utf8'));
const pages = new Set(read('out/pages.json'));
const hosts = read('wrangler.jsonc').routes.map(route => {
  assert.equal(route.zone_name, 'heywrist.com');
  assert.match(route.pattern, /^(?:[a-z0-9]+\.)?heywrist\.com\/\*$/);
  assert.ok(!route.custom_domain);
  return route.pattern.slice(0, -2);
});
const env = { ASSETS: { fetch(req) {
  const path = new URL(req.url).pathname;
  try {
    return new Response(readFileSync(`out/assets${path}`));
  } catch {
    return new Response(null, { status: 404 });
  }
} } };
const get = (host, path, init) => worker.fetch(new Request(`https://${host}${path}`, init), env);

test('only the DNS-backed Next hosts, apex and www have routes', () => {
  const names = new Set(read('.next/routes-manifest.json').rewrites.beforeFiles
    .flatMap(r => r.has ?? []).filter(h => h.type === 'host').map(h => h.value));
  names.delete('betterchannels.heywrist.com');
  assert.deepEqual(hosts.toSorted(), ['heywrist.com', 'www.heywrist.com', ...names].toSorted());
});

for (const host of hosts) {
  test(host, async () => {
    const path = '/privacy?ct=a+b&mt=8';
    const http = await worker.fetch(new Request(`http://${host}${path}`), env);
    assert.equal(http.status, 308);
    assert.equal(http.headers.get('location'), `https://${host}${path}`);
    if (host === 'www.heywrist.com') {
      assert.equal((await get(host, path)).headers.get('location'), `https://heywrist.com${path}`);
      return;
    }
    assert.equal((await get(host, '/api/waitlist')).status, 405);
    assert.equal((await get(host, '/icons/heywrist.png')).status, 200);
    assert.equal((await get(host, '/quench/privacy')).headers.get('location'), '/watery/privacy');
    if (host === 'heywrist.com') return;
    const prefix = '/' + host.split('.')[0];
    for (const suffix of ['', '/privacy', '/terms', '/support']) {
      const result = await get(host, suffix);
      const page = prefix + suffix;
      assert.equal(result.status, pages.has(page) ? 200 : 404);
      assert.equal(await result.text(), readFileSync(`out/assets${pages.has(page) ? page : '/404'}.html`, 'utf8'));
      const redirect = await get(host, page);
      assert.equal(redirect.status, 308);
      assert.equal(redirect.headers.get('location'), suffix || '/');
    }
    assert.equal((await get(host, prefix + path)).headers.get('location'), '/privacy?ct=a%20b&mt=8');
    assert.equal((await get(host, prefix + '//other.example')).headers.get('location'), prefix + '/other.example');
    assert.equal((await get(host, '/', { headers: { rsc: '1' } })).headers.get('x-matched-path'), prefix + '.rsc');
  });
}

test('waitlist POST is forwarded once, without writing to the real database', async t => {
  const forward = t.mock.method(globalThis, 'fetch', async (req, init) => {
    assert.equal(req.url, 'https://heywrist-ruby.vercel.app/api/waitlist');
    assert.equal(init.redirect, 'manual');
    assert.equal(req.method, 'POST');
    assert.equal(await req.text(), '{}');
    return Response.json({ error: 'Please enter a valid email.' }, { status: 400 });
  });
  for (const host of hosts.filter(h => !h.startsWith('www.'))) {
    const result = await get(host, '/api/waitlist', { method: 'POST', body: '{}' });
    assert.equal(result.status, 400);
    assert.deepEqual(await result.json(), { error: 'Please enter a valid email.' });
  }
  assert.equal(forward.mock.callCount(), hosts.length - 1);
});
