# Emmanuel K. Davidson — Portfolio Site

This repo is the personal portfolio of Emmanuel K. Davidson, deployed at https://faenx.github.io. It is built with Astro (no client-side JavaScript), generates AI-agent-friendly markdown copies of every page, and deploys to GitHub Pages via CI.

## Working on this repo

### Commands

```bash
npm run dev      # local dev server
npm run build    # builds static site to build/
npm run check    # astro check (TypeScript + Astro type checking)
npm run test     # vitest unit tests
npm run preview  # preview the built site
npm run diagrams:arch # render architecture figures (projects and articles) to SVG and run their gate
npm run social    # render link-preview cards (1200x630 PNG) for articles and the default card; run after adding or retitling an article
npm run check:build # after a build: rendered-HTML rules (image dimensions and alt text, unique titles, meta descriptions)
npm run lhci      # after a build: Lighthouse CI against three pages with the budgets in lighthouserc.json (needs Chrome)
```

### Diagram pipeline

The site has two diagram kinds, with the full contract in
`docs/portfolio_contract.md` § Diagrams:

- **Project pages: architecture figures.** Static SVGs that show a system
  as it is built: a context figure (who uses it and what it talks to), a
  container figure (its parts and how they interact), a deployment figure
  (what runs where and what guards it), or a numbered sequence figure.
  A project has one to three figures. A figure is written as a spec in
  `diagrams/arch/<project>.mts` with the builder in `diagrams/arch/svg.mts`,
  rendered by `npm run diagrams:arch` to `public/blog/diagrams/<id>.svg`,
  and gated by `diagrams/check_arch.py` (contrast, text containment,
  overlaps, arrow routing, legend). `node diagrams/arch/screenshot.mjs <id>`
  renders one on the page colors for a visual check. Every box, arrow and
  label rests on a line of `data.ts`, the evidence map, or a public
  repository; figures use role names, not tool names.
- **Articles: one architecture figure, two at most for a guide.** A static figure of the
  mechanism the article describes, with the real parts named as the article
  names them. The spec is `diagrams/arch/articles.mts`, rendered and gated by
  `npm run diagrams:arch` (`diagrams/check_arch.py`), wired as a markdown
  image link in `src/content/blog/*.md`. The article is the figure's record. Article frontmatter also carries `featured` (exactly one published article, the index's "Start here"), `tags` (skill names shown as topic links), and an optional `series` (name and order). A print stylesheet keeps the article and its figures and hides the page around them.

Every figure gets a diagram-reviewer agent pass (`.agents/agents/`) before
shipping. Project figures are listed in a project's `diagrams` array in `data.ts`
(url, heading, caption); article figures are markdown image links in
`src/content/blog/*.md`. Tests in `src/data/data.test.ts` guard that the
files exist, carry a title and description, load nothing external, and
name no tool or banned metric. `diagrams/` is excluded from the site
tsconfig; it has its own toolchain.

### Agent setup (goose and compatible tools)

goose loads this file and `.goosehints` at session start, then the nested
`.goosehints` files in `cv/`, `diagrams/`, `src/data/`, and `docs/blog/` as
it works in those directories. Project agents and skills live in `.agents/`
(tracked):

- `.agents/agents/diagram-reviewer.md`, `profile-factuality-checker.md`,
  `profile-recruiter-reviewer.md` — reviewer roles. Delegate to one for an
  independent pass, or load one to adopt the role in the current session.
- `.agents/skills/diagram-pipeline/` — create or change a diagram end to
  end, from composition to the reviewer pass and the tests.
- `.agents/skills/article-revision/` — the editorial pass on a draft in
  `docs/blog/drafts/` before it moves to `src/content/blog/`.

The Factory copies of the reviewer roles in `.factory/droids/` are
gitignored. Keep a rubric in step across both locations, or drop the
Factory copy.


### Project layout

