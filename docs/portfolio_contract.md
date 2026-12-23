# Portfolio Content Contract

Binding rules for portfolio content on faenx.github.io, derived from how
hiring-side engineers actually read portfolios (research summary and sources
at the end). This contract governs `src/data/data.ts`, the page components,
and any future portfolio surface. It has the same authority as
`docs/writing.md` and `docs/anti_ai_website_design_directive.md`.

## The one job

A portfolio lets a stranger verify your work in a minute. A hiring-side
reader checks, in order: what this person claims to be good at, whether work
proves it, whether anything contradicts the CV. If the first screen does not
answer all three, nothing later in the page rescues it.

## Proof points: generalizations based on specifics

Proof content follows the case-study shape, compressed to row size. Every
proof point is a capability statement grounded in real, named work. The
specifics live in the projects and the evidence sources; the proof point
carries the generalization.

Each row states:

1. **What the work delivers**, as a capability the reader can transfer to
   their own context.
2. **Where it comes from**: the project or employer that produced it.

Rules for the statements:

- Numbers appear only where honest and confirmed. Where there is no honest
  number, no number appears. Never invent precision.
- Where a decision carries the point, name the rejected alternative in the
  project case study ("what we did instead" sections). The rejected option
  does more for credibility than any metric.
- No raw evidence rows in proof tables (commit counts, badge links, org
  links). Verification lives on the project pages, the CV, and the linked
  repositories, not in the proof table.
- No skill bars, percentages, or technology inventories. Name the ones the
  case studies use.
- Roles, dates, and claims must match the CV and LinkedIn exactly. Anything
  the CV contradicts is removed.

## Credibility lines

Every project case study should be able to answer "what would you do
differently". One honest limitation or second-order failure per case study
does more for credibility than any metric. A portfolio that only shows wins
reads as a portfolio that hides things.

## First screen

The first screen states, in order: what you do and at what level (one
sentence), proof within one scroll (proof points and project cards), and a
way to reach you without searching. Email and LinkedIn visible without
hunting.

## What stays out

- Unconfirmed metrics (the AGENTS.md ban list is absolute).
- Confidential employer details and screenshots of internal tools.
- Decorative carousels, sliders, and pop-ups. None of them is evidence.
- Anything that does not trace to `data.ts`, a public repository, a
  publication, or owner confirmation.

## Diagrams: metaphor scenes, not topology — the site standard

This is the standard way technical diagrams are made on this site, for
every surface: article diagrams, project architecture figures, and any
future page type. Every diagram is a **metaphor scene**: a flat vector
illustration of a physical metaphor that carries one idea, animated to
tell one story. Reference genre: flat-design product-explainer motion
graphics (Stripe/Ramp/Mercury style). Hand-coded SVGs and box-and-arrow
architecture diagrams are not the standard — a component graph only
means something to a reader who already knows the system.

Rules:

- **One idea per diagram.** The scene shows the mechanism's story (a ball
  trapped in a loop, envelopes falling off a belt), not the component
  topology. Box-and-arrow architecture diagrams are the wrong genre for
  readers who do not already know the system.
- **The metaphor must be factual.** It represents a documented mechanism
  (the exporter's circular dependency is in the AGENTS.md evidence map).
  Counts stay symbolic (many vs one). No invented metrics in labels,
  captions, or headlines.
- **A headline baked into the frame** states the idea in plain words.
- **All ink on opaque pastel shapes; transparent gutters** so the GIF blends
  into dark mode. Navy text only ever sits on a shape, never on the
  transparent canvas.
- **Minimums:** headline 34px, labels 15px+, 3-5 objects per scene, one hero
  motion, ambient motion elsewhere, clean loop at 150 frames @ 30fps.
- **Measured, not eyeballed:** every rendered GIF must pass
  `python3 diagrams/analyze.py` — transparent fraction 20-50%, opaque
  coverage >= 40%, motion energy >= 1.2% of pixels per frame (reference
  band: 1.59%), navy ink present, top colors within the intended palette.
  The reference GIF sets these numbers; they are the bar, not an aspiration.

Pipeline: Remotion compositions in `diagrams/` -> PNG frames with alpha ->
ffmpeg `palettegen=reserve_transparent` + `paletteuse=alpha_threshold`
(Neither MP4 nor Remotion's native GIF codec preserves alpha.) Output to
`public/blog/diagrams/*.gif`, wired as plain `<img>` tags — zero
client-side JavaScript is unchanged.

A diagram is done when two things pass:
1. **The gate** — `npm run diagrams` runs the render and `diagrams/analyze.py`
   (transparent fraction, opaque coverage, motion energy, ink presence,
   palette fidelity; thresholds measured from the reference GIF). A failing
   GIF does not ship.
2. **The review** — the diagram-reviewer agent (`.factory/droids/`)
   critiques the result against its internet-sourced rubric: Toptal/UX
   motion principles, the CFPB Design System flat-illustration guidelines,
   WCAG 2.2 contrast (4.5:1 text, 3:1 non-text), and Microsoft
   Well-Architected diagramming guidance. `diagrams/review.py` supplies
   the measured evidence. Findings get fixed or consciously accepted
   before shipping.

## Sources

- Mike Salari, "Software engineer portfolio website" (salari.dev) —
  staff mobile engineer, 500+ technical interviews from the hiring side.
  Case-study shape, the rejected option, "a number where you have an honest
  one", the what-would-you-change line.
- Hiring-side reading order and first-screen checks, same essay.
- Dan Luu, "How some good corporate engineering blogs are written"
  (danluu.com) and the surrounding HN discussion — specificity carries
  credibility; review processes that strip specifics produce content
  engineers discount.
