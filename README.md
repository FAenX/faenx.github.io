# faenx.github.io

Portfolio website for **Emmanuel K. Davidson** — Platform Engineering Leader and Cloud & Data Architect.

Live at [https://faenx.github.io](https://faenx.github.io).

## Tech stack

- **React 19** + **TypeScript** (strict mode)
- **Vite 8** for dev server and bundling
- **React Router 8** for routing
- **react-helmet-async** for SEO meta management
- **CSS Modules** + token-based design system (`src/styles/variables.css`)
- **Vitest** + **Testing Library** for tests

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Production build + SSG prerendering (`vite build && node scripts/ssg.mjs`) |
| `npm run preview` | Preview the production build on port 4173 |
| `npm test` | Run the test suite |
| `npm run deploy` | Build and deploy to GitHub Pages (`gh-pages` branch) |

## Build pipeline

The build has two stages:

1. **Vite build** — bundles the React app into `build/` with hashed asset names and sourcemaps.
2. **SSG prerendering** (`scripts/ssg.mjs`) — uses Vite's SSR module loading to prerender every route into static HTML via `react-dom/server` and `StaticRouter`. Also generates:
   - `sitemap.xml` — all routes with lastmod dates
   - `llms.txt` — AI-SEO surface for LLM crawlers
   - `ai.txt` — AI crawler policy (explicit allow for GPTBot, ClaudeBot, PerplexityBot, etc.)

## SEO and AI-SEO

- Every page sets `<title>`, `<meta description>`, canonical URL, Open Graph, and Twitter Card tags via `react-helmet-async`.
- JSON-LD structured data on every page (WebSite, ProfilePage, WebPage, CollectionPage, ContactPage, SoftwareApplication).
- A visually-hidden `SeoShell` component on the home page mirrors all portfolio content as semantic HTML for crawlers and screen readers.
- `robots.txt` and `ai.txt` explicitly allow AI search crawlers.
- All prerendered HTML contains the full meta and JSON-LD in the `<head>`.

## Content model

All portfolio content (identity, experience, projects, domains, certifications, education) lives in `src/data/data.ts` as a single source of truth. Page-specific content for expertise and person pages lives in `src/data/searchPages.ts`. Both are consumed by page components and the SEO layer, so content never drifts between visible pages and crawler-facing surfaces.

## Deployment

CI runs via `.github/workflows/deploy.yml` — on every push to `main`, it builds the site and deploys to GitHub Pages. Manual deployment is also possible via `npm run deploy`.

## Project structure

```
src/
  components/     Shared components (SiteNav, SeoShell, icons, BigNumberSections)
  data/           Content source of truth (data.ts, searchPages.ts)
  pages/          Route page components
  seo/            PageMeta and JsonLd helpers
  styles/         Design tokens (variables.css), reset, fonts
  assets/         Self-hosted fonts
  App.tsx         Home page
  routes.tsx      Route definitions
  index.tsx       App entry point
scripts/
  ssg.mjs         SSG prerendering + sitemap/llms.txt/ai.txt generation
```