```
src/
  lib/
    diagram-images.mjs  # Markdown build plugin: dimensions and lazy loading on diagram images
  data/
    data.ts          # content source of truth: identity, experience, projects, domains, publications, certifications
    searchPages.ts   # person page content, expertise pages, static route list
    markdownGen.ts   # generates .md copies, llms.txt, llms-full.txt from the same data
    data.test.ts     # vitest guards for the rules below; a new rule goes here, not in a reminder
  content/
    blog/*.md      # published articles; the canonical version of each
  layouts/
    Base.astro       # HTML head, SEO meta, JSON-LD, inline theme and consent scripts, GA, markdown alternate links
  components/
    ArticleCard.astro  # one article as a card (title link, kind and domain chips, reading time, optional tags); shared by every article list
    ArticleComments.astro  # the article's comments and like count as read from GitHub at build time, with the link to comment on GitHub
    SiteNav.astro    # sticky nav with inline script for theme toggle, mobile menu, scroll-spy, scroll-to-top
    CookieConsent.astro  # consent banner with an inline script; sets the GA consent state
    HomeSections.astro  # homepage sections (hero, projects, about, domains, proof points, publications, contact); publications opens with the three newest articles as cards
    SiteFooter.astro  # footer on every page: RSS, JSON Feed, topics, LinkedIn, privacy
  pages/
    index.astro              # home page
    emmanuel-davidson/index.astro  # about / person page
    projects/[id].astro      # project detail pages
    blog/index.astro, blog/[slug].astro   # article index (domain sections, kind and topic links) and article pages (contents, tags, share and copy, author box, previous/next, related)
    blog/[kind].astro, blog/tags/index.astro, blog/tags/[tag].astro   # /blog/guides/ and /blog/lessons/, the topic index and one page per tag
    blog/rss.xml.ts, blog/feed.json.ts   # RSS 2.0 and JSON Feed 1.1, one entry per published article
    lib/blog.ts          # shared article helpers: labels, reading time, tag slugs, related and adjacent articles, the featured article, series parts, articles that link to a project
    lib/articles-files.ts # the articles read from their files (frontmatter), for the markdown copies and tests that run without the content collection
    lib/code-copy.mjs   # markdown plugin: a Copy button beside each code block (handled by the inline script on the article page)
    lib/comments.ts   # article comments and likes, read at build time from the article's public GitHub issue (matched by the article URL in the issue body) and rendered to HTML under the safety rules in `renderComment`; no browser-side code or requests
    expertise/[slug].astro  # one landing page per domain (slugs from searchPages.ts)
    privacy.astro            # privacy and cookie policy
    404.astro                # not found
    index.md.ts, emmanuel-davidson.md.ts, projects/[id].md.ts, blog.md.ts, blog/[slug].md.ts  # markdown copy endpoints
    llms.txt.ts              # llms.txt (llmstxt.org format)
    llms-full.txt.ts         # all pages in one file
    ai.txt.ts                # AI crawler policy
  styles/
    variables.css   # design tokens (earth/ochre palette, light/dark themes)
    reset.css       # CSS reset
    fonts.css       # font-face declarations
public/
  robots.txt, manifest.json, resume.pdf, logo.svg, logo.png, favicon.ico, BingSiteAuth.xml
  blog/diagrams/*.svg  # architecture figures (project pages and articles)
docs/
  portfolio_contract.md            # portfolio content contract (proof points, first screen, diagrams standard)
  article_contract.md              # article contract for a lesson (kernel, structure, revision pass)
  guide_contract.md                # article contract for a guide: a mechanism the owner built, explained (who vouches for what, integration steps, authorization)
  blog/README.md                   # article backlog and process index; blog/drafts/ and blog/published/
  writing.md                      # writing guide: how to write without the AI sound
  anti_ai_website_design_directive.md # design directive for the site
  web_standards_research.md        # UI maintenance and SEO standards, with sources and a site audit
scripts/
  check-build.mjs   # post-build guard on the rendered HTML (npm run check:build)
build/                               # build output (gitignored)
```

