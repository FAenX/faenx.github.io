---
name: diagram-pipeline
description: Create or change a diagram for faenx.github.io end to end. Every diagram is a static architecture figure (context, container, deployment, sequence or the mechanism an article describes) built with the diagrams/arch builder and gated by check_arch.py. Ends with a diagram-reviewer critique, wiring into data.ts or an article, and the tests. Use for any new or edited diagram.
---

# Diagram pipeline

Read `docs/portfolio_contract.md` § Diagrams first. It defines the figure, its rules and where each rule comes from.

| The diagram is for | Kind | Steps |
|---|---|---|
| A project page (`diagrams` in `src/data/data.ts`) | Architecture figure, static SVG | 1, A1 to A4, 5, 6 |
| An article (`src/content/blog/<slug>.md`) | Architecture figure, static SVG; the article is the record | 1, A1 to A4, 5, 6 |

A diagram is done when the gate passes, the author has looked at the rendered picture, the reviewer's findings are fixed or consciously accepted, the file is wired to a page or article, and `npm run test` passes. Do not skip the gate or the review because the picture "looks right".

## 1. Confirm the facts

Every box, arrow, label, headline and caption rests on a line in the `AGENTS.md` evidence map, a project entry in `src/data/data.ts`, a public repository it links, or the article the diagram belongs to. Write down, before drawing, the fact list: each line of the record the diagram will use. If a part or a connection the diagram needs is not in that list, leave it out and tell the owner; a plausible detail is an invented claim.

No tool names ("autoscaler", not a product name; Kubernetes and AWS are allowed). No numbers except those the record states. None of the banned metrics in `AGENTS.md`.

## Architecture figure (project page or article)

**A1. Write the spec.** One file per project, `diagrams/arch/<project>.mts`, exporting an array of `Diagram` objects; article figures live in `diagrams/arch/articles.mts`; each file is listed in `diagrams/arch/index.mts`. Read the header of `diagrams/arch/svg.mts` for the API and `diagrams/arch/rusha.mts` for a finished example. The title states the one question the figure answers; the `desc` is one sentence for the `<desc>` element. For an article, every box and arrow label is a line of the article.

**A2. Render and pass the gate.** `npm run diagrams:arch` (or `node diagrams/arch/render.mts <id>` for one) writes `public/blog/diagrams/<id>.svg`, updates `src/lib/diagram-sizes.json`, and runs `python3 diagrams/check_arch.py`. Every file must print `PASS`. Fix the spec, never the gate. What the common failures mean:

| Gate message | Usual cause in the spec |
|---|---|
| text does not fit inside its shape | Title or sub text too long for the box; widen the box or shorten the text |
| text has less than 4.5:1 contrast | Muted sub text on a surface; the palette already passes, so a color outside `palette.json` was used |
| runs through box | An arrow's route crosses a box; change a side, or set `exit` or `approach` |
| label overlaps label / covers box | Two labels land on the same spot; move boxes apart or change sides |
| no straight run long enough for the label | The gap between the boxes is shorter than the label; move the boxes apart or shorten the label |
| box straddles boundary | A box must sit fully inside or fully outside a boundary |

The builder itself also throws before writing a file (unlabeled arrow, duplicate id, backwards route). Its messages name the fix.

**A3. Look at it.** `node diagrams/arch/screenshot.mjs <id>` writes `build/arch-shots/<id>.png` with the figure on the dark page and the white card. Open it and check: no text touching a line, no crowded area, no arrow crossing another arrow or a label, no detour that looks accidental, no large empty region. Change the layout and repeat A2.

**A4. Wire it.** A project figure goes in `src/data/data.ts`: each entry in a project's `diagrams` has `url` (`/blog/diagrams/<id>.svg`), `heading` (the layer and the question, for example "Container: the eight services inside the platform") and `caption` (what the figure shows, in plain words, 40 characters or more). List figures from the widest view inward. An article figure is a markdown image link in `src/content/blog/<slug>.md`, `![<alt text>](/blog/diagrams/article-<short-name>.svg)`; the alt text states what the figure shows, in plain words.

## 5. Get the critique

Delegate: `Delegate to diagram-reviewer: review <file>`. The agent reads the gate output (and for a scene the measured report), the source, the contract and the picture, and writes `build/diagram-review-report.md`. For each Critical or Important finding, change the diagram and repeat from the gate, or write down why the finding is accepted.

## 6. Verify

Run `npm run test`. The guards that matter: every project diagram and every article diagram resolves to a file in `public/blog/diagrams/`; every SVG carries a title and a description, loads nothing external, and names no tool or banned metric; diagram headings and captions name no tool or banned metric. Then `npm run check`, `npm run build` and `npm run check:build`. Leave the changes in the working tree for the owner to review.

Report back: the file name, the gate output, the reviewer verdict, every finding and whether it was fixed or accepted, every label that goes beyond the record, and the files changed.
