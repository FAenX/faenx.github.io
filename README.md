# faenx.github.io

Portfolio website for **Emmanuel K. Davidson** — Platform Engineer & Architect.

Live at [https://faenx.github.io](https://faenx.github.io).

## Tech stack

- **Astro 7** — static site generator, zero client-side JavaScript
- **TypeScript** (strict mode)
- **CSS Modules** + token-based design system (`src/styles/variables.css`)
- **Vitest** for unit tests

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build to `build/` |
| `npm run preview` | Preview the production build |
| `npm run diagrams:arch` | Render the architecture figures (projects and articles) to SVG and run their gate |
| `npm run social` | Render the link-preview cards for articles and the default card |
| `npm run diagrams:arch` | Render the architecture figures (projects and articles) to SVG and run their gate |
| `npm run social` | Render the link-preview cards for articles and the default card |
| `npm test` | Run the test suite |
| `npm run check` | Astro check (TypeScript + Astro type checking) |

## Build pipeline

Astro builds static HTML for every route into `build/`. The build also generates:

- `sitemap-index.xml` — all routes
- `llms.txt` and `llms-full.txt` — AI-SEO surfaces for LLM crawlers (llmstxt.org format)
- `ai.txt` — AI crawler policy
- `.md` copies of every page for AI-agent consumption

## SEO and AI-SEO

- Every page sets `<title>`, `<meta description>`, canonical URL, Open Graph, and Twitter Card tags in the `<head>`.
- JSON-LD structured data on every page (WebSite, ProfilePage, WebPage, CollectionPage, ContactPage, SoftwareApplication).
- `robots.txt` and `ai.txt` explicitly allow AI search crawlers.
- All prerendered HTML contains the full meta and JSON-LD in the `<head>`.

## Content model

All portfolio content (identity, experience, projects, domains, certifications, education) lives in `src/data/data.ts` as a single source of truth. Page-specific content for expertise and person pages lives in `src/data/searchPages.ts`. Both are consumed by page components, the markdown generators, and the llms.txt files, so content never drifts between visible pages and crawler-facing surfaces.

## Deployment

CI runs via `.github/workflows/deploy.yml` — on every push to `main`, it builds the site and deploys to GitHub Pages. There is no manual deploy script; deploys happen only through the GitHub Actions workflow.

## Project structure

```
src/
  components/     SiteNav.astro, CookieConsent.astro (inline scripts only), HomeSections.astro
  content/        blog/*.md — published articles, the canonical version of each
  data/           Content source of truth (data.ts, searchPages.ts, markdownGen.ts) and its vitest guards (data.test.ts)
  layouts/        Base.astro — HTML head, SEO meta, JSON-LD, inline consent scripts, GA
  pages/          Route pages: index, emmanuel-davidson, projects/[id], blog/, expertise/[slug], privacy, 404; plus the markdown, llms.txt and ai.txt endpoints
  styles/         Design tokens (variables.css), reset, fonts
public/            Static assets (robots.txt, resume.pdf, manifest.json), blog/diagrams/*.svg (architecture figures, rendered by diagrams/arch), blog/social/*.png link-preview cards (rendered by `npm run social`)
diagrams/         Diagram toolchain: architecture figures as SVG (arch/, gated by check_arch.py) and link-preview cards (social.mts, a Remotion still)
docs/              Contracts (portfolio, article), writing guide, design directive, blog backlog
build/             Build output (gitignored)
```