### Content source of truth

All content lives in `src/data/data.ts`. The page components, the markdown copies, and the llms.txt files all import from this file, so they cannot drift from each other. To change any text on the site, edit `data.ts` or `searchPages.ts`.

### Guides to follow

- `docs/writing.md` — the writing guide for all copy. Specifics over filler. No contrast framing. No inflated significance. No em-dash domain descriptions. Vary sentence length. Name things directly.
- `docs/portfolio_contract.md` — the portfolio content contract. Proof points are generalizations grounded in real work, case-study shaped. Numbers only where honest and confirmed; no raw evidence rows, no skill bars, CV consistency is absolute.
- `docs/article_contract.md` — the article contract. Kernel of a story from real work, specifics stay in the narrative, rejected alternative mandatory, second-order failure mandatory, 1500–2500 words, revision pass, one information-carrying diagram.
- `docs/guide_contract.md` — the article contract for a guide (`kind: "guide"`). A mechanism the owner built, explained so a reader can design it: who vouches for what, the likely wrong turn, integration steps, authorization, what we built, limits, a readiness checklist. 1500–3000 words. Statements about the standard cite its specification; statements about our system trace to the same evidence.
- `docs/anti_ai_website_design_directive.md` — the design directive. Earth/ochre palette. Dark bg #0f1412, accent #d9a441. Light bg #f6f4ef, accent #8a5a12. Single main and h1 per page. Dense, scannable layout.

### Rules

- Never invent claims, metrics, or experiences that are not in `data.ts` or confirmed by the owner.
- The following metrics were removed because they are unconfirmed: "78% self-service adoption within 6 months", "25+ services", "3 environments in 6 months", "P95 latency target". Do not add them back without explicit confirmation.
- The following metrics were also removed on 2026-12-13 after the owner could not confirm them: "60–80% networking cost reduction", "deployment frequency 2/week → 8/day", "lead time 2 days → 25 minutes". They were AI-fabricated quantifications of real scale-to-zero work. Proof points (`proofPoints` in `data.ts`) are generalizations grounded in real work per `docs/portfolio_contract.md`; numbers appear only where honest and confirmed, and a unit test guards against these strings returning.
- Never read, print, or expose `cv/job_site_credentials.md`. It contains sensitive data.
- The site ships no JavaScript application code. Interactivity (theme toggle, mobile menu, scroll-spy, scroll-to-top) is handled by an inline script in SiteNav.astro; the consent banner has its own inline script in CookieConsent.astro; the article page has one inline script for the copy buttons (link and code blocks) and the "Was this useful?" buttons, which send one analytics event under the visitor's consent. The only external script is Google Analytics (gtag.js in Base.astro), which loads under the consent state. Do not add client-side frameworks, script bundles, or further external scripts.
- CSS Modules are used for component styles. The existing `.module.css` files are reused unchanged by the Astro components. Do not rewrite them unless a style is actually broken.
- Describe skills, not tools. Tool names appear only in the CV Technologies line and the LinkedIn skills list. Kubernetes and AWS may appear as platform context. Publication titles and certification names are proper names, not tool claims.

## Evidence sources

Every claim on this site and in the CV is traceable to one of these sources:

