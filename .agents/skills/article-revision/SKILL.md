---
name: article-revision
description: Run the editorial pass on a technical article draft in docs/blog/drafts/ against docs/article_contract.md and docs/writing.md before it moves to src/content/blog/. Checks the kernel, the structure (rejected alternative, second-order failure), fact traceability, length, the diagram, and the nine-point writing checklist, then rewrites the weakest sentences. Use on any draft before publishing.
---

# Article revision pass

Drafting and editing pull in different directions. Run this pass as an editor, in a fresh read, after the draft exists and before anything moves to `src/content/blog/`. Two documents govern the pass and are the authority where this skill is thinner than they are: `docs/article_contract.md` (structure, specificity, diagram, publishing; for a guide, `docs/guide_contract.md`) and `docs/writing.md` (voice, the patterns readers notice, the revision checklist). Read both before step 1.

## 0. Kind

Read the frontmatter. Without a `kind`, or with `kind: "lesson"`, the article follows `docs/article_contract.md` and steps 1 and 2 below apply as written. With `kind: "guide"`, the article follows `docs/guide_contract.md`: in step 1 the test is that covering "Where this comes from" changes the rest of the guide, and step 2's order is the guide's eight sections (opening, who vouches for what, the likely wrong turn, the integration step by step, authorization, what we built, limits and failure modes, before you call it ready). Statements about the standard are checked against the section cited for them. Steps 3 to 5 apply to both kinds.

## 1. Kernel and specificity

- Name the kernel in one sentence: the specific failure, decision, or second-order surprise from real work that the article is about. If there is none, stop. The piece is a tutorial, and that is not the blog's voice. Tell the owner rather than polishing it.
- Trace every fact, number, date, code example, and quote to `src/data/data.ts`, the `AGENTS.md evidence map`, a linked repository, or owner confirmation. Build a list. Anything untraceable becomes `[TODO(owner): ...]`; it does not stay as a smooth sentence.
- Check the specifics survived drafting: actual component names, the actual failure, honest numbers where they exist. A sentence that would be true of any company's platform is a sentence that lost its fact.

## 2. Structure, in this order

1. Opening: two or three sentences on the failure or decision. No history of the field.
2. The problem: what was broken, with a concrete example.
3. The wrong approach: the standard or intuitive solution, and why it is correct in isolation and wrong in context. This section is mandatory.
4. What we did instead: the approach, detailed enough to apply.
5. What went wrong later: the second-order failure or tradeoff. This section is mandatory. An article without it reads as a win-only piece.
6. The principle: one or two quotable sentences. The article ends there.

Length is 1,500 to 2,500 words. Count them.

## 3. The nine-point checklist from docs/writing.md

Work through each item and fix what fails.

- Does the opening state the point or the stakes within the first two or three sentences?
- Could any sentence move unchanged into an article on another topic? If yes, replace it with a detail or cut it.
- Does every claim of importance carry a fact?
- Are contrast constructions, groups of three, and signpost phrases rare and deliberate?
- Is the sentence rhythm varied, and does at least one paragraph commit to a view?
- Does the ending add something, or does it repeat?
- Does the formatting serve a reader who scans, or is it decoration? Reasoning lives in paragraphs; headings are sentence case.
- Can every fact, number, and quote be traced to the supplied material?
- Would the intended reader, a hiring-side platform engineer, say it this way?

Then pick the five sentences most likely to read as machine-written, name the habit each shows (contrast framing, inflated significance, abstract verbs, stock transitions, tidy summary, stacked hedging), and rewrite each with specific content.

## 4. The diagram

One diagram per lesson, up to two for a guide (each answering one question), produced with the `diagram-pipeline` skill. Check that it carries information the prose does not: a dependency, a timeline, a comparison. If it only restates a paragraph, remove it. The image link in the article points at `/blog/diagrams/<slug>.gif`, and `npm run test` confirms the file exists.

## 5. Handoff

Report: the kernel as you named it, word count, the list of `[TODO(owner)]` items with the sentence each one blocked, the five rewritten sentences (before and after), any structural section that was missing before the pass, and whether the diagram passes its check. Leave the revised draft in `docs/blog/drafts/`. Do not move it to `src/content/blog/` or `published/` unless the owner asks.
