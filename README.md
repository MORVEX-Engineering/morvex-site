# MORVEX Engineering — official website

**MORVEX — Engineering the Future.** Live: https://morvex-engineering.pages.dev

The official bilingual (English / Arabic, RTL) website of MORVEX Engineering. Every page is
prerendered to static HTML for SEO and fast loading, then hydrated by React.

Stack: React 19, TypeScript, Vite 7, React Router 7, lucide-react. Hosted on Cloudflare
Pages, project `morvex-engineering`.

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
npm run preview    # preview dist/ on http://localhost:4173, the way Cloudflare serves it
npm run deploy     # build + deploy dist/ to Cloudflare Pages (run `npx wrangler login` once first)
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

`npm run deploy` builds the site and uploads `dist/` to the Cloudflare Pages project
`morvex-engineering` on the morvexengineering account, which serves
https://morvex-engineering.pages.dev (HTTPS is automatic). `wrangler.jsonc` holds the Pages
settings. Clean URLs (`/en/projects`), the `404.html` page, `public/_headers` and
`public/_redirects` (old `/en/feedback` → `/en/contact`) are handled by Pages.

The site's earlier addresses, https://morvex.morvexengineering.workers.dev and
https://morvex-engineering.morvexengineering.workers.dev, now run the small worker in
`legacy-redirect/`, which sends every request to the same path on pages.dev with a 301.
Redeploy it with `npm run deploy:redirect` only if the target address changes.

If you move to a custom domain later, change `url` in `src/config/site.ts` (canonical links,
sitemap and social previews use it), add the domain to the Pages project, and update
`TARGET` in `legacy-redirect/index.js`.
