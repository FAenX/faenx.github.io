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

## Diagrams: architecture figures

The site has one diagram kind, the architecture figure, used on project
pages and in articles. Every figure is a static SVG in a plain `<img>` tag;
no client-side JavaScript is involved.

### Architecture figures

A project diagram shows the system as it is built: its parts, the
boundaries between them, and how they interact. The reference genre is the
architecture documentation of Kubernetes, Argo CD and KEDA, and the
guidance of the Microsoft Azure Well-Architected Framework ("Create
architecture design diagrams") and the C4 model. Before 2026-12-31 the
project diagrams were metaphor scenes; they could carry one idea but not
the structure of a solution, which is what a project page must show.

Rules, with their source:

- **Layered, one question per figure.** Each figure is one of: a context
  figure (who uses the system and what it talks to), a container figure
  (the parts inside it and how they interact), a deployment figure (which
  part runs where, and what guards it), or a sequence figure (the steps of
  one scenario, numbered). A project has one to three figures, ordered
  from the widest view inward (Microsoft: "Layer, don't overload").
- **Accurate before simple.** Every box, arrow and label rests on a line
  in `src/data/data.ts`, the AGENTS.md evidence map, or a public
  repository. If the record does not contain a part or a connection, it
  is not drawn; the gap is reported to the owner (Microsoft: "don't
  sacrifice accuracy for unnecessary simplicity").
- **One-way, labeled arrows.** Every arrow points from the caller or the
  sender to the receiver and carries a short label. No two-headed arrows.
- **A boundary for every grouping, with a label.** Namespaces, clusters
  and platforms are drawn as dashed, labeled boundaries.
- **A legend in every figure**, built from the encodings that figure uses.
  The encoding is identical across the set: blue is a platform component,
  green a tenant workload, orange an outside system, white a person, and
  blue-grey stored data; ochre is a request that waits for its reply,
  green an asynchronous event, grey a dependency or hosting relationship,
  and dashed ochre the next step or data moving on.
- **Readable on both themes.** The canvas is transparent. Text is 14px or
  larger and sits only on opaque shapes, with 4.5:1 contrast against its
  shape. Lines and borders hold 3:1 against the light and dark page and
  card colors (WCAG 2.2 SC 1.4.3 and 1.4.11).
- **Skills, not tools.** A figure uses role names ("autoscaler", "metrics
  endpoint"). Kubernetes and AWS may be named, as elsewhere on the site.
  A product name on a figure needs the owner's decision first.
- **No numbers** except those the record already states (for example
  "30 minutes"). None of the banned metrics in AGENTS.md.

Pipeline: a declarative spec per project in `diagrams/arch/<project>.mts`,
listed in `diagrams/arch/index.mts`, rendered by
`npm run diagrams:arch` with the builder in `diagrams/arch/svg.mts` to
`public/blog/diagrams/<id>.svg` (880px wide; height follows the content).
The same command runs the gate, `diagrams/check_arch.py`, which re-checks
structure, contrast, containment, overlaps, arrow routing and the legend
from the written file. `node diagrams/arch/screenshot.mjs <id>` renders a
figure on the page colors for a visual check. The render also writes
`src/lib/diagram-sizes.json`, the width and height of every figure, so the
page reserves the image box before it loads.

An architecture figure is done when: the gate passes (`PASS` from
`check_arch.py`), the author has looked at the rendered picture on the
dark and light page colors, the diagram-reviewer agent has critiqued it
and each Critical or Important finding is fixed or accepted in writing,
and `npm run test` passes.

### Article figures

An article's figure shows the mechanism the article describes, with the
same builder, encoding and gate as a project figure. The article itself is
the record: every box, arrow label and the `<desc>` rest on a line of the
article, and a figure adds no claim, number or product name.

- **One figure per article, two at most for a guide** (see `docs/guide_contract.md`; a lesson keeps one; the owner raised the maximum to two for a guide on 2026-12-31, because an architecture guide answers two questions: who trusts whom, and how a change travels). Each is linked as `![alt](/blog/diagrams/article-<short-name>.svg)`
  and answers one question. Each carries what the prose cannot: which part
  waits on which, and where a route stops. A second figure that restates the
  first or the prose is removed.
- **Two bands in one figure** when the article contrasts a route with its
  replacement (a boundary per band, labelled).
- The spec lives in `diagrams/arch/articles.mts`, listed in
  `diagrams/arch/index.mts`, rendered and gated by the same commands as a
  project figure.

Before 2026-12-31 an article used an animated metaphor scene (a flat
illustration of a physical metaphor, as WebP). The owner replaced it: the
scenes carried one idea but not the parts, and a figure of the real parts
passes the same gate at about a tenth of the file size.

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