| Source | What it backs |
|---|---|
| [FAenX](https://github.com/FAenX) — personal GitHub account, [profile README](https://github.com/FAenX/FAenX), [faenx.github.io](https://github.com/FAenX/faenx.github.io), [rusha-ui](https://github.com/FAenX/rusha-ui), early `rusha_*` repos | Personal work and Rusha's early history |
| [Rusha-Corp](https://github.com/Rusha-Corp) — [starters](https://github.com/Rusha-Corp/starters) (monorepo: react-fastapi-postgres, airbyte-dbt-iceberg-trino templates), [base-image-react](https://github.com/Rusha-Corp/base-image-react), [base-image-python](https://github.com/Rusha-Corp/base-image-python), [dremio-oss](https://github.com/Rusha-Corp/dremio-oss) (fork, 49 commits ahead), [dremio-keda-exporter](https://github.com/Rusha-Corp/dremio-keda-exporter) (archived, superseded by direct metrics in dremio-oss), [rusha_spark](https://github.com/Rusha-Corp/rusha_spark), [rusha_airflow](https://github.com/Rusha-Corp/rusha_airflow), [rusha_hive_metastore](https://github.com/Rusha-Corp/rusha_hive_metastore), [contract-engineering-skills](https://github.com/Rusha-Corp/contract-engineering-skills) | Rusha platform: golden-path templates, base images, data query engine fork with elastic scaling, data stack infrastructure, contract-driven engineering protocol |
| [tierravivaai](https://github.com/tierravivaai) — [cali-fund-allocation-model](https://github.com/tierravivaai/cali-fund-allocation-model), [inverted-un-scale](https://github.com/tierravivaai/inverted-un-scale), [gbif_occurrence_source](https://github.com/tierravivaai/gbif_occurrence_source), [linguistic_diversity](https://github.com/tierravivaai/linguistic_diversity) | TierraViva / One World Analytics: biodiversity data, Cali Fund allocation model, GBIF integration, linguistic diversity mapping. These repos are colleague-authored analyses (Paul Oldham / poldham, j-kind) running on the platform FAenX architected — org-level outputs, not FAenX commits |
| [Rusha-CLients](https://github.com/Rusha-CLients) — [llm-gateway](https://github.com/Rusha-CLients/llm-gateway) | Rusha adoption test tenant (LLM gateway Go service) |
| [Medium](https://medium.com/@emmanueldavidson) — 8+ technical articles | Publications |
| [Credly KCNA badge](https://www.credly.com/badges/8c88fa2d-8bb9-4a6b-861e-0851f62cf0d7) (cert ID LF-urra1y7iek, expires May 2028) | KCNA certification |
| [LinkedIn](https://linkedin.com/in/emmanuel-davidson) | Professional profile |

## Project to evidence map

| Project | Owner | Evidence |
|---|---|---|
| [Rusha](https://github.com/Rusha-Corp) | Rusha-Corp (founder) | Rusha-Corp org (starters, base images, dremio-oss, dremio-keda-exporter, rusha_spark, rusha_airflow, rusha_hive_metastore, contract-engineering-skills), FAenX/rusha-ui (early history) |
| [TierraViva AI](https://github.com/tierravivaai) | One World Analytics | tierravivaai org (allocation models, gbif_occurrence_source, linguistic_diversity, inverted-un-scale) — colleague-authored analyses on the FAenX platform |
| Task Master | Rusha-Corp (folded into Rusha) | Deployed as a Rusha platform tenant. Work-packet tracker for the contract-engineering protocol (Rusha-Corp/contract-engineering-skills). Not publicly verifiable as a standalone repo. |
| [faenx.github.io](https://github.com/FAenX/faenx.github.io) | Personal | This repo |
| Dremio OSS Fork | Rusha-Corp | [Rusha-Corp/dremio-oss](https://github.com/Rusha-Corp/dremio-oss) — fork with 49 commits ahead of upstream: two-tier elastic executor scaling, direct Prometheus gauge publishing, QueueType single source of truth, cold-start guard, idle reset. Superseded the archived dremio-keda-exporter. |
| Dremio KEDA Exporter | Rusha-Corp | [Rusha-Corp/dremio-keda-exporter](https://github.com/Rusha-Corp/dremio-keda-exporter) (archived) — superseded by direct metrics publishing in the dremio-oss fork. The exporter had a circular dependency: it counted running jobs to decide scaling, but with zero executors all jobs were pending, so it never scaled up. |

## Decision trail

Content and design decisions are recorded in the contract-engineering store at `~/.contract-engineering` using the phased-engineering-execution protocol (Rusha-Corp/contract-engineering-skills). Main is at 3.1.0-dev as of Nov 2026 (CENG-T036-P001 merged via PR #49); CE 3.2.0 is in flight (CENG-T037-P001 packet-grooming design awaiting owner review, CENG-T038-P001 runtime blast-radius and 3.2.0 release content). Recorded skill versions in the lock: phased-engineering-execution 2.8.0, cleanup-protocol 2.6.0, skill-evolution 1.3.0, security-assurance 1.2.0. Each decision has a `DEC` ID, a spec filename, and a commit SHA.

### Key decisions

| Decision | Spec | Commit | Why |
|---|---|---|---|
| Comments stay on GitHub for now: the "Comment on GitHub" link opens in a new tab so the article stays open. Signing in with GitHub on the blog itself, with a comment form on the page, is deferred to a later iteration (it needs a GitHub OAuth app and a hosted endpoint) | `2027-01-01-comments-stay-on-github-sign-in-on-the-blog-deferred.md` (not yet written to the CE store; store absent on the authoring machine) | (this commit) | Owner chose on 2027-01-01 to keep the no-endpoint setup and to architect sign-in in a later iteration |
| Comments and likes are public GitHub issues in this repository, one per article, read at build time and shown with a link to comment on GitHub; a nightly run of the deploy workflow republishes new comments. No comment service, script, cookie or browser request; the privacy page states where comments live | `2027-01-01-blog-comments-as-github-issues-read-at-build-time.md` (not yet written to the CE store; store absent on the authoring machine) | (this commit) | Owner chose to proceed with the build-time GitHub option over a live comment widget on 2027-01-01, keeping the no-script, no-cookie rule and the Lighthouse budgets. Commenters sign in to GitHub; avatars are not shown |
| Blog phase 1: RSS and JSON feeds, domain, kind and topic pages, table of contents, reading time, share and copy buttons, author box, previous, next and related articles. Tags are a new `tags` frontmatter field with skill names only; comments and likes are a later decision | `2027-01-01-blog-feeds-topics-contents-sharing-no-third-party-scripts.md` (not yet written to the CE store; store absent on the authoring machine) | (this commit) | Owner accepted the implemented change on 2027-01-01. No new packages, external scripts, cookies or requests were added; the only new script is inline, for the copy buttons, so the privacy page and the Lighthouse budgets are unchanged |
| Guides are the default article kind; topics centre on architecture, infrastructure and enterprise systems | `2026-12-31-guide-is-the-default-article-kind-architecture-infrastructure-enterprise-topics.md` | `eb16fbe` | Owner approved the first guide's style ("Architecting Enterprise Sign-In and Authorization") and asked that future articles follow it |
| Evidence-only proof points: unconfirmed metrics (60–80% networking cost, DORA 2/week → 8/day, lead time 2 days → 25 minutes) removed from site, CV, and LinkedIn; section 03 now links every claim to a public source | `2026-12-13-evidence-only-proof-points-remove-unconfirmed-metrics-link-every-claim.md` | `2278d19` | Owner could not confirm the metrics; they were AI-fabricated quantifications of real scale-to-zero work. Only checkable claims remain. |
| Proof points reworked to generalized capability statements (case-study shape per professional portfolio patterns); portfolio and article contracts added | `2026-12-13-blog-article-domain-level-lessons-from-the-contract-engineering-record-work.md` | `f6e42d1` | Owner direction: generalizations based on specifics, not raw evidence rows. Contracts codify researched professional patterns so future sessions follow them. |
| Consent Mode v2 re-scoped: analytics granted globally, denied by region (EEA+UK) until banner Accept; stored consent restored in head before gtag.js | `2026-12-13-fix-cookie-consent-killing-ga4-analytics.md` | (this commit) | The timezone-gated banner (88edcbf) left analytics_storage denied for all non-EU/UK visitors, which stopped GA4 data collection. Region-scoped defaults are Google's recommended pattern. |
| Rusha is a personal project, not attributed to One World Analytics | `2026-11-29-restructure-about-fix-project-ownership-across-all-profiles.md` | `c728b4b` | Corrected project ownership confusion across profiles |
| Title is "Platform Engineer & Architect" | `2026-12-05-apply-anti-generic-design-directive-to-faenx-github.md` | `ab9a5eb` | User chose this title during the anti-generic design directive phase |
| Unconfirmed metrics removed (78% adoption, 25+ services, 3 environments, P95 target) | `2026-11-28-faenx-portfolio-factuality-fixes-dead-weight-trimming-analytics-and-abilities-re.md` | `ab9a5eb` | Metrics could not be verified against evidence; removed until confirmed |
| Route-based SSG for SEO and AI search | `2026-07-21-migrate-portfolio-to-route-based-ssg-for-seo-and-ai-search.md` | (2026-07-21) | Prerendered HTML for all routes so crawlers and AI agents get real content |
| Anti-generic design directive applied (earth/ochre palette, dense layout) | `2026-12-05-apply-anti-generic-design-directive-to-faenx-github.md` | `ab9a5eb` | Make the site look like a person made it, not a template |
| Migrate from React/Vite SPA to Astro | `2026-12-05-astro-migration-ai-markdown-surfaces-cv-linkedin-rewrite-agents-md-provenance.md` | (this commit) | Less JavaScript, better for search engines and SEO, AI-agent-friendly markdown |
| Expand TierraViva (6 capability areas), Rusha → Rusha-Corp, fold Task Master, generalize Jitu | `2026-12-05-expand-tierraviva-and-rusha-fold-task-master-generalize-jitu-surface-diagrams.md` | (this commit) | TierraViva and Rusha are the two flagship projects; Task Master is a Rusha tenant; Jitu work is private client AWS data-quality |
| Skills over tools: remove tool names from site, CV prose, and LinkedIn | `2026-12-05-skills-over-tools-remove-tool-names-from-site-cv-and-linkedin.md` | (this commit) | Describe capabilities, not product names; tool keywords live only in the CV Technologies line and LinkedIn skills list |

### Engineering evidence (Rusha packet families)

The Rusha platform engineering work is documented in work packets under the contract-engineering protocol. These are referenced by ID only; the full packets live in the private CE store.

| Packet family | What it covers |
|---|---|
| RUSHA-PLATFORM-023 | Platform-wide production readiness: build/deploy separation, DAG engine, per-service lanes |
| RUSHA-IDP-014 | Identity platform: Keycloak user storage SPI, enterprise SSO, domain routing |
| RUSHA-PIPELINE-002 | CI/build pipeline: GitHub Actions, per-service streaming, quality gates |
| LLMGW-003 | LLM gateway: model routing, pricing, deployment |
| CENG-T0xx | Contract engineering protocol tasks: tooling, validation, release management |
| CENG-T036 | User-request intake, dependency triage, fast-track, and onboarding design (complete, PR #49, Nov 2026) |
| CENG-T037 | Packet grooming workflow design — where broken YAML, unresolved refs, and unlinked records fit in the CE lifecycle (awaiting owner review) |
| CENG-T038 | Runtime blast radius and CE 3.2.0 release content (in flight, Nov 2026) |

## Deployment

The site deploys to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`, and once a night (`schedule` in the same workflow) so comments added on GitHub since the last push appear on the articles; `src/lib/comments.ts` reads them at build time, with the workflow's `GITHUB_TOKEN` for the API limit. The build output is `build/`. The workflow runs `npm run test`, `npm run check`, `npm run build`, `npm run check:build`, and Lighthouse CI (`lighthouserc.json`); a failure in any of them stops the deploy. Deploys happen only through the GitHub Actions workflow; there is no manual deploy script.
