import pagePaths from '../out/pages.json' with { type: 'json' };

const pages = new Set(pagePaths);
const vercel = 'https://heywrist-ruby.vercel.app';
const revalidate = 'public, max-age=0, must-revalidate';
const hsts = 'max-age=63072000';
const vary = 'rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch';

function redirect(request, location, status = 308, https = true) {
  const html = https && request.headers.get('accept')?.includes('text/html');
  const headers = new Headers({ location, 'content-type': html ? 'text/html' : 'text/plain' });
  if (https) {
    headers.set('cache-control', revalidate);
    headers.set('strict-transport-security', hsts);
  }
  if (status === 308) headers.set('refresh', `0;url=${location}`);
  const body = html
    ? `<!doctype html>\n<!-- https://vercel.app -->\n<h1>Redirecting (${status})</h1>\nThe document has moved\n<a href="${encodeURI(location).replaceAll('&', '&amp;')}">here</a>\n`
    : https ? 'Redirecting...\n' : 'Redirecting...';
  return new Response(request.method === 'HEAD' ? null : body, { status, headers });
}

async function upstream(request, url) {
  // Fixed public production alias: never resolve the newly attached domain
  // back to this Worker. Follow no redirects, including on waitlist POSTs.
  const target = new URL(vercel);
  target.pathname = url.pathname;
  target.search = url.search;
  const req = new Request(target, request);
  req.headers.delete('host');
  req.headers.set('accept-encoding', 'identity');
  const response = await fetch(req, { redirect: 'manual' });
  const headers = new Headers(response.headers);
  headers.set('strict-transport-security', hsts);
  if (response.status === 404 || headers.get('x-matched-path')?.startsWith('/_not-found')) {
    headers.delete('accept-ranges');
  } else if (headers.has('content-disposition')) headers.set('accept-ranges', 'bytes');
  const location = headers.get('location');
  if (location?.startsWith(vercel + '/')) headers.set('location', location.slice(vercel.length));
  return new Response(response.body, { status: response.status, headers });
}

function count(request, env, ctx, path) {
  const h = request.headers;
  if (new URL(request.url).hostname !== 'heywrist.com' || request.method !== 'GET' || !h.get('accept')?.includes('text/html') ||
      h.has('next-router-prefetch') || /prefetch/i.test(h.get('sec-purpose') || h.get('purpose')) ||
      /bot|crawler|spider|heywrist-check/i.test(h.get('user-agent'))) return;
  // Only known page paths ever reach this statement. No query strings,
  // identifiers, IPs, referrers, cookies, or per-visitor event rows.
  ctx.waitUntil(env.COUNTS.prepare(`
    INSERT INTO page_counts(day, path, views) VALUES (date('now'), ?, 1)
    ON CONFLICT(day, path) DO UPDATE SET views = views + 1
  `).bind(path).run().catch(() => {}));
}

