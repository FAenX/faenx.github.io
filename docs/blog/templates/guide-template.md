# [Guide Title]

> Draft date: YYYY-MM-DD
> Kind: guide (`kind: "guide"` in the frontmatter when published)
> Domain: [Platform Engineering | Data Platform Engineering | Agent Systems | Applied Analytics]
> Status: Draft
> LinkedIn URL: [to fill after posting]
> Medium URL: [to fill after posting]

---

## [Opening — 2-3 sentences. The request a customer or team brings, or the reader's question. What the reader will be able to design by the end.]

## Who vouches for what

[Every party, what it asserts, what it never sees, what the platform trusts it for. The trust boundary at each step.]

## The likely wrong turn

[The shortcut a reader will take, and what it costs. Mandatory.]

## The integration, step by step

### [Step]

[What the platform does, what it verifies, what happens when verification fails.]

## Authorization

[How what the outside party already has becomes permission inside the platform. Where the decision lives, the default when nothing matches, what happens when the source changes.]

## Where this comes from

[Short. The system the owner built that used this mechanism, the decision at each open point, a link to the project page. No product tour.]

## Limits and failure modes

[What the design does not cover, what needs a person or a process, the failure modes met or named by the standard.]

## Before you call it ready

- [ ] [An item specific enough that it can fail]

---

## LinkedIn version

[Shorter intro paragraph. Then the guide or a "read more" link placeholder.]

---

## Revision checklist (guide_contract.md and docs/writing.md)

- [ ] Covering "Where this comes from" changes the rest of the guide
- [ ] Every statement about the standard matches the section cited for it
- [ ] The wrong turn is present and its cost is real
- [ ] The limits are present and honest
- [ ] Each step says what is verified and what happens on failure
- [ ] Every checklist item can fail
- [ ] Nine-point checklist from docs/writing.md passes
- [ ] No secret, internal host name, or credential in any example
- [ ] No invented metric, date, quote, or experience; open items are [TODO(owner): ...]
