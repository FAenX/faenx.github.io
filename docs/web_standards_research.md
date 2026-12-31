# Web Standards Research: UI Maintenance and SEO

Research brief prepared December 31, 2026, from the official documentation of
the search engine, the standards bodies, and the design systems named in the
sources list. It records what the major players actually publish as their
practice, then maps each item to this repository. Where this brief and
`AGENTS.md` disagree, `AGENTS.md` wins.

## Summary

Four things to take away:

- Search ranking and design-system practice converge on one thing: the page
  has to be for the reader first. Google's own guidance calls it
  "people-first content"; every design system consulted builds components
  and tokens so that a reader gets a consistent, accessible page.
- Measurable thresholds exist and are published. Core Web Vitals give
  performance a number; WCAG 2.2 gives accessibility a number; both can run
  as checks in CI instead of being checked by eye.
- Tokens are now a standard. The W3C Design Tokens Community Group published
  its first stable specification in 2025. This site already uses token-based
  theming (`src/styles/variables.css`), so the practice is to keep tokens
  as the only place color, spacing, and type are defined.
- The site already meets most of the baseline. The remaining gaps are a
  build-time check for performance and accessibility, and a few image
  attributes on article diagrams.

## What the sources say

### Search: content and E-E-A-T (Google Search Central)

Source: [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

- People-first content is "created primarily for people, and not to
  manipulate search engine rankings."
- Google's systems identify signals of experience, expertise,
  authoritativeness, and trustworthiness (E-E-A-T). "Of these aspects,
  trust is most important." E-E-A-T is not a single ranking factor; it is a
  set of signals. The signals carry more weight for topics that affect
  health, finance, or safety.
- Self-assessment questions include: does the content provide original
  information, reporting, research, or analysis; is it written or reviewed by
  someone who demonstrably knows the topic; does it have easily verified
  factual errors.
- Google defines "main content" as the part of the page that directly helps
  it achieve its purpose.

What it means here: the article contract's rules (a kernel from real work,
every fact traceable, no invented numbers) are the same standard. The visible
evidence of expertise is the byline, the date, and the link to the author's
profile on each article, with the project pages that back the claims one
click away.

### Search: title links, snippets, structured data, links (Google Search Central)

