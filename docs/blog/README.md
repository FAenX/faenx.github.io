# Content Strategy — LinkedIn + Medium Articles

Biweekly technical articles grounded in real work: Rusha, TierraViva, the Dremio OSS fork, and the contract-driven engineering protocol. Every claim traces to evidence in the repos or `data.ts`.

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

## SVG diagrams

Each article includes one inline SVG architecture diagram matching the site's earth/ochre palette:
- Dark bg `#0f1412`, accent `#d9a441`. Light bg `#f6f4ef`, accent `#8a5a12`.
- ChivoMono font, CSS variables, same visual style as the project diagrams in `data.ts`.

## Process

1. Pick the next topic from the backlog below.
2. Draft the full article in `docs/blog/drafts/YYYY-MM-DD-slug.md`.
3. Generate the SVG diagram as `docs/blog/drafts/YYYY-MM-DD-slug.svg`.
4. Run the revision checklist (9 points from `docs/writing.md`).
5. Produce a LinkedIn-ready version (shorter intro + link placeholder, same diagrams).
6. Review, copy-paste to LinkedIn and Medium, move the file to `docs/blog/published/`.

## Topic backlog

### 1. Platform Engineering — "Your Golden Path Is Only as Good as Its Exceptions"
- **Status:** Drafted
- **Thesis:** Golden-path templates fail when the exception path (the 5% case where the standard is wrong) is not documented. The NATS signing key story, expanded into a general principle.
- **Evidence:** Rusha-Corp golden-path templates, base images, contract-driven engineering protocol exception rules, the signing key example.
- **Diagram:** Standard secret flow (Vault -> ESO -> K8s Secret) vs. exception path (Vault API only), with the decision point.

### 2. Data Platform Engineering — "Why We Deleted Our Metrics Exporter"
- **Status:** Published
- **Date:** 2026-12-10
- **Thesis:** The Dremio KEDA exporter had a circular dependency: it counted running jobs to decide scaling, but with zero executors all jobs were pending, so it never scaled up. Direct gauge publishing fixes the root cause.
- **Evidence:** Rusha-Corp/dremio-oss (49 commits ahead), archived dremio-keda-exporter, ElasticResourceAllocator, QueueType single source of truth.
- **Diagram:** Circular dependency (exporter -> count jobs -> decide scaling -> no executors -> no jobs -> never scale) vs. replacement (coordinator -> Prometheus gauge -> autoscaler -> StatefulSet).

### 3. Agent Systems — "When to Not Use an Agent"
- **Status:** Pending
- **Thesis:** Product judgment in agent systems means recognizing when a deterministic workflow beats an agent. Agents earn their complexity only when the reasoning step is genuinely non-deterministic.
- **Evidence:** TierraViva agent orchestration with specialist routing, the "default to less model autonomy" principle, human-in-the-loop approval flows.
- **Diagram:** Decision tree: deterministic workflow vs. agent, with the criteria that push you toward each.

### 4. Applied Analytics — "3.7 Billion Records, One Question"
- **Status:** Pending
- **Thesis:** The GBIF occurrence-source analysis started as one question and required a specific pipeline architecture to answer at scale. The analytics that matters answers a real question.
- **Evidence:** tierravivaai/gbif_occurrence_source, 3.7B records.
- **Diagram:** Data flow from GBIF API through processing to the answer, showing scale at each stage.

### 5. Platform Engineering — "Eight Services, One Platform: How to Draw Service Boundaries"
- **Status:** Pending
- **Thesis:** The Rusha platform's eight services exist because each has a different failure mode and a different consumer. Split services by failure mode, not by feature.
- **Evidence:** Rusha-Corp org, the eight services (api, build, deploy, gate, scan, verify, pod-monitor, billing), event-driven orchestration.
- **Diagram:** The eight services with their boundaries, failure modes, and consumers.

### 6. Data Platform Engineering — "Two-Tier Executor Scaling: The Cold Start Problem Nobody Talks About"
- **Status:** Pending
- **Thesis:** Two-tier elastic scaling works until executors scale to zero and back. Cold-start guards, idle reset timers, and wall-clock backstops are the unglamorous engineering that makes scale-to-zero work.
- **Evidence:** dremio-oss fork, cold-start guard, idle-reset thread, 30-min threshold, 90-min wall-clock backstop.
- **Diagram:** Timeline showing scale-down, idle period, cold-start guard, and scale-up with timing constraints.

### 7. Agent Systems — "The Model Gateway Is Not a Load Balancer"
- **Status:** Pending
- **Thesis:** A model gateway's job is routing, pricing control, and interface compatibility, not round-robin distribution. Treating it like a load balancer leads to cost surprises and capability mismatches.
- **Evidence:** Rusha-CLients/llm-gateway, TierraViva model gateway interface.
- **Diagram:** Gateway routing logic: request -> capability matching -> model selection -> pricing check -> dispatch.

### 8. Applied Analytics — "The Cali Fund Allocation Model: Making Policy Computable"
- **Status:** Pending
- **Thesis:** The CBD AHTEG needed an allocation model that 142 Parties could inspect, test, and trust. Building it required translating policy into code with sensitivity tests and stewardship overlays.
- **Evidence:** tierravivaai/cali-fund-allocation-model, inverted-un-scale, 142 Parties in six bands.
- **Diagram:** Policy-to-code pipeline: CBD AHTEG requirements -> Inverted UN Scale -> six-band allocation -> sensitivity tests -> interactive overlays.

## Publication status

| # | Domain | Title | Status | Date |
|---|--------|-------|--------|------|
| 1 | Platform Engineering | Your Golden Path Is Only as Good as Its Exceptions | Drafted | 2026-12-08 |
| 2 | Data Platform Engineering | Why We Deleted Our Metrics Exporter | Published | 2026-12-10 |
| 3 | Agent Systems | When to Not Use an Agent | Pending | — |
| 4 | Applied Analytics | 3.7 Billion Records, One Question | Pending | — |
| 5 | Platform Engineering | Eight Services, One Platform | Pending | — |
| 6 | Data Platform Engineering | Two-Tier Executor Scaling | Pending | — |
| 7 | Agent Systems | The Model Gateway Is Not a Load Balancer | Pending | — |
| 8 | Applied Analytics | The Cali Fund Allocation Model | Pending | — |

## Rules

- Never invent claims, metrics, or experiences not in `data.ts` or confirmed by the owner.
- The unconfirmed metrics (78% adoption, 25+ services, 3 environments, P95 target) stay out.
- Tool names appear only as proper names (publication titles, certifications, Kubernetes/AWS as platform context).
- Describe skills, not tools.
