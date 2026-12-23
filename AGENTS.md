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
npm run diagrams # render diagram GIFs (Remotion); `npm run diagrams -- <id>` renders one
```

### Diagram pipeline

This is the standard way technical diagrams are made on this site — articles,
project pages, and any future surface. Do not add hand-coded SVG diagrams or
box-and-arrow architecture diagrams for readers; a component graph only means
something to someone who already knows the system. Every new diagram is a
metaphor-scene composition in `diagrams/` (see `docs/portfolio_contract.md`
§ Diagrams for the full contract), passes the analyze.py gate, and gets a
diagram-reviewer agent pass before shipping.

Animated diagram GIFs live in `public/blog/diagrams/*.gif` and are embedded
as plain `<img>` tags (zero client-side JavaScript is unchanged). They are
produced by the Remotion project in `diagrams/`:

- `diagrams/src/theme.tsx` — the design system: metaphor-scene genre rules,
  pastel palette, text-on-shape helpers. All rules are enforced structurally.
- `diagrams/src/*.tsx` — one composition per diagram. Genre contract
  (metaphor scenes, not box-and-arrow topology) is in
  `docs/portfolio_contract.md` § Diagrams.
- `diagrams/render.mts` — renders PNG frames with alpha, stitches to GIF via
  ffmpeg `palettegen=reserve_transparent` + `paletteuse=alpha_threshold`.
  Neither MP4 nor Remotion's native GIF codec preserves transparency — do
  not route renders through them.
- `diagrams/analyze.py` — the verification gate. Every GIF must pass it
  (transparent fraction, opaque coverage, motion energy, ink presence,
  palette fidelity; thresholds measured from the reference GIF). Run it
  after every render; a failing GIF does not ship.
- `diagrams/review.py` — the measured design review (composition, WCAG
  contrast ratios from observed adjacencies, motion curve, loop seam),
  consumed by the diagram-reviewer agent in `.factory/droids/` before a
  diagram ships.
- Project diagrams are referenced by `diagramUrl` in `data.ts` (path into
  `/public/blog/diagrams/`); article diagrams by markdown image links in
  `src/content/blog/*.md`. Tests guard that both resolve to real files.
- `diagrams/` is excluded from the site tsconfig; it has its own toolchain.


### Project layout

```
src/
  data/
    data.ts          # content source of truth: identity, experience, projects, domains, publications, certifications
    searchPages.ts   # person page content, expertise pages, static route list
    markdownGen.ts   # generates .md copies, llms.txt, llms-full.txt from the same data
  layouts/
    Base.astro       # HTML head, SEO meta, JSON-LD, theme script, GA, markdown alternate links
  components/
    SiteNav.astro    # sticky nav with inline script for theme toggle, mobile menu, scroll-spy
    HomeSections.astro  # homepage sections (hero, projects, about, domains, proof points, publications, contact)
  pages/
    index.astro              # home page
    emmanuel-davidson/index.astro  # about / person page
    projects/[id].astro      # project detail pages
    404.astro                # not found
    index.md.ts              # home page markdown copy endpoint
    emmanuel-davidson.md.ts  # person page markdown copy endpoint
    projects/[id].md.ts      # project page markdown copy endpoints
    llms.txt.ts              # llms.txt (llmstxt.org format)
    llms-full.txt.ts         # all pages in one file
    ai.txt.ts                # AI crawler policy
  styles/
    variables.css   # design tokens (earth/ochre palette, light/dark themes)
    reset.css       # CSS reset
    fonts.css       # ChivoMono font-face declarations
public/
  robots.txt, manifest.json, resume.pdf, logo.svg, logo.png, favicon.ico, BingSiteAuth.xml
docs/
  writing.md                         # writing guide: how to write without the AI sound
  anti_ai_website_design_directive.md # design directive for the site
build/                               # build output (gitignored)
```

### Content source of truth

All content lives in `src/data/data.ts`. The page components, the markdown copies, and the llms.txt files all import from this file, so they cannot drift from each other. To change any text on the site, edit `data.ts` or `searchPages.ts`.

### Guides to follow

- `docs/writing.md` — the writing guide for all copy. Specifics over filler. No contrast framing. No inflated significance. No em-dash domain descriptions. Vary sentence length. Name things directly.
- `docs/portfolio_contract.md` — the portfolio content contract. Proof points are generalizations grounded in real work, case-study shaped. Numbers only where honest and confirmed; no raw evidence rows, no skill bars, CV consistency is absolute.
- `docs/article_contract.md` — the article contract. Kernel of a story from real work, specifics stay in the narrative, rejected alternative mandatory, second-order failure mandatory, 1500–2500 words, revision pass, one information-carrying diagram.
- `docs/anti_ai_website_design_directive.md` — the design directive. Earth/ochre palette. Dark bg #0f1412, accent #d9a441. Light bg #f6f4ef, accent #8a5a12. Single main and h1 per page. Dense, scannable layout.

### Rules

- Never invent claims, metrics, or experiences that are not in `data.ts` or confirmed by the owner.
- The following metrics were removed because they are unconfirmed: "78% self-service adoption within 6 months", "25+ services", "3 environments in 6 months", "P95 latency target". Do not add them back without explicit confirmation.
- The following metrics were also removed on 2026-12-13 after the owner could not confirm them: "60–80% networking cost reduction", "deployment frequency 2/week → 8/day", "lead time 2 days → 25 minutes". They were AI-fabricated quantifications of real scale-to-zero work. Proof points (`proofPoints` in `data.ts`) are generalizations grounded in real work per `docs/portfolio_contract.md`; numbers appear only where honest and confirmed, and a unit test guards against these strings returning.
- Never read, print, or expose `cv/job_site_credentials.md`. It contains sensitive data.
- The site ships zero JavaScript. All interactivity (theme toggle, mobile menu, scroll-spy, scroll-to-top) is handled by a single inline script in SiteNav.astro. Do not add client-side frameworks.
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

The site deploys to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`. The build output is `build/`. Deploys happen only through the GitHub Actions workflow; there is no manual deploy script.
