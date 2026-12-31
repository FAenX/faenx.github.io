# Content Strategy — LinkedIn + Medium Articles

Biweekly technical articles grounded in real work: Rusha, TierraViva, the Dremio OSS fork, and the contract-driven engineering protocol. Every claim traces to evidence in the repos or `data.ts`.

**Direction (owner, 2026-12-31):** new articles are guides by default and follow the style of the first guide, "Architecting Enterprise Sign-In and Authorization". Topics centre on architecture, infrastructure and enterprise systems, and the questions around them. These topics sit under the Platform Engineering domain unless the owner adds a domain.

Articles come in two kinds. A lesson follows `docs/article_contract.md` (a failure or decision from real work). A guide follows `docs/guide_contract.md` (a mechanism the owner built, explained so a reader can design it; frontmatter `kind: "guide"`). Both govern topic selection, structure, the revision pass, and diagrams. `docs/writing.md` governs voice. This README is the backlog and process index; where it overlaps those documents, they have precedence.

## Voice

First-person, experience-driven. Opens with a specific failure or decision, argues a clear thesis with real code and real architecture, takes a position, ends on the last useful point without recapping. The model is the "Stop Letting AI Architect Your Platform Into a Mess" article, not the explainer-style pieces.

## Writing rules (compressed from `docs/writing.md`)

- Opening states the stakes within 2-3 sentences.
- No sentence that could move unchanged into an article on a different subject.
- Every claim of importance carries a fact.
- Contrast constructions, groups of three, and signpost phrases are rare and deliberate.
- Varied sentence rhythm. At least one paragraph commits to a view.
- Ending adds something. It does not repeat.
- Every fact, number, and code example traces to the repos or `data.ts`.
- No invented metrics, experiences, or quotes.
- Reread the draft before finishing. Rewrite any sentence that could appear unchanged in a piece about a different subject.

## Article structure

1. **Opening** (2-3 sentences): The specific failure, decision, or moment. No throat-clearing.
2. **The problem**: What was broken or wrong, with a concrete example.
3. **The wrong approach**: What the standard or intuitive solution gets wrong. Why "correct in isolation, wrong in context" applies.
4. **What we did instead**: The actual approach, with enough detail to apply it.
5. **What went wrong later**: The second-order failure or tradeoff.
6. **The principle**: One or two sentences distilling the lesson. A statement someone could quote.

Length: 1500-2500 words.

## Diagrams

Each article includes one diagram that carries information the prose does not (a dependency, a timeline, a comparison). Diagrams follow the site standard in `docs/portfolio_contract.md` § Diagrams: one static architecture figure of the article's mechanism, built from a spec in `diagrams/arch/articles.mts`, rendered and gated by `npm run diagrams:arch`, and reviewed by the diagram-reviewer agent. The `diagram-pipeline` skill runs the whole sequence.

## Process

