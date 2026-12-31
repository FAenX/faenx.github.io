# Article Contract

Binding rules for technical articles on faenx.github.io, derived from how
good engineering blogs are written (research summary and sources at the end).
This contract governs `docs/blog/` and `src/content/blog/`. It has the same
authority as `docs/writing.md`.

## Two kinds

A **lesson** is this contract: the story of a failure or a decision from real
work. A **guide** is `docs/guide_contract.md`: a mechanism the owner has built,
explained so a reader can design the same thing. An article is a lesson unless
its frontmatter says `kind: "guide"`. The writing rules, the figure standard and
the no-invented-facts rule apply to both.

## Selecting a topic (lesson)

An article starts from the kernel of a story in real work: a specific
failure, decision, or second-order surprise. The kernel is found actively,
not brainstormed. If the work did not produce a failure or a tradeoff, there
is no article yet.

Every article must pass this test: could someone else have written it? If the
piece could exist without the specific work behind it, it is a tutorial, and
tutorials are not the blog's voice. (A mechanism the owner built is a guide instead; see `docs/guide_contract.md`.)

## Specificity and generalization

The generalization lives in the principle; the specifics stay in the
narrative. Do not strip the gory details for polish: posts that read as
reviewed-into-vagueness get discounted by engineers, the primary audience.
Name the actual components, the actual failure, the actual numbers where
they are honest. Never invent a number to fill a gap.

Every claim of importance carries a fact that traces to a repository, a
commit, a project in `data.ts`, or owner confirmation.

## Structure

1. **Opening** (2-3 sentences): the specific failure or decision. No
   throat-clearing, no history of the field.
2. **The problem**: what was broken, with a concrete example.
3. **The wrong approach**: what the standard or intuitive solution gets
   wrong, and why it is correct in isolation but wrong in context. The
   rejected alternative is mandatory. It does more for credibility than any
   metric.
4. **What we did instead**: the actual approach, detailed enough to apply.
5. **What went wrong later**: the second-order failure or tradeoff. This is
   the credibility beat. An article without it reads as a win-only piece,
   and win-only pieces are discounted.
6. **The principle**: one or two quotable sentences. End on the last useful
   point. No recap.

Length: 1,500 to 2,500 words.

## The revision pass

Before an article ships, reread it as an editor and:

- Rewrite any sentence that could appear unchanged in an article about a
  different subject.
- Check every fact traces to the sources above.
- Check the rejected alternative is present and real.
- Check the second-order failure is present.
- Vary sentence rhythm. At least one paragraph commits to a view.
- Read the opening aloud. If the stakes are not clear within three
  sentences, cut forward.

## Diagrams

One diagram per lesson (a guide may carry two; see `docs/guide_contract.md`), and it must carry information the prose does not:
a dependency, a timeline, a comparison. A diagram that only restates a
paragraph is deleted.

Diagrams follow the site standard defined in `docs/portfolio_contract.md`
§ Diagrams (§ Article figures). An article figure is a static
architecture figure of the mechanism the article describes: its real
parts, named as the article names them, joined by labelled arrows, in the
same encoding as the project figures. The article is its record; the figure
adds no claim. The spec is in `diagrams/arch/articles.mts`, rendered and
gated by `npm run diagrams:arch`, and reviewed by the diagram-reviewer
agent before shipping. The alt text of the image link states what the
figure shows, in plain words.

## Sources

- Dan Luu, "How some good corporate engineering blogs are written"
  (danluu.com): specificity survives review; stories need a kernel; posts
  that read like marketing are discounted by engineers.
- HN discussion of the above (news.ycombinator.com/item?id=22544688):
  Heap's buddy-system iteration (90% of the edit loop with one available
  reviewer), the kernel-of-a-story finding process, publish on your own
  domain, 1,500 words as the standard unit.
- Salari, "Software engineer portfolio website": the rejected option and
  the what-would-you-change line as credibility devices; writing shows how
  you reason, "the thing interviews spend hours trying to find out".