Sources: [Influencing title links](https://developers.google.com/search/docs/appearance/title-link),
[Control your snippets](https://developers.google.com/search/docs/appearance/snippet),
[Structured data general guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies),
[Crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

- Every page has a unique, descriptive, concise `<title>`. Avoid keyword
  stuffing, repeated boilerplate, half-empty titles, and titles that are
  out of date. Google rewrites title links when it detects these problems.
- Snippets are generated from the page content. Google uses the meta
  description only when it describes the page better than content from the
  page does.
- Structured data: JSON-LD is the recommended format. Do not mark up content
  that is not visible to the reader; provide up-to-date information; validate
  with the Rich Results Test and URL Inspection. Correct markup does not
  guarantee a rich result.
- Links must be real `<a href>` anchors with descriptive anchor text.

### Performance: Core Web Vitals (web.dev, Google)

Source: [Core Web Vitals](https://web.dev/articles/vitals),
[Core Web Vitals and Google Search](https://developers.google.com/search/docs/appearance/core-web-vitals)

- "Good" thresholds: LCP within 2.5 seconds, INP of 200 milliseconds or less,
  CLS of 0.1 or less. A page passes when it meets all three at the 75th
  percentile of page loads, segmented across mobile and desktop.
- Google reports Core Web Vitals in Search Console for measuring, monitoring,
  and optimizing.

What it means here: with no client-side JavaScript, INP is nearly free. LCP
depends on the hero image and the web fonts. CLS depends on reserving space
for every image and font before it loads. The site's own metrics come from
real users (Search Console) and from a build-time check (Lighthouse CI,
below); both are worth having because they measure different things.

### Accessibility: WCAG 2.2 and testing (W3C WAI)

Sources: [WCAG 2.2 at a glance](https://www.w3.org/WAI/standards-guidelines/wcag/glance/),
[Evaluation tools list](https://www.w3.org/WAI/test-evaluate/tools/list/),
[axe rule descriptions](https://dequeuniversity.com/rules/axe/4.10)

- WCAG 2.2 is the current W3C Recommendation; conformance is measured against
  its success criteria at Level A, AA, or AAA.
- W3C's tool list separates automated testing, manual testing, and simulated
  user experience. No single tool covers all of it; automated tools catch a
  subset.
- axe is the rule engine most tools use. Each rule is tagged to the WCAG
  criterion or best practice it checks.

What it means here: run an axe-based check in CI, and keep a short manual pass
for what automation cannot see (keyboard order, focus visibility, meaning of
alt text, color meaning alone).

### Design systems: tokens and components

Sources: [Design Tokens Community Group](https://www.designtokens.org/),
[IBM Carbon color guidance](https://carbondesignsystem.com/guidelines/color/overview),
[Shopify Polaris](https://polaris.shopify.com/),
[Microsoft Fluent 2](https://fluent2.microsoft.design/),
[GOV.UK Design System](https://design-system.service.gov.uk/),
[Storybook](https://storybook.js.org/docs/)

- Tokens: the DTCG is "standardizing how design tokens are defined and
  exchanged"; its first stable version was published in 2025. The practice is
  that components consume tokens and never hard-code a color or a size.
- Contrast: Carbon publishes the ratios it designs to and notes that WCAG sets
  the minimum ratios for legible text. Non-text elements such as focus
  indicators need a 3:1 ratio against adjacent colors.
- Components and patterns: Polaris documents components together with
  layouts, icons, and how to handle events, "to deliver a consistent
  experience across the platform." GOV.UK's system is built on "research
  and experience of other service teams" and ships reusable, accessible
  components. Fluent 2 publishes accessibility guidelines as part of the
  system.
- Component tooling: Storybook is where "teams use it for UI development,
  testing, and documentation"; stories are "a pragmatic starting point for
  your UI testing strategy."

What it means here: this site has no component library to host in Storybook,
and adding one would add JavaScript to the build that the site does not need.
The practices that transfer are the ones about discipline: tokens as the
single source of visual values, reusable Astro components with props typed
(`SiteNav`, `CookieConsent`, `HomeSections`), and a written check that runs on
every change instead of a gallery that runs on demand.

### Valid HTML in the head (HTTP Archive Web Almanac)

Source: [Web Almanac 2024, SEO chapter](https://almanac.httparchive.org/en/2024/seo)

- Crawlers follow the HTML standard: "when they encounter an invalid element
  in the `<head>`, it ends the `<head>` and assumes the `<body>` has
  started." A misplaced tag can push meta tags and structured data into the
  body where crawlers may ignore them.

What it means here: `src/layouts/Base.astro` owns the head. Keep it small and
ordered, and add a build-time HTML validation check so a misplaced element is
caught before deploy.

## Where faenx.github.io stands (audited December 31, 2026)

Build output inspected after `npm run build` (16 HTML pages).

| Check | Result |
|---|---|
| Unique, descriptive `<title>` on every page | Pass; no duplicates |
| Meta description on every page | Pass |
| One `<h1>` per page, heading levels in order | Pass |
| `lang`, canonical URL, robots meta on every page | Pass |
| JSON-LD present (ProfilePage, Person, BlogPosting, BreadcrumbList, SoftwareApplication) | Pass |
| `alt` text on every image | Pass |
| Image `width`/`height` set | Fixed December 31, 2026. Article diagrams get dimensions from a build plugin (`src/lib/diagram-images.mjs`); project diagrams from the page template. `npm run check:build` fails the build if an image loses them |
| `loading="lazy"` below the fold | Pass on every diagram |
| `sitemap-index.xml`, `robots.txt` with sitemap and AI crawler rules, `llms.txt`, `ai.txt` | Pass |
| Tests, type check, build-output check in CI | Added December 31, 2026 to `deploy.yml`: `npm run test`, `npm run check`, `npm run build`, `npm run check:build` |
| Performance and accessibility check in CI | Added December 31, 2026: Lighthouse CI (`lighthouserc.json`) against three pages, with score assertions. Not yet calibrated: the first CI run shows the scores to compare against the thresholds |

## Recommended maintenance practices, in priority order

Status on December 31, 2026: items 1 to 3 are implemented. Item 4 is covered by Lighthouse CI's accessibility category, which runs the axe rules, so no separate axe runner was added. Item 5 remains a manual step after any change to the head or the structured data. The Lighthouse score thresholds in `lighthouserc.json` (0.9 for performance, accessibility, and SEO) were set without a local Chrome to measure against; calibrate them from the first CI run so they sit at the level the site already meets.

1. **Image dimensions on every image, as a rule and a guard.** Add the GIF's
   pixel size (880x540 from `diagrams/src/theme.tsx`) to the article diagram
   `<img>` in `src/pages/blog/[slug].astro`, and `loading="lazy"` where the
   diagram sits below the first screen. Then add a guard so it stays true.
2. **Run the existing guards in CI.** `npm run test` and `npm run check` run
   locally but not in `deploy.yml`. Add them before the build step. A
   failing test should block the deploy.
3. **Lighthouse CI as a build-time check.** Lighthouse CI runs Lighthouse
   against built pages and can enforce assertions; failed assertions can
   exit non-zero, which blocks the deploy. Set the performance category and
   the accessibility category as the budgets. Start with the home page, one
   project page, and one article, and keep the budgets at the thresholds the
   site already meets so a regression fails the build rather than raising
   the bar.
4. **An axe-based accessibility check in CI.** Run axe-core against the built
   pages (through a headless runner such as Playwright) and fail on serious
   and critical violations. These are development dependencies and do not
   ship to the site; the zero-application-JavaScript rule is unchanged.
5. **Validate the head and the structured data.** Run an HTML validator over
   the build output and the Rich Results Test on the article and project
   pages after any change to `Base.astro` or to the JSON-LD blocks.
6. **Keep tokens as the only source of visual values.** Colors, spacing, and
   type scales live in `src/styles/variables.css`. A hard-coded color in a
   `.astro` or `.module.css` file is a drift. The diagram palette in
   `diagrams/src/theme.tsx` mirrors the site tokens; when one changes, both
   change.
7. **Visible evidence of the author on every article.** Each article shows
   the author's name linked to the person page, the publication date, and
   the canonical URL for cross-posted copies. The JSON-LD already carries
   these; make sure they are also visible in the page body, because Google's
   structured data rules require marked-up facts to be visible.
8. **Refresh, do not pad.** Review titles and dates when content changes.
   Google flags out-of-date titles. An article that no longer matches the
   repositories it cites gets a correction note, not a silent edit.

## Constraints that do not change

The checks above run in CI or at build time. Nothing in this brief adds a
script, a widget, a font loader, or an analytics tag to the pages. The one
external script remains Google Analytics under the consent banner.

## Sources

All links were opened and read on December 31, 2026.

- Google Search Central. Creating helpful, reliable, people-first content.
- Google Search Central. Influencing title links with good title elements.
- Google Search Central. Control your snippets in search results.
- Google Search Central. Structured data general guidelines.
- Google Search Central. Crawlable links.
- Google Search Central. Core Web Vitals and Google Search.
- web.dev. Core Web Vitals. Lighthouse CI.
- W3C Web Accessibility Initiative. WCAG 2.2 at a glance. Evaluation tools
  list.
- Deque University. axe rule descriptions.
- W3C Design Tokens Community Group. Design Tokens Format Module.
- IBM. Carbon Design System, Color guidance.
- Shopify. Polaris. Microsoft. Fluent 2. GOV.UK Design System.
- Storybook. Documentation.
- HTTP Archive. Web Almanac 2024, SEO chapter.
