// Tiny static server that mimics Cloudflare Workers assets (html_handling: auto-trailing-slash, 404-page).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const redirects = fs.existsSync(path.join(dist, '_redirects'))
  ? fs.readFileSync(path.join(dist, '_redirects'), 'utf8').split('\n').map((l) => l.trim().split(/\s+/)).filter((a) => a.length >= 2)
  : [];

function file(p) {
  try { return fs.statSync(p).isFile() ? p : null; } catch { return null; }
}

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const r = redirects.find(([from]) => from === url);
  if (r) { res.writeHead(Number(r[2] || 302), { Location: r[1] }); return res.end(); }
  const clean = url.replace(/\/+$/, '') || '/';
  const candidates = clean === '/' ? [path.join(dist, 'index.html')] : [path.join(dist, clean), path.join(dist, `${clean}.html`), path.join(dist, clean, 'index.html')];
  const hit = candidates.map(file).find(Boolean);
  const target = hit || path.join(dist, '404.html');
  res.writeHead(hit ? 200 : 404, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
}).listen(port, () => console.log(`MORVEX preview on http://localhost:${port}`));
