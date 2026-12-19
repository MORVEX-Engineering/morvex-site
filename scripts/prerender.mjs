// Renders every route to static HTML (SEO + instant first paint), then writes sitemap, robots and the root redirect.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href;
const { render, buildMeta, allRoutes, site } = await import(ssrEntry);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headFor(meta, { noindex = false } = {}) {
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${meta.canonical}" />`,
    `<link rel="alternate" hreflang="en" href="${meta.alternates.en}" />`,
    `<link rel="alternate" hreflang="ar" href="${meta.alternates.ar}" />`,
    `<link rel="alternate" hreflang="x-default" href="${meta.alternates.en}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="MORVEX" />',
    `<meta property="og:locale" content="${meta.lang === 'ar' ? 'ar_EG' : 'en_US'}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:image" content="${meta.image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${meta.image}" />`,
    ...meta.jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.join('\n    ');
}

function page(url, opts) {
  const meta = buildMeta(url);
  const html = render(url);
  return template
    .replace('<html lang="en" dir="ltr">', `<html lang="${meta.lang}" dir="${meta.lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace('<!--app-head-->', headFor(meta, opts))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

const routes = allRoutes();
for (const url of routes) {
  // /en -> dist/en.html, /en/projects -> dist/en/projects.html (served without a trailing slash)
  const file = path.join(dist, `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
}
fs.writeFileSync(path.join(dist, '404.html'), page('/en/404', { noindex: true }));

// root: language redirect
fs.writeFileSync(
  path.join(dist, 'index.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>MORVEX — Engineering the Future</title>
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="canonical" href="${site.url}/en" />
<link rel="alternate" hreflang="en" href="${site.url}/en" /><link rel="alternate" hreflang="ar" href="${site.url}/ar" />
<meta property="og:title" content="MORVEX — Engineering the Future" />
<meta property="og:description" content="Electronics, embedded systems, robotics, software and AI — from idea to working product." />
<meta property="og:image" content="${site.url}/og-image.jpg" /><meta name="twitter:card" content="summary_large_image" />
<meta http-equiv="refresh" content="1; url=/en" />
<script>location.replace((navigator.language || '').toLowerCase().indexOf('ar') === 0 ? '/ar' : '/en');</script>
<style>body{background:#03060c;color:#e9f0fa;font-family:system-ui;display:grid;place-items:center;height:100vh;margin:0}</style>
</head><body><a href="/en" style="color:#38d4ff">MORVEX</a></body></html>`,
);

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((u) => {
    const m = buildMeta(u);
    return `  <url>\n    <loc>${m.canonical}</loc>\n    <lastmod>${today}</lastmod>\n    <xhtml:link rel="alternate" hreflang="en" href="${m.alternates.en}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${m.alternates.ar}"/>\n  </url>`;
  })
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404, sitemap and robots`);
