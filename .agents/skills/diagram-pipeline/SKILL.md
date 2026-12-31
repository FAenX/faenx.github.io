---
name: diagram-pipeline
description: Create or change a diagram for faenx.github.io end to end, from confirming the metaphor is factual, through the Remotion composition, render, analyze.py gate, measured review and diagram-reviewer critique, to wiring the GIF into data.ts or an article and running the tests. Use for any new or edited diagram GIF.
---

# Diagram pipeline

One diagram is done when the gate passes, the reviewer's findings are fixed or consciously accepted, the GIF is wired to a page or article, and `npm run test` passes. Work through the steps in order; do not skip the gate or the review because the render "looks right".

Read `docs/portfolio_contract.md` § Diagrams before step 1. It defines the genre (a metaphor scene, not a component graph), the minimums (34px headline, 15px+ labels, 3-5 objects, one hero motion, 150 frames at 30fps), and the palette rules. The directory notes in `diagrams/.goosehints` list every file a new composition must touch.

## 1. Confirm the mechanism is documented

The metaphor must be factual: it represents a mechanism recorded in the `AGENTS.md` evidence map, a project entry in `src/data/data.ts`, or an article in `src/content/blog/`. Write down, in one or two sentences, the single idea the scene carries and the documented fact it stands for. If the fact is not in those sources, stop and ask the owner. A metaphor for an undocumented mechanism is an invented claim.

Labels, captions, and headlines carry no numbers unless the number is in those sources and not on the AGENTS.md banned list. Counts in the scene stay symbolic (many versus one).

## 2. Write the composition

- Create `diagrams/src/<Name>.tsx`. Build it from `diagrams/src/theme.tsx`: `Scene` for the canvas, `Headline` and `Label` for text, `Panel`, `FlowLine`, and `Ball` for shapes, `COLORS` for the palette, `cycle`, `easeInOut`, and `easeOutCubic` for motion.
- Every piece of text sits on an opaque shape. The canvas stays transparent; navy text never sits on the transparent background.
- Register it in `diagrams/Root.tsx` with `durationInFrames={LOOP}`, `fps={30}`, `width={CANVAS.W}`, `height={CANVAS.H}`. Use a short kebab-case `id`.
- Add `{ id: '<id>', gif: path.join(OUT_DIR, '<file>.gif') }` to `DIAGRAMS` in `diagrams/render.mts`. For an article, `<file>` is the article slug. For a project, it is the project slug.
- Add the gif filename to the `GIFS` list in `diagrams/analyze.py` and in `diagrams/review.py`.

Use the existing compositions in `diagrams/src/` as the reference for pacing and density.

## 3. Render and pass the gate

Run `npm run diagrams -- <id>`. This renders PNG frames with alpha, stitches them to `public/blog/diagrams/<file>.gif`, and runs `python3 diagrams/analyze.py` on the result.

If the gate fails, read which assertion failed and fix the scene, not the threshold:

| Assertion | What a failure usually means in the scene |
|---|---|
| transparent fraction outside 20-50% | Panels cover too much of the frame, or too little |
| opaque coverage under 40% | Shapes are specks; enlarge or add surfaces under the objects |
| motion energy under 1.2% | Too little moves per frame; widen the hero motion or add ambient flow |
| navy ink under 0.15% | Text did not render, or the label sizes are too small |
| palette fidelity | A color outside `COLORS` in `theme.tsx` was used |

Do not edit the thresholds in `analyze.py`, and do not route the render through MP4 or Remotion's GIF codec.

## 4. Produce the measured review and get the critique

Run `python3 diagrams/review.py --json build/diagram-review.json <file>.gif` to write the graded report (composition, contrast ratios per observed adjacency, motion curve, loop seam, dead zones).

Then delegate: `Delegate to diagram-reviewer: review <file>.gif`. The agent reads the measured report, the scene source, and the contracts, and writes `build/diagram-review-report.md`.

For each Critical or Important finding, either change the scene and repeat from step 3, or write down why the finding is accepted. Leave that record in your final summary; the owner reads it before shipping.

## 5. Wire the GIF into the site

- Project diagram: set `diagramUrl: '/blog/diagrams/<file>.gif'` on the project in `src/data/data.ts`.
- Article diagram: add `![<alt text>](/blog/diagrams/<file>.gif)` to `src/content/blog/<slug>.md`. The alt text states the idea in plain words.

Never embed the GIF with a script or a framework component. It is a plain `<img>` tag.

## 6. Verify

Run `npm run test`. Two guards matter here: every project `diagramUrl` resolves to a file in `public/blog/diagrams/`, and every article diagram reference does too. If `data.ts` changed, run `npm run check` and `npm run build` as well.

Report back: the gif filename, the gate output, the reviewer verdict, every finding and whether it was fixed or accepted, and the files changed.
