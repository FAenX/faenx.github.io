# Anti-AI Website Design Directive

## Agent instructions for creating websites that feel intentional, credible, human, and conversion-aware

**Purpose:** A reusable instruction set for coding and design agents
(Codex, Claude Code, Cursor, and similar tools). Use it when creating a
new website or refining an existing one.

The goal is not to ban popular design patterns. It is to prevent
generic, repetitive, synthetic-looking interfaces and replace them with
deliberate visual decisions, product-specific content, and useful user
journeys.

This directive combines practical anti-generic-design principles with
conversion-focused website guidance drawn from Jennie Lakenan's public
website guidance, including [5 Simple Website
Fixes](https://jennielakenan.com/5-simple-fixes/) and her [opt-in page
guidance](https://jennielakenan.com/opt-in-page-for-coaches/).

------------------------------------------------------------------------

# 1. Core design principle

Make the website feel as though a thoughtful designer understands the
product, audience, and business---not as though an AI assembled a
familiar template.

Every design decision should have a reason. Prefer:

-   Specificity over generic polish.
-   Clarity over decoration.
-   Useful content over filler.
-   A coherent visual identity over fashionable effects.
-   Appropriate variation over repetitive sections.
-   Credibility over exaggerated claims.
-   Real user value over conversion tricks.

Do not interpret this directive as a request to make every website
minimalist, unconventional, or visually loud. The right design depends
on the product, audience, brand, and task.

# 2. Inspect before changing anything

Before implementation:

1.  Inspect the application, framework, routes, component library,
    assets, styling conventions, and existing design tokens.
2.  Understand the product, target audience, business model, primary
    user journeys, and conversion goals.
3.  Review all relevant pages and shared components.
4.  Identify generic layouts, repeated sections, weak messaging,
    irrelevant decoration, inconsistent styles, and broken journeys.
5.  Capture baseline screenshots at desktop and mobile sizes.
6.  Preserve existing functionality, API contracts, accessibility, and
    business logic.
7.  Avoid introducing dependencies or a new design system without a
    concrete reason.

Do not start by replacing everything with a new template. Diagnose
first.

# 3. Remove generic AI-generated design patterns

Do not use these as automatic defaults:

-   A centered hero with an oversized headline, short subtitle, and two
    buttons.
-   The same three-column feature-card grid repeated throughout the
    page.
-   Bento grids that do not reflect the information architecture.
-   Excessive rounded cards, pills, badges, and containers.
-   Purple/blue/pink gradients used merely to make a page look modern.
-   Glowing backgrounds, blurred orbs, floating shapes, and decorative
    blobs.
-   Excessive shadows, borders, glassmorphism, and floating UI.
-   Every section using the same background, composition, and spacing.
-   An icon next to every heading whether needed or not.
-   Fake dashboard mockups, fake product screenshots, or meaningless
    charts.
-   Stock or generated imagery unrelated to the product.
-   Identical page layouts for pages with different purposes.

These patterns are not forbidden. Use them when they solve a real
communication or usability problem. Never use them simply because they
are easy to generate.

# 4. Establish a recognizable visual identity

Define a visual system that reflects the product and its audience.

Specify:

-   Primary, secondary, background, surface, border, and accent colors.
-   Display, heading, body, and supporting typography.
-   A spacing scale and layout grid.
-   Content-width rules and responsive breakpoints.
-   Border-radius, shadow, and elevation conventions.
-   Icon, illustration, and photography art direction.
-   Button, input, navigation, table, dialog, and card treatments.

Typography should establish hierarchy and personality. Use font size,
weight, line height, letter spacing, and line length intentionally.

Do not choose trendy fonts or colors without considering the brand. Do
not create a large collection of tokens that are visually
indistinguishable or rarely used.

# 5. Make page composition purposeful

Different content deserves different compositions. Select layouts based
on what the visitor needs to understand.

Useful options include:

-   Editorial layouts with asymmetric text and imagery.
-   Split layouts with real product demonstrations.
-   Full-width visual or photographic sections.
-   Data visualizations and technical diagrams.
-   Timelines and process flows.
-   Comparison layouts.
-   Image-and-text narratives.
-   Structured tables and information-dense sections.
-   Customer stories and case studies.
-   Product screenshots with explanatory annotations.

Vary compositions without losing consistency. Avoid consecutive sections
that all repeat the same headline, paragraph, and three-card pattern.

Every section must introduce useful information, establish trust, answer
a question, or move the visitor toward an appropriate next step. Remove
sections that exist only to make the page longer.

# 6. Make the first screen immediately understandable

The top section of a homepage or landing page has a disproportionate
influence on whether a visitor continues.

Within the first screen, make it easy to understand:

-   What the organization or product is.
-   Who it is for.
-   What problem it addresses or what outcome it enables.
-   Why the visitor should believe it.
-   What the most useful next action is.

Use a headline that communicates a real benefit, not a vague slogan.
Supporting copy should add context rather than repeat the headline.

Use a relevant visual: a real product interface, a credible photograph,
a meaningful diagram, or a specific illustration. Do not add a
decorative visual just to fill space.

Do not force every homepage into the same hero composition. The
hierarchy and layout should fit the product and message.

# 7. Use authentic content and specific messaging

Remove generic marketing language and empty claims.

Avoid phrases such as:

-   Unlock your potential.
-   Revolutionizing the future.
-   Seamless experiences.
-   Empowering businesses.
-   Cutting-edge solutions.
-   Transforming the way you work.
-   Next-generation innovation.

Prefer concrete descriptions of what the product does, who it serves,
how it works, and why it matters.

Content rules:

-   Speak to a recognizable audience rather than everyone.
-   Describe actual problems, workflows, outcomes, and constraints.
-   Use specific examples where they clarify the offer.
-   Avoid repeating the same claim in the hero, feature cards, and CTA.
-   Do not invent metrics, testimonials, partnerships, customer logos,
    certifications, or capabilities.
-   Use real customer language only when it is available and approved.
-   Keep headings useful and informative rather than merely clever.
-   Avoid filler paragraphs written to occupy space.

A visitor should recognize whether the product is relevant to them
without having to decode vague language.

# 8. Build credibility deliberately

A polished visual design is not enough. Visitors need reasons to trust
the organization.

Use real evidence where available:

-   Customer testimonials with permission and attribution.
-   Case studies that explain the situation, work, and outcome.
-   Named customers or partners only when authorized.
-   Relevant qualifications, certifications, or experience.
-   Product screenshots and demonstrations.
-   Verifiable metrics with context.
-   Clear contact, company, privacy, and support information.
-   Specific explanations of how the service works.

Place relevant evidence close to the decision it supports. For example,
a testimonial or customer result can sit near a consultation CTA if it
helps address hesitation.

Never fabricate social proof. If evidence is not available, use
transparent explanations, demonstrations, and clear process descriptions
instead.

# 9. Design conversion journeys around visitor readiness

Not every visitor is ready to buy, book a call, or create an account.
Provide an appropriate next step for different levels of intent.

For each important page, define:

-   The visitor's likely awareness and intent.
-   The primary action.
-   A lower-commitment alternative, where appropriate.
-   The information needed to make the decision.
-   The evidence that reduces uncertainty.
-   What happens after the visitor acts.

Examples of lower-commitment actions include reading a useful guide,
viewing a demonstration, subscribing to a relevant newsletter, exploring
a case study, or reviewing product documentation.

Do not present multiple equally prominent calls to action when one
should clearly lead. Secondary actions should remain available without
competing with the primary goal.

# 10. Apply useful conversion psychology without manipulation

Jennie Lakenan's opt-in guidance describes five useful principles. Apply
them ethically and in proportion to the product and audience.

## 10.1 Clarity

Make the value obvious before asking for commitment.

-   State exactly what the visitor gets.
-   Explain who it is for and what problem it helps solve.
-   Keep the message focused on one offer or action.
-   Remove unnecessary copy and competing links.
-   Do not assume a longer page is automatically more persuasive.

A short page can work when the offer is easy to understand. A longer
page is justified when visitors need more context, evidence, or
explanation. Clarity matters more than length.

## 10.2 Reciprocity

Offer genuine value before asking for a larger commitment.

-   Provide useful resources, tools, demonstrations, or guidance.
-   Make free resources actionable and easy to consume.
-   Solve a focused problem rather than promising to solve everything.
-   Ensure the resource delivers what the page promises.
-   Avoid low-value downloads that exist only to collect email
    addresses.

A useful free resource can establish trust because the visitor
experiences the quality of the work directly.

## 10.3 Social proof

Show credible evidence that other people have trusted the organization
or benefited from the product.

-   Use real testimonials and customer stories.
-   Include meaningful context and attribution where permission allows.
-   Place proof near relevant decisions.
-   Prefer specific outcomes over generic praise.
-   Do not manufacture ratings, subscriber counts, client logos, or
    success stories.

If social proof is unavailable, do not simulate it. Demonstrate the
product, explain the process, and make the offer transparent.

## 10.4 Identity alignment

Help the intended visitor recognize that the offer is relevant to them.

-   Identify the audience precisely.
-   Use examples and language that reflect their real situation.
-   Explain who benefits most from the product.
-   Make exclusions or limitations clear when useful.
-   Avoid trying to appeal to every possible audience in the same
    headline.

Specificity builds relevance. Do not stereotype audiences or make
unsupported assumptions about them.

## 10.5 Honest urgency

Use urgency only when a real constraint exists.

Appropriate examples include a scheduled event, a genuine enrollment
deadline, a limited number of service slots, or a time-bound offer.

Do not use fake countdown timers, invented scarcity, misleading "only a
few left" messages, or pressure tactics. For evergreen resources and
ordinary product pages, clarity and value are usually more appropriate
than urgency.

# 11. Design forms and opt-in pages with low friction

A form should request only the information needed for the next step.

-   Keep initial signup forms short.
-   Ask for name and email only when both are genuinely useful; email
    alone may be sufficient.
-   Explain what the visitor will receive and what happens after
    submission.
-   Use clear labels, validation, error messages, and success states.
-   Make privacy expectations accessible.
-   Avoid adding fields merely because the backend supports them.
-   Ask for additional information later when it is appropriate and
    justified.

For a focused opt-in page:

-   Give the page one primary conversion goal.
-   Remove navigation and unrelated links when they distract from that
    goal.
-   Use a headline that communicates the result or value, not just the
    file format.
-   Explain what is included and who it helps.
-   Show a genuine preview of the resource or offer.
-   Use a relevant, authentic image where it adds trust.
-   Keep the form easy to complete.
-   Maintain the same visual identity as the rest of the website.

A dedicated opt-in page can justifiably have less navigation than a
general website page. Do not remove navigation from the entire site
indiscriminately.

# 12. Treat the post-conversion experience as part of the website

Do not end the user journey at the submit button.

After signup, registration, booking, or purchase:

-   Confirm what happened.
-   Explain what happens next.
-   Deliver the promised resource or confirmation.
-   Provide relevant next steps.
-   Set expectations about timing and communication.
-   Offer a useful follow-on action without overwhelming the visitor.

For an email signup, the thank-you page should be more useful than a
generic "Thanks, check your inbox" message. It may introduce the
organization, explain how to access the resource, answer an immediate
question, or suggest a relevant next step.

Do not add an upsell or meeting invitation unless it is relevant to the
visitor's original intent.

# 13. Maintain a coherent visual system

Component libraries are implementation tools, not the design system
itself.

-   Customize default components to fit the product's visual identity.
-   Keep buttons, inputs, tables, dialogs, navigation, and cards
    consistent.
-   Avoid wrapping every piece of information in a card.
-   Use badges and pills sparingly.
-   Use borders and shadows to communicate grouping or hierarchy, not as
    decoration.
-   Reuse components where the interaction and meaning are genuinely
    shared.
-   Do not force unrelated content into a generic component.

Consistency should create recognition, not repetition. Components can
share tokens while page layouts remain appropriately varied.

# 14. Use authentic imagery and graphics

Prioritize:

1.  Actual product screenshots and demonstrations.
2.  Real photography relevant to the company, product, and audience.
3.  Original diagrams and illustrations.
4.  Carefully selected assets with a consistent art direction.

Avoid generic AI illustrations, random 3D objects, abstract blobs,
irrelevant stock photography, and fake interface screenshots.

Ensure assets have appropriate aspect ratios, crop behaviour,
resolution, and responsive treatment. Provide meaningful alt text for
informative images and empty alt text for purely decorative images.

Every visual asset should communicate something or reinforce the brand.

# 15. Refine spacing, hierarchy, and interaction

Visual hierarchy:

-   Establish one dominant focus per section.
-   Make primary information stronger than supporting information.
-   Use whitespace to separate ideas.
-   Keep paragraphs at comfortable reading widths.
-   Use deliberate heading sizes and line heights.
-   Prevent awkward wrapping and inconsistent alignment.
-   Let visual density change naturally across the page.

Interactions:

-   Define hover, active, focus, disabled, and loading states.
-   Use animation to communicate state changes or provide feedback.
-   Avoid excessive entrance animations and scroll-triggered effects.
-   Do not delay access to content with animation.
-   Ensure menus, dialogs, forms, and controls behave predictably.
-   Support keyboard navigation and visible focus.
-   Respect reduced-motion preferences.
-   Do not add interactions merely for novelty.

# 16. Responsive design is part of the design

Do not treat mobile responsiveness as a final CSS adjustment.

-   Design intentional mobile compositions.
-   Reconsider desktop layouts at smaller breakpoints.
-   Do not simply shrink desktop components.
-   Preserve readable typography and appropriate spacing.
-   Prevent horizontal overflow.
-   Ensure navigation and controls work with touch.
-   Maintain hierarchy across breakpoints.
-   Verify image crops, form layouts, and text wrapping.
-   Test real content lengths, not only ideal placeholder text.

# 17. Accessibility and usability

-   Use semantic HTML and appropriate landmarks.
-   Maintain sufficient text and control contrast.
-   Associate labels with form controls.
-   Provide keyboard access to interactive elements.
-   Use descriptive link and button labels.
-   Avoid communicating status through color alone.
-   Provide useful error and success messages.
-   Respect reduced-motion preferences.
-   Use appropriate heading order.
-   Ensure touch targets are usable.

A website is not polished if it looks good in a screenshot but is
difficult to use.

# 18. Mandatory design review

Before declaring the work complete, perform these checks.

## The substitution test

Could this website belong to another company if the logo and colors were
changed? If yes, make its content, imagery, layout, and product
demonstrations more specific.

## The repetition test

Do several consecutive sections use the same composition? If yes,
reconsider the structure.

## The decoration test

If gradients, shadows, illustrations, and animations were removed, would
the website still have a strong hierarchy? If not, improve the
underlying design.

## The authenticity test

Do images, copy, statistics, screenshots, testimonials, and logos
represent real information? Remove unsupported claims.

## The clarity test

Can a first-time visitor quickly understand what is offered, who it is
for, and what to do next?

## The credibility test

Does the page provide appropriate evidence and answer likely objections
without exaggeration?

## The conversion test

Is the primary action clear? Is there unnecessary friction? Does the
post-conversion experience deliver on the promise?

## The consistency test

Are typography, spacing, colors, radii, components, and interaction
states coherent?

## The restraint test

Can a decorative element, section, badge, animation, or card be removed
without losing useful information? Remove it if it serves no purpose.

## The responsive test

Verify the website at mobile, tablet, and desktop sizes.

# 19. Recommended implementation workflow

1.  Inspect the existing application and capture baseline screenshots.
2.  Identify the product, audience, user journeys, and page goals.
3.  Identify the five most damaging generic design patterns.
4.  Audit the homepage's first screen for clarity and relevance.
5.  Audit key conversion journeys, including forms and post-conversion
    pages.
6.  Establish or refine design tokens.
7.  Improve page hierarchy and layout compositions.
8.  Refine typography, spacing, imagery, and component treatments.
9.  Rewrite generic content using verified product information.
10. Improve forms, calls to action, trust evidence, and next steps.
11. Refine interactions, accessibility, and responsive behaviour.
12. Capture updated screenshots at the same viewport sizes as the
    baseline.
13. Compare before and after.
14. Run functionality, accessibility, responsive, and regression checks.
15. Report what changed, what was deliberately left unchanged, and any
    remaining limitations.

Do not perform arbitrary cosmetic changes to satisfy this directive.
Prioritize meaningful improvements over the number of changes made.

# 20. Definition of done

The website is ready for review when it:

-   Has a recognizable visual identity.
-   Feels specific to its product and audience.
-   Avoids repetitive, template-like compositions.
-   Communicates its value clearly in the first screen.
-   Uses intentional typography, spacing, and hierarchy.
-   Uses imagery that adds genuine context.
-   Contains authentic, specific content.
-   Establishes credibility using verifiable evidence.
-   Offers clear and appropriate user journeys.
-   Uses forms with proportionate friction.
-   Provides useful post-conversion experiences.
-   Has consistent components and interaction states.
-   Works across mobile, tablet, and desktop.
-   Meets basic accessibility expectations.
-   Preserves existing functionality.
-   Feels cohesive rather than like a collection of independently
    generated sections.

The final implementation must demonstrate design judgment, not merely
technical completion.

**When in doubt, choose clarity, specificity, consistency, credibility,
and restraint over decoration and novelty.**

------------------------------------------------------------------------

# Appendix A: Suggested independent visual-review agent prompt

You are reviewing a website for generic AI-generated design patterns and
weak user journeys. Do not assume the implementation is good because it
is technically correct.

Inspect the running website and its source. Review all important routes
at desktop and mobile sizes. Capture screenshots where possible.

Identify concrete issues under these categories:

1.  Generic visual patterns and lack of product identity.
2.  Repetitive page composition and weak hierarchy.
3.  Typography, spacing, color, and component inconsistency.
4.  Generic, unsupported, or repetitive copy.
5.  Irrelevant, synthetic, or misleading imagery.
6.  Weak credibility and missing evidence.
7.  Unclear value proposition or calls to action.
8.  Unnecessary form friction.
9.  Missing or weak post-conversion experiences.
10. Accessibility, responsive, and interaction defects.

For each finding, provide: - Page and component. - Specific observed
problem. - Why it harms usability, credibility, distinctiveness, or
conversion. - Recommended correction. - Priority: critical, high,
medium, or low.

Do not recommend subjective redesigns without explaining the user or
product problem they solve. Do not invent testimonials, statistics,
customer names, or capabilities.

Return a prioritized review. Do not modify code unless explicitly asked.

# Appendix B: Suggested refinement-agent prompt

Use the approved visual-review findings to refine the website.

Before changing code: - Inspect the affected components and their
dependencies. - Preserve existing business logic and API contracts. -
Reuse the established design tokens and component conventions. - Avoid
unrelated refactoring.

Implement the highest-priority findings first. Check the result at the
same viewport sizes as the baseline. Verify interactions, responsive
behaviour, and accessibility. Report completed findings and anything
that remains unresolved.

------------------------------------------------------------------------

# Source notes

This directive is an original synthesis and operational adaptation, not
a reproduction of Jennie Lakenan's downloadable guide.

The public [5 Simple Website Fixes
page](https://jennielakenan.com/5-simple-fixes/) describes guidance
around the homepage's opening section, the experience after signup,
consistent design choices, and offering a next step to visitors who are
not ready to sign up.

Additional conversion principles in this directive are informed by
Jennie Lakenan's article, [Create an Opt-In Page That
Converts](https://jennielakenan.com/opt-in-page-for-coaches/), which
discusses clarity, reciprocity, social proof, identity alignment, honest
urgency, focused opt-in pages, useful lead magnets, simple forms,
consistent branding, and thank-you experiences.

The anti-generic-design, implementation, accessibility, and agent
workflow sections are independent practical guidance added to make these
principles actionable in software-agent workflows.

Use the original sources for their full context: -
https://jennielakenan.com/5-simple-fixes/ -
https://jennielakenan.com/opt-in-page-for-coaches/
