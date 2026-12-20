# MORVEX Engineering — official website

**MORVEX — Engineering the Future.** Live: https://morvex.morvexengineering.workers.dev

The official bilingual (English / Arabic, RTL) website of MORVEX Engineering. Every page is
prerendered to static HTML for SEO and fast loading, then hydrated by React.

Stack: React 19, TypeScript, Vite 7, React Router 7, lucide-react. Hosted on Cloudflare
Workers (static assets), worker `morvex`.

## Pages

Each page exists in English (`/en/...`) and Arabic (`/ar/...`):

| Page | Path |
|---|---|
| Home | `/en` |
| About MORVEX | `/en/about` |
| Services overview | `/en/services` |
| Robotics & Automation | `/en/services/robotics-automation` |
| Embedded Systems | `/en/services/embedded-systems` |
| AI & Computer Vision | `/en/services/ai-computer-vision` |
| Software Development | `/en/services/software-development` |
| Electronics & Engineering Solutions | `/en/services/electronics-engineering` |
| Projects & Portfolio | `/en/projects` and `/en/projects/<id>` |
| Team | `/en/team` |
| Contact | `/en/contact` |

## Commands

```bash
npm install
npm run dev        # local dev server, http://localhost:5173/en
npm run build      # type-check, build, prerender 38 pages + 404, then write sitemap.xml and robots.txt into dist/
node scripts/serve.mjs   # preview dist/ on http://localhost:4173, the way Cloudflare serves it
npm run deploy     # build + npx wrangler deploy (run `npx wrangler login` once first)
```

## Where to edit things

| What | File |
|---|---|
| Email, **WhatsApp number**, phone, social links, form endpoint, site URL | `src/config/site.ts` |
| Case studies (published projects) | `src/data/projects.json` |
| Team members | `src/data/team.json` |
| Services (the five service lines, their pages and related projects) | `src/data/services.ts` |
| Process, industries, FAQ, values, tech marquee | `src/data/content.ts` |
| All interface text (EN + AR) | `src/i18n/ui.ts` |
| Page titles and descriptions for Google | `src/seo.ts` |
| Colours and styles | `src/styles/global.css` |
| Team portfolio archive (172 projects from earlier roles) | `public/data/team-portfolio.json` |
| Images | `public/images/…` (WebP, made from the private project renders) |

### Images in projects.json

Image paths have no extension, for example `/images/projects/pager-1`. The site expects two
files for each one: `pager-1.webp` (1600 px) and `pager-1-sm.webp` (800 px). Both are made from the
private project renders by a local script that is kept out of git.

### Contact form

When `formEndpoint` in `src/config/site.ts` is empty, the form opens the visitor's email app
with the brief already filled in. It also has a WhatsApp button once a number is set. To
receive submissions directly, create a free form endpoint (Formspree, Web3Forms, or similar)
that accepts a JSON POST, paste its URL into `formEndpoint`, and rebuild.

## Deploying to Cloudflare

`wrangler.jsonc` deploys `dist/` to the worker `morvex` on the morvexengineering
Cloudflare account, which serves https://morvex.morvexengineering.workers.dev.
The old site (https://morvix.dev-morvix.workers.dev) is on a different account and
is not touched by this deploy. Clean URLs (`/en/projects`) and the `404.html`
page are handled by the static-assets settings. `public/_redirects` sends the old
`/en/feedback` page to `/en/contact`.

If you use a custom domain, change `url` in `src/config/site.ts` so canonical links,
the sitemap and social previews point to it.