1. Pick the next topic from the backlog below.
2. Draft the full article in `docs/blog/drafts/YYYY-MM-DD-slug.md`.
3. Build the figure with the `diagram-pipeline` skill: a spec in `diagrams/arch/articles.mts`, rendered and gated with `npm run diagrams:arch` to `public/blog/diagrams/article-<short-name>.svg`.
4. Run the `article-revision` skill (the structure of the article's kind, in `docs/article_contract.md` or `docs/guide_contract.md`, and the nine-point checklist from `docs/writing.md`).
5. Publish the canonical version as `src/content/blog/<slug>.md`, with the figure linked as `![alt](/blog/diagrams/article-<short-name>.svg)`.
6. Run `npm run social` to render the article's link-preview card (`public/blog/social/<slug>.png`); the article page points at it through `og:image`, and a test fails if it is missing.
7. Produce the LinkedIn and Medium versions from the canonical file (same claims; the canonical URL is carried in cross-posts), then move the draft to `docs/blog/published/`.

## Topic backlog

The **Diagram** notes below record the idea each figure must carry. A figure is then built per `docs/portfolio_contract.md` § Article figures: the real parts of the mechanism, role names only, no product names.

### 1. Platform Engineering — "Your Golden Path Is Only as Good as Its Exceptions"
- **Status:** Published (2026-12-08)
- **Thesis:** Golden-path templates fail when the exception path (the rare case where the standard is wrong) is not documented. The NATS signing key story, expanded into a general principle.
- **Evidence:** Rusha-Corp golden-path templates, base images, contract-driven engineering protocol exception rules, the signing key example.
- **Diagram:** Standard secret flow (Vault -> ESO -> K8s Secret) vs. exception path (Vault API only), with the decision point.

### 2. Data Platform Engineering — "Why We Deleted Our Metrics Exporter"
- **Status:** Published
- **Date:** 2026-12-10
- **Thesis:** The Dremio KEDA exporter had a circular dependency: it counted running jobs to decide scaling, but with zero executors all jobs were pending, so it never scaled up. Direct gauge publishing fixes the root cause.
- **Evidence:** Rusha-Corp/dremio-oss (49 commits ahead), archived dremio-keda-exporter, ElasticResourceAllocator, QueueType single source of truth.
- **Diagram:** Circular dependency (exporter -> count jobs -> decide scaling -> no executors -> no jobs -> never scale) vs. replacement (coordinator -> Prometheus gauge -> autoscaler -> StatefulSet).

### 3. Platform Engineering — "Your Engineering Records Are a Production System"
- **Status:** Published
- **Date:** 2026-12-13
- **Thesis:** Process records rot like production data. The contract-engineering record sweep found five failure modes, none from carelessness, all from the world moving around correct-on-day-one records. The fix is the data-system architecture: validate on write, integrity data describing the present, identity on every row, data fixes separated from process changes, grooming as garbage collection.
- **Evidence:** Rusha-Corp/contract-engineering-skills, CENG-T036 correction sweep, the grooming-workflow design (PR #50), the five record failures in the article.
- **Diagram:** Documentation treatment (write, file, trust; rot found by collision) vs. production treatment (validate on write, doctor walk, grooming report, light maintenance lane), plus the row-level defenses strip.

### 4. Agent Systems — "When to Not Use an Agent"
- **Status:** Pending
- **Thesis:** Product judgment in agent systems means recognizing when a deterministic workflow beats an agent. Agents earn their complexity only when the reasoning step is genuinely non-deterministic.
- **Evidence:** TierraViva agent orchestration with specialist routing, the "default to less model autonomy" principle, human-in-the-loop approval flows.
- **Diagram:** Decision tree: deterministic workflow vs. agent, with the criteria that push you toward each.

### 5. Applied Analytics — "3.7 Billion Records, One Question"
- **Status:** Pending
- **Thesis:** The GBIF occurrence-source analysis started as one question and required a specific pipeline architecture to answer at scale. The analytics that matters answers a real question.
- **Evidence:** tierravivaai/gbif_occurrence_source, 3.7B records.
- **Diagram:** Data flow from GBIF API through processing to the answer, showing scale at each stage.

### 6. Platform Engineering — "Eight Services, One Platform: How to Draw Service Boundaries"
- **Status:** Pending
- **Thesis:** The Rusha platform's eight services exist because each has a different failure mode and a different consumer. Split services by failure mode, not by feature.
- **Evidence:** Rusha-Corp org, the eight services (api, build, deploy, gate, scan, verify, pod-monitor, billing), event-driven orchestration.
- **Diagram:** The eight services with their boundaries, failure modes, and consumers.

### 7. Data Platform Engineering — "Two-Tier Executor Scaling: The Cold Start Problem Nobody Talks About"
- **Status:** Pending
- **Thesis:** Two-tier elastic scaling works until executors scale to zero and back. Cold-start guards, idle reset timers, and wall-clock backstops are the unglamorous engineering that makes scale-to-zero work.
- **Evidence:** dremio-oss fork, cold-start guard, idle-reset thread, 30-min threshold, 90-min wall-clock backstop.
- **Diagram:** Timeline showing scale-down, idle period, cold-start guard, and scale-up with timing constraints.

### 8. Agent Systems — "The Model Gateway Is Not a Load Balancer"
- **Status:** Pending
- **Thesis:** A model gateway's job is routing, pricing control, and interface compatibility, not round-robin distribution. Treating it like a load balancer leads to cost surprises and capability mismatches.
- **Evidence:** Rusha-CLients/llm-gateway, TierraViva model gateway interface.
- **Diagram:** Gateway routing logic: request -> capability matching -> model selection -> pricing check -> dispatch.

### 9. Applied Analytics — "The Cali Fund Allocation Model: Making Policy Computable"
- **Status:** Pending
- **Thesis:** The CBD AHTEG needed an allocation model that 142 Parties could inspect, test, and trust. Building it required translating policy into code with sensitivity tests and stewardship overlays.
- **Evidence:** tierravivaai/cali-fund-allocation-model, inverted-un-scale, 142 Parties in six bands.
- **Diagram:** Policy-to-code pipeline: CBD AHTEG requirements -> Inverted UN Scale -> six-band allocation -> sensitivity tests -> interactive overlays.

## Candidate topics (added 2026-12-31)

Each candidate names the kernel the evidence map already supports and what
the owner still has to confirm before a draft starts. A candidate becomes a
draft only when the kernel question is answered with a specific failure,
decision, or second-order surprise. None of these should be written from
the topic alone.

### 10. Platform Engineering — "A Base Image Is a Dependency You Rebuild on a Schedule"
- **Kernel (documented):** Rusha's base images for Python and web services are vulnerability-scanned and rebuilt weekly, and the starter templates inherit them. Rusha-Corp/base-image-python, Rusha-Corp/base-image-react.
- **Teaches:** how to build a base-image pipeline (schedule, scan gate, tags), how consumers pin a channel instead of a digest, and how a template picks up a patched image without a commit.
- **Rejected alternative to confirm:** pinning a digest forever, or letting each service build from `latest`.
- **Second-order failure (owner):** what broke when a weekly rebuild changed underneath a consumer (a CVE fix that broke a dependency, a tag that moved too often), and the fix.
- **Diagram:** conveyor of weekly crates; one crate swapped, the consumer picks it up; contrast with a rusting pinned crate.

### 11. Platform Engineering — "Namespaces Are Not a Boundary: Network Policy as the Tenant Wall"
- **Kernel (documented):** Rusha enforces network policy and namespace isolation per tenant with per-project stateful workloads.
- **Teaches:** default-deny design, the exceptions every tenant needs (DNS, metrics, the vault sync), and how to test a policy rather than trust it.
- **Rejected alternative to confirm:** relying on namespaces and RBAC alone, or a service mesh before policy.
- **Second-order failure (owner):** a tenant workload that broke under default-deny and what it revealed.
- **Diagram:** apartment building metaphor: shared corridors are the default; each unit gets a door and a list of who may knock.

### 12. Agent Systems — "The Pod Spec That Keeps a Tool Call from Becoming a Cluster Problem"
- **Kernel (documented):** TierraViva enforces Kubernetes security contexts, RBAC-gated agent operations, and secrets audits on agent workloads; agent systems run on Kubernetes with event-driven autoscaling.
- **Teaches:** a pod spec for agent workers: no service-account token, read-only root filesystem, no privileged escalation, egress limited to the gateway, per-run timeouts.
- **Rejected alternative to confirm:** running agents with the platform's default service account.
- **Second-order failure (owner):** the case where the locked-down spec broke a legitimate tool call and how the blast-radius limit was set.
- **Diagram:** locked toolbox on a workbench; the worker gets one tool at a time through a slot.

### 13. Agent Systems — "Approval as a Queue, Not a Prompt"
- **Kernel (documented):** TierraViva's orchestration has human-in-the-loop approval flows for research, monitoring, and governance tasks, with retry budgets, timeouts, partial completion, and rollback as failure-handling capabilities.
- **Teaches:** modeling approval as durable state (pending, approved, rejected, expired), idempotent resume after approval, and what happens when the approver never answers.
- **Rejected alternative to confirm:** a blocking call to a chat message or a human prompt in the loop.
- **Second-order failure (owner):** an approval that arrived after the run had timed out or been retried.
- **Diagram:** a tray of envelopes waiting at a desk; the machine stops at the tray and resumes on the exact envelope.

### 14. Agent Systems — "Scaling Agent Workers on Queue Depth, Not CPU"
- **Kernel (documented):** Rusha-Corp/contract-engineering-skills and the LLM gateway packet (LLMGW-003) cover model routing and deployment; agent systems are operationalized with event-driven autoscaling and observability.
- **Teaches:** why CPU tells you nothing about an LLM-bound worker, scaling on queue length with bounded concurrency per pod, cold starts and connection warm-up, scaling to zero.
- **Rejected alternative to confirm:** CPU or memory utilization targets.
- **Second-order failure (owner):** a rate-limit or cold-start surprise at scale-up.
- **Diagram:** ticket queue at a counter; more queues open when the line grows, each clerk handles one customer at a time.

### 15. Applied Analytics — "Text-to-SQL Against a Modeled Layer, Not the Warehouse"
- **Kernel (documented):** the platform runs text-to-SQL and chart-generation assistants grounded in real data products, with modeled analytics layers.
- **Teaches:** exposing metrics and dimensions with definitions and owners to the model, a refusal path when the metric does not exist, and tests that compare the generated query against the modeled result.
- **Rejected alternative to confirm:** letting the model read raw table schemas.
- **Second-order failure (owner):** a confidently wrong answer and how the layer prevented or exposed it.
- **Diagram:** menu with named dishes versus a walk-in pantry; the waiter can only offer what is on the menu.

### 16. Data Platform Engineering — "Validation Is a Pipeline Stage, Not a Report"
- **Kernel (documented):** data quality validation is a pipeline concern at TierraViva, and was built into AI/ML pipelines at The Jitu (private client, no client details). Great Expectations is in the skills line.
- **Teaches:** where validation runs (ingest versus transform), what a failed row does (quarantine, fail, or pass with a flag), and how expectations are versioned with the pipeline.
- **Rejected alternative to confirm:** a nightly report someone reads the next morning.
- **Second-order failure (owner):** a validation rule that blocked good data or passed bad data, and how the rule was corrected.
- **Diagram:** luggage scanner at an airport belt; suspect bags go to a side bin and the belt keeps moving.

### 17. Architecture — "No Privileged Tenant: Running the Platform's Own Products as Tenants"
- **Kernel (documented):** Task Master (api, web, gateway) and the LLM gateway (an adoption test tenant) run on Rusha as tenants, with golden-path templates they inherit like any other tenant.
- **Teaches:** dogfooding as a validation method, and the rule that the platform team's own product gets no path a customer could not use.
- **Rejected alternative to confirm:** a separate internal deployment path for the platform team's own services.
- **Second-order failure (owner):** a time the platform team was tempted to (or did) give its own tenant a shortcut, and what it cost.
- **Diagram:** a ferry that carries its own crew's cars in the same lanes as everyone else's.

### 18. Platform Engineering — "When a Change Gets a Fast Track" (contract-driven engineering)
- **Kernel (documented):** CENG-T036 defined user-request intake, dependency triage, fast-track, and onboarding in the contract-engineering protocol.
- **Teaches:** a triage rule for what goes through full phases versus a fast track, and the record that a fast-tracked change still leaves.
- **Rejected alternative to confirm:** every change through the full packet lifecycle.
- **Second-order failure (owner):** a fast-tracked change that needed a full packet after the fact.
- **Diagram:** airport security with a priority lane and the standard lane, both ending at the same gate.


### 19. Platform Engineering — "Architecting Enterprise Sign-In and Authorization: Let the Customer's Identity System Vouch" (guide)
- **Status:** Published (2026-12-31). Canonical file: `src/content/blog/architecting-enterprise-sign-in-and-authorization.md`; draft moved to `published/`.
- **Kind:** Guide (`docs/guide_contract.md`, `kind: "guide"`), focused on architecture. The subject is the reader's design: the parties, the trust boundaries, the sequence, and where each authorization decision lives.
- **Topic:** Why an enterprise should sign in through the identity provider it already runs, how the parts fit (customer identity provider, platform identity broker, platform account, application session, application programming interface), and how authorization is "vended": the identity system issues short-lived tokens that carry the user's current roles, applications read permissions from each token instead of keeping a copy, and a change in an employee's role reaches the platform on the next sign-in or token refresh with no manual re-provisioning.
- **Evidence (private repositories; the article states the mechanism, not the repositories):** `tierravivaai/tierraviva-platform` enterprise onboarding script (provider configured from the customer's discovery document, PKCE, signature check against the customer's keys, forced re-sync of the identity on every sign-in, no stored provider token, routing on the customer's email domains, hidden from the public sign-in page), client configuration (roles and a platform user id in the token), client registration checks; `Rusha-Corp/rusha.dev` sign-in flow (state, nonce, ten-minute transaction, one algorithm, issuer allow-list per environment) and the identity service incident; `Rusha-Corp/task-master` permission model (grants read from each token, refuse unless a grant matches). OpenID Connect Core 1.0 for every statement about the standard, cited by section.
- **Still to confirm with the owner (as `[TODO(owner)]`):** (1) how a customer's own roles become platform permissions, since no mapping from the customer's roles is visible in the code; (2) whether a role removal must take effect before the next sign-in or refresh, and what the platform does about live sessions; (3) the token and session lifetimes in force; (4) which facts may be published.
- **Diagrams (two, the maximum for a guide):** `article-enterprise-sign-in.svg`, who vouches for what at sign-in (the employee, the customer's identity provider, the identity broker, the platform account, the application); and `article-role-change.svg`, the eight steps by which a role change at the customer reaches the application's decision.

### 20. Data Platform Engineering — "Adding One Column: Why a Schema Change Touches Nine Areas of a Data Platform" (guide)
- **Status:** Published (2026-12-31). Canonical file: `src/content/blog/adding-one-column-why-a-schema-change-touches-nine-areas.md`; draft copy moved to `published/`. Legend kinds kept by owner decision. Both figures pass the gate and the diagram-reviewer's passes (4/5 and 4.5/5; report in `build/diagram-review-report.md`). The editorial review (`build/article-review-one-column.md`) found the draft publishable after fixes; its findings were applied on 2026-12-31. Owner decision (2026-12-31): the query speed and cost check is removed from the delivery step and left to the rollout; the large-table rebuild is stated as a limit that always holds, not as an event. The statement that tests change for the column stays.
- **Kind:** Guide (`docs/guide_contract.md`, `kind: "guide"`), on architecture. The subject is the reader's design: what one new column touches, and the order in which the change is made safely.
- **Source of the topic:** The owner's request (2026-12-31) to decompose a cartoon titled "Adding One New Column": twenty-four tasks on the data engineer's side against one bubble on the stakeholder's side ("It's just simple code change, right?"). The cartoon is the prompt only. Its product names become skills (transformation code, warehouse cost), its "3 years" of backfill is not kept, and no claim in the article may rest on it.
- **Topic:** Why "one column" is a change to nine areas (source limits, tables, earlier rows, access rules, transformation code, tests and delivery, metadata and quality, consumers and exports, operations), what each area needs, why the order matters (impact and source checked and rollback plan written before any table is altered), and how to explain the scope to a stakeholder who expects a one-line change.
- **Decomposition used by the figures:** source rate limits -> source and its limits; schema change, staging table change, database migration -> tables altered; backfilling -> earlier rows; transformation refactor, version control conflicts -> transformation code; unit tests, test environment, delivery pipeline -> tests and delivery; metadata, lineage, documentation, quality rules -> metadata and quality; access controls -> access rules; warehouse cost, performance analysis, monitoring alerts, rollback plan -> operations; reverse exports, dependency check -> impact mapped and consumers updated; demo -> column shown.
- **Still to confirm with the owner, before drafting:** (1) answered (2026-12-31): the owner wrote the transformation models, and the platform record holds three-step column migrations with a backfill and a rollback, source rate limiting, reconciliation tests and a dashboard access registry. Owner direction for the piece: a general informative piece on data modeling that names no repository and does not mention the author's platform; "Where this comes from" is one sentence; (2) which system the article may describe in "Where this comes from", since the guide contract needs a line to a record and none exists for this topic yet; (3) the legend kinds on a general-practice figure (the builder has no kind for an activity); (4) which facts may be published.
- **Diagrams (two, the maximum for a guide):** `article-one-column-areas.svg`, the nine areas one column touches, in three bands (the data, the change, the running system); and `article-one-column-order.svg`, the twelve steps of a safe change in order.

## Publication status

| # | Domain | Title | Status | Date |
|---|--------|-------|--------|------|
| 1 | Platform Engineering | Your Golden Path Is Only as Good as Its Exceptions | Published | 2026-12-08 |
| 2 | Data Platform Engineering | Why We Deleted Our Metrics Exporter | Published | 2026-12-10 |
| 3 | Platform Engineering | Your Engineering Records Are a Production System | Published | 2026-12-13 |
| 4 | Agent Systems | When to Not Use an Agent | Pending | — |
| 5 | Applied Analytics | 3.7 Billion Records, One Question | Pending | — |
| 6 | Platform Engineering | Eight Services, One Platform | Pending | — |
| 7 | Data Platform Engineering | Two-Tier Executor Scaling | Pending | — |
| 8 | Agent Systems | The Model Gateway Is Not a Load Balancer | Pending | — |
| 9 | Applied Analytics | The Cali Fund Allocation Model | Pending | — |

## Rules

- Never invent claims, metrics, or experiences not in `data.ts` or confirmed by the owner.
- The unconfirmed metrics on the AGENTS.md ban list stay out.
- Tool names appear only as proper names (publication titles, certifications, Kubernetes/AWS as platform context).
- Describe skills, not tools.
