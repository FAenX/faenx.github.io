# Work packets — 2026-12-06 session

## Packet 1: Fix "Email me" button

**Status:** Diagnosed, fix needed.

**Root cause:** The `mailto:` links render correctly in the HTML (`href="mailto:kipronofb@gmail.com"`), but clicking them does nothing in environments without a default mail client (common in dev containers, Codespaces, and some browsers). The hero CTA says "Email me" but doesn't show the actual email address, so users can't copy it.

**Fix:**
1. In `HomeSections.astro` hero CTA: change the "Email me" button to show the email address as the link text instead of "Email me". Or add the email address as visible text next to the button.
2. In the contact section (line 196): the email is already shown as link text — this is fine.
3. In `emmanuel-davidson/index.astro` contact section: the email is already shown as link text.
4. In `projects/[id].astro` next steps: the email is already shown as link text.
5. Consider adding a small inline copy-to-clipboard script (the site already has one inline script in SiteNav.astro, so a second tiny one doesn't violate the zero-JS rule — it's inline, not a bundle). But only if showing the email as text isn't enough.

**Files:** `src/components/HomeSections.astro` (hero CTA section, ~line 50)

---

## Packet 2: Review and update hero content

**Status:** Needs review with user.

**Current hero content (HomeSections.astro lines 17-65):**
- Eyebrow: `{info.name}` (Emmanuel K. Davidson)
- H1: "I build the internal platforms product teams ship on"
- Role: `{info.title}` (Platform Engineer & Architect)
- Proof paragraph: "I build and operate cloud-native platforms, data infrastructure, and agent systems, cutting lead time from 2 days to 25 minutes and increasing deploy frequency from 2/week to 8/day."
- Availability: "Open to platform engineering, data platform, and agent systems roles, Nairobi, Kenya (UTC+3)"
- Certs: AWS SAA + KCNA with verify link
- CTAs: Email me, Resume (download), View projects

**Questions for the user:**
- Is the H1 still right, or should it change?
- Is the proof paragraph accurate and the right length?
- Should the availability line say something different?
- Are the certs in the right order?
- Should the CTAs be reordered or changed?

**Files:** `src/components/HomeSections.astro`, possibly `src/data/data.ts`

---

## Packet 3: Fix project page layout and content

**Status:** Not started. Details below.

**Issues:**
1. **Stale metaDescription:** Rusha's `metaDescription` in `data.ts` still says "Personal project: multi-tenant Kubernetes deployment platform..." — the "Personal project:" prefix is stale (Rusha is now Rusha-Corp, founder). Update all three project `metaDescription` fields to match current descriptions.
2. **Empty technologies field:** All three projects have `technologies: []` (emptied during skills-over-tools rewrite). The project page conditionally hides the Technologies section when empty. The page feels sparse. Options:
   - Add capability tags (skills) to each project and render them as chips under "Capabilities" instead of "Technologies".
   - Repurpose `technologies` as `capabilityTags: string[]` in the `Project` interface, or add a new `capabilities` field.
3. **Layout inconsistency:** `ProjectDetail.module.css` uses different spacing/sizing tokens than `HomeSections.module.css` and `SearchPages.module.css`. The project card has `--bg-alt` background and `--border-subtle` border, creating a visual mismatch with homepage cards. Align the styling.
4. **Homepage project cards:** The card body uses `project.metaDescription ?? project.description`. Rusha's metaDescription is stale (see 1). Fix the metaDescription and the card text will update automatically.

**Work to do:**
1. Update the three `metaDescription` fields in `data.ts`.
2. Add `capabilities: string[]` to the `Project` interface and populate for each project (3-5 capability tags per project, no tool names).
3. Update `[id].astro` to render capabilities as chips under a "Capabilities" heading instead of "Technologies".
4. Update `data.test.ts` guard to check `capabilities` instead of `technologies`.
5. Update `markdownGen.ts` if it references `technologies`.
6. Align `ProjectDetail.module.css` with the site's visual language (same card, spacing, typography as homepage).

**Files:** `src/data/data.ts`, `src/data/data.test.ts`, `src/pages/projects/[id].astro`, `src/pages/ProjectDetail.module.css`, `src/data/markdownGen.ts`

---

## Execution order

1. Packet 1 (email button) — quick fix
2. Packet 2 (hero content review) — needs user input
3. Packet 3 (project page) — largest, do last

## Validation (all packets)
- `npx eslint .` exits 0
- `npm run check` — 0 errors, 0 warnings, 0 hints
- `npm run test` — all tests pass
- `npm run build` — 6 pages, 0 JS files
- Preview on `0.0.0.0:4173` — all routes 200
- Click the Email button on the preview to verify behavior
- Visual check of project pages for layout consistency

## Note
Resume download button works — no fix needed. Confirmed by user.