// The assets binding can return a full 200 even for a single byte range.
// Only buffer for explicit ranges; the site's largest asset is under 1 MB.
async function partial(request, result, headers, range) {
  const bytes = await result.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const last = range[1] && range[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
  const valid = start <= last;
  headers.set('content-range', `bytes ${valid ? `${start}-${last}` : '*'}/${size}`);
  const body = valid ? bytes.slice(start, last + 1) : bytes;
  headers.set('content-length', String(body.byteLength));
  return new Response(request.method === 'HEAD' ? null : body, { status: valid ? 206 : 416, headers });
}

async function serve(request, env, ctx, url) {
  const path = url.pathname === '/index' ? '/' : url.pathname;
  const page = pages.has(path);
  const stem = path === '/' ? '/index' : path;
  const flight = page && request.headers.get('rsc') === '1';
  const segment = flight && request.headers.get('next-router-segment-prefetch');
  const file = page ? stem + (flight ? '.rsc' : '.html') : path;
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  const asset = (name) => {
    const target = new URL(url.origin);
    // Workers Assets canonicalizes literal dollar signs with a 307; Next
    // uses them in the on-disk segment names for dynamic parameters.
    target.pathname = name.replaceAll('$', '%24');
    const req = new Request(target, request);
    if (range) {
      req.headers.delete('range');
      req.headers.set('accept-encoding', 'identity');
      return env.ASSETS.fetch(new Request(req, { method: 'GET' }));
    }
    return env.ASSETS.fetch(req);
  };
  let result;
  let matched = flight ? file : path;
  if (segment && /^\/[\w$/-]+$/.test(segment)) {
    matched = `${stem}.segments${segment}.segment.rsc`;
    result = await asset(matched);
    if (result.status === 404) matched = file;
  }
  if (!result || result.status === 404) {
    // Do not expose the internal .html names as duplicate pages.
    result = /\.html$/i.test(path) ? null : await asset(file);
  }
  const missing = !result || result.status === 404;
  // A document cached across the cutover may still need an old JS chunk.
  if (missing && /^\/_next\/static\/chunks\/[\w.~_-]+\.js$/.test(path)) return upstream(request, url);
  if (missing) {
    matched = '/404';
    result = await asset('/404.html');
  }
  const status = missing ? 404 : path === '/_global-error' ? 500 : result.status;
  const headers = new Headers(result.headers);
  headers.set('cache-control', matched.startsWith('/_next/static/') ? 'public,max-age=31536000,immutable' : revalidate);
  headers.set('strict-transport-security', hsts);
  headers.set('access-control-allow-origin', '*');
  if (missing || matched.startsWith('/_not-found')) headers.delete('accept-ranges');
  else headers.set('accept-ranges', 'bytes');
  headers.set('x-matched-path', matched.startsWith('/_not-found.segments/') ? '/_not-found.rsc' : matched);
  const rsc = matched.endsWith('.rsc');
  if (!missing && (page || rsc)) {
    headers.set('content-disposition', 'inline');
    headers.set('vary', vary);
    headers.set('x-nextjs-prerender', '1');
    headers.set('x-nextjs-stale-time', '300');
    if (matched.endsWith('.segment.rsc')) headers.set('x-nextjs-postponed', '2');
    if (matched.startsWith('/_not-found')) {
      headers.delete('content-disposition');
      headers.delete('access-control-allow-origin');
      if (matched.endsWith('.segment.rsc')) headers.delete('x-nextjs-stale-time');
    }
  } else {
    headers.set('content-disposition', `inline; filename="${matched.split('/').pop()}"`);
  }
  if (rsc) headers.set('content-type', 'text/x-component');
  else if (page || missing) headers.set('content-type', 'text/html; charset=utf-8');
  else if (path.endsWith('.js')) headers.set('content-type', 'application/javascript; charset=utf-8');
  else if (path.endsWith('.css')) headers.set('content-type', 'text/css; charset=utf-8');
  else if (path === '/sitemap.xml') headers.set('content-type', 'application/xml');
  else if (path === '/robots.txt') headers.set('content-type', 'text/plain; charset=utf-8');
  if (range && status === 200 && (range[1] || range[2]) && headers.has('accept-ranges')) {
    return partial(request, result, headers, range);
  }
  if (page && !rsc && !path.startsWith('/_') && [200, 304].includes(status)) count(request, env, ctx, path);
  return new Response(result.body, { status, headers });
}

async function route(request, env, ctx) {
  const url = new URL(request.url);
  const { hostname, pathname, search } = url;
  const www = hostname === 'www.heywrist.com' ||
    (hostname.endsWith('.workers.dev') && request.headers.get('x-heywrist-preview-www') === '1');
  if (url.protocol === 'http:') return redirect(request, `https://${hostname}${pathname}${search}`, 308, false);
  if (www) return redirect(request, `https://heywrist.com${pathname}${search}`);

  // Match next.config.ts ordering: normalize, redirect, then rewrite before files.
  const query = search.replaceAll('+', '%20');
  if (pathname.includes('//')) return redirect(request, pathname.replace(/\/{2,}/g, '/') + query);
  if (pathname.length > 1 && pathname.endsWith('/')) return redirect(request, pathname.slice(0, -1) + query);
  if (/^\/quench(?:\/|$)/i.test(pathname)) return redirect(request, '/watery/' + pathname.slice(8) + query, 307);
  const app = /^([a-z0-9]+)\.heywrist\.com$/.exec(hostname)?.[1];
  if (app && pages.has('/' + app)) {
    const prefix = '/' + app;
    const lower = pathname.toLowerCase();
    if (lower === prefix || lower.startsWith(prefix + '/')) {
      return redirect(request, (pathname.slice(prefix.length) || '/') + query);
    }
    if (!/^\/(?:api(?:\/|$)|_next|_vercel|icons\/|favicon\.ico$)/i.test(pathname)) {
      url.pathname = prefix + (pathname === '/' ? '' : pathname);
    }
  }
  if (!['GET', 'HEAD'].includes(request.method)) return upstream(request, url);
  if (pathname === '/api/waitlist') {
    return new Response(null, { status: 405, headers: {
      'cache-control': revalidate, 'strict-transport-security': hsts, 'x-matched-path': pathname,
    } });
  }
  return serve(request, env, ctx, url);
}

export default {
  async fetch(request, env, ctx) {
    const response = await route(request, env, ctx);
    response.headers.set('x-heywrist-site', 'static');
    return response;
  },
};
