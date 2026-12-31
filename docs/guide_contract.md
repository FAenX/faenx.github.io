# Guide Contract

Binding rules for the second kind of article on faenx.github.io: the guide.
A lesson (`docs/article_contract.md`) tells the story of a failure or a
decision. A guide is a how-and-why article: why a mechanism earns the reader's trust,
and how to integrate it. The reader's own design is the subject. What the
owner built is evidence for each decision, shown briefly, and the system is
never the subject. The first guide is about enterprise sign-in through
an identity provider the customer already owns. The rules here have the same
authority as `docs/article_contract.md` and `docs/writing.md`.

## Direction set by the owner (2026-12-31)

New articles use this kind by default. The owner approved the first guide's
style and asked that future articles follow it. Topics centre on
architecture, infrastructure and enterprise systems, and on the questions
around them: who trusts whom, how the parts connect, how a change travels,
and what breaks. A lesson (`docs/article_contract.md`) stays available for a
failure or decision that deserves its own story.

Some guides are general informative pieces (owner direction, 2026-12-31,
on the second guide, about adding a column). Such a guide names no
repository and no platform or project of the author's, and is written around
the reader's design, not around the author. Its "Where this comes from"
shrinks to one factual sentence stating the author's part, with no project
link. The first guide keeps the fuller section.

## When a topic is a guide

A topic is a guide when the owner has built the mechanism and wants to explain
how it works and how to integrate it. The test for a guide is the lesson's test
turned around: cover the "Where this comes from" section. If the rest of the guide
would be unchanged, it is a tutorial and it does not belong here. A
description of a standard that anyone could copy from its specification is
not enough. The guide earns its place by showing what the owner decided at the
points where the standard leaves a choice.

## What a guide states, and on what authority

A guide makes two kinds of statement, and each has its own source.

- **About the standard.** State it as the specification defines it, and cite
  the section a reader would check. Do not paraphrase a specification from
  memory.
- **About our system.** Every statement traces to `data.ts`, the AGENTS.md
  evidence map, a public repository, or owner confirmation. A number, date,
  or quote the owner has not confirmed is a `[TODO(owner): ...]` placeholder
  until it is answered. Never fill one in.

Code and configuration show the shape of what was deployed. Tenant names,
secrets, and identifiers the reader must supply are placeholders. No secret,
internal host name, or credential appears in any form.

Use the standard's own terms and role names (identity provider, relying
party, session, role). A product appears only where the reader cannot map the
mechanism onto their own stack without it, and the meta description names none.

## Structure

1. **Opening** (2-3 sentences): the request a customer or team brings, or the
   question the reader arrives with. Say what the reader will be able to design
   by the end. No history of the standard.
2. **Who vouches for what**: every party, what each one asserts, what each
   one never sees, and what the platform trusts it for. Name the trust
   boundary at each step. This is the section that separates authentication
   from authorization in the reader's mind.
3. **The likely wrong turn**: the shortcut a reader will take, and what it
   costs. This section is mandatory. A guide that shows only the right route
   leaves the reader to find the wrong one in production.
4. **The integration, step by step**: the sequence as built. Each step says
   what the platform does, what it verifies, and what happens when
   verification fails. Headings may go one level deeper here.
5. **Authorization** (or the second half of the mechanism): how what the
   outside party already has, such as its roles, becomes permission inside
   the platform. Where the decision lives, what the default is when nothing
   matches, and what happens when the source changes after sign-in.
6. **Where this comes from**: a short account of the system the owner built
   that used this mechanism, with the decision taken at each open point, a
   link to the project page, and no product tour. This section carries the
   experience signal for search: the author built the thing being explained.
   It stays short; if it grows past a quarter of the guide, the guide has
   drifted into a platform story.
7. **Limits and failure modes**: what the design does not cover, what still
   needs a person or a process, and the failure modes the owner has met or
   the standard names. No guide is complete, and a guide that reads as one
   is discounted.
8. **Before you call it ready**: a short checklist. Every item is specific
   enough that it can fail. End on the last useful item. No recap.

Length: 1,500 to 3,000 words.

## The revision pass

Before a guide ships, reread it as an editor and:

- Check the guide stays a how-and-why article: the reader's design is the subject and
  "Where this comes from" is short. Cover that section. If nothing else changes,
  rewrite until it does.
- Check every statement about the standard against the section cited for it.
- Check the wrong turn is present and its cost is real.
- Check the limits are present and honest.
- Walk the steps as the reader. Each one says what is verified and what
  happens on failure.
- Check every checklist item can fail.
- Run the nine-point checklist in `docs/writing.md`.

## Diagrams

One figure per guide, two at most, each answering one question, and the same standard as every article
(`docs/portfolio_contract.md` § Article figures): a static architecture
figure built from `diagrams/arch/articles.mts`, gated by `npm run diagrams:arch`,
reviewed by the diagram-reviewer agent. For a guide the figure is usually a
numbered sequence figure of the mechanism as built, with the parties from
section 2 and the trust boundary marked. Role names only. The alt text states
what the figure shows.

## Frontmatter

A guide uses the article schema with `kind: "guide"`. An article without a
`kind` is a lesson. The description, link-preview card, byline, and figure
tests apply unchanged.

## Sources

- Owner direction (2026-12-31): articles need a second kind, for mechanisms
  such as enterprise sign-in through an existing identity provider, where the
  article is about how to integrate and how the parts trust each other.
- Google Search Central, "Creating helpful, people-first content": content
  with original information or analysis; visible evidence that the author
  knows the topic (see `docs/web_standards_research.md`).
- The specification a guide explains, cited by section in the article. For
  the first guide: OpenID Connect Core 1.0 (specs.openid.net).
