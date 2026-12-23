/**
 * Portfolio content for Emmanuel K. Davidson.
 *
 * Single source of truth for identity, experience, projects, skills,
 * education, and certifications. Consumed by the page components and
 * mirrored into SeoShell + JSON-LD.
 */



export const info = {
  name: "Emmanuel K. Davidson",
  about:
    "I build the internal platforms that product teams ship on. My work covers platform engineering, data platform engineering, agent systems, and applied analytics, with security architecture (zero-trust networking, hierarchical RBAC, secrets lifecycle management) running through all four.",
  title: "Platform Engineer & Architect",
  location: "Nairobi, Kenya",
  image: "/hero-silhouette.png",
  period: "7+ years",
  email: "kipronofb@gmail.com",
  linkedin: "https://www.linkedin.com/in/emmanuel-davidson/",
  medium: "https://medium.com/@emmanueldavidson",
  links: [
    {
      href: "https://github.com/FAenX",
      name: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/emmanuel-davidson/",
      name: "LinkedIn",
    },
    {
      href: "https://medium.com/@emmanueldavidson",
      name: "Medium",
    },
  ],
};

export interface ExperienceEntry {
  label: string;
  title: string;
  date: string;
  id: string;
  description: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    label: "One World Analytics",
    title: "Senior Software Engineer & Platform Architect",
    date: "August 2023 – Present",
    id: "one-world-analytics",
    description: [
      "TierraViva AI Platform — Lead architect for a biodiversity intelligence platform spanning data engineering, data modeling, analytics, agentic workflows, full-stack serving, and security.",
      "Agentic Workflows — Built production multi-agent orchestration with specialist routing, a compatible model gateway interface, and human-in-the-loop approval flows for research, monitoring, and governance tasks.",
      "Data Engineering — Architected ingest-to-serve pipelines with orchestration, distributed compute on transactional lakehouse storage, and a query-serving layer with two-tier elastic autoscaling.",
      "Data Modeling — Architected transformation layers and domain model infrastructure including the Cali Fund allocation model (Inverted UN Scale for the CBD AHTEG, 142 Parties in six bands) with interactive stewardship overlays and sensitivity tests.",
      "Analytics — Enabled GBIF occurrence-source analysis of 3.7B records, Glottolog × Ecoregions linguistic diversity mapping, and executive BI dashboards on the platform.",
      "Full-Stack Delivery — Built serving surfaces (APIs and web UIs) that expose data and agent capabilities to operators and decision-makers.",
      "Security — Enforced RBAC-gated agent operations, secrets audits, Kubernetes security contexts, and secrets-in-vault lifecycle management across all platform workloads.",
      "Cost & Infrastructure Efficiency — Cut compute cost by scaling query executors from zero based on published demand gauges, with resource rightsizing across coordinator and executor tiers.",
      "Full DevOps Ownership — Owned CI/CD pipelines, infrastructure automation, container registry management, production observability, and zero-downtime GitOps deployments.",
    ],
  },
  {
    label: "Rusha-Corp",
    title: "Founder & Platform Architect",
    date: "2022 – Present",
    id: "rusha-corp",
    description: [
      "Rusha Platform — Founded and architected a multi-tenant deployment platform for building, validating, deploying, and operating software on Kubernetes. Eight backend services handle the full delivery lifecycle from build through deploy to verification and billing.",
      "Platform Services — Designed and built eight services (api, build, deploy, gate, scan, verify, pod-monitor, billing) with strict service boundaries and event-driven orchestration.",
      "Golden-Path Templates — Built and maintain production-ready starter templates across data and web stacks, plus vulnerability-scanned, weekly-rebuilt base images for Python and web services.",
      "Task Master — Built a work-packet tracker for the contract-engineering protocol, deployed on Rusha as a tenant application with api, web, and gateway services.",
      "Elastic Scaling Exporter — Built a custom metrics exporter for elastic executor auto-scaling with two-tier executor groups and graceful scale-down.",
      "Contract-Driven Engineering — Authored the contract-driven engineering protocol for AI-assisted software development: phased delivery, evidence, deprecation, and dead-code removal.",
    ],
  },
  {
    label: "The Jitu",
    title: "Software Engineer III (Architecture & DevOps)",
    date: "June 2021 – June 2023",
    id: "the-jitu",
    description: [
      "Data Quality for AI Pipelines — Built data quality validation into private client AI/ML pipelines on AWS, improving reliability of downstream model training and inference.",
      "Architecture Ownership — Led design and implementation of data platforms and backend services, owning system architecture, technical direction, and cross-team alignment.",
      "DevOps & Operational Excellence — Built CI/CD pipelines, automated deployments, and production monitoring while operationalizing data quality pipelines for enterprise-grade reliability.",
      "Cloud-Native Systems — Developed and maintained cloud-based customer feedback platforms with BI integration for real-time analytics and executive reporting.",
      "Digital Transformation — Enabled data-driven decision-making across organizations through automated reporting, dashboard delivery, and BI integration with stakeholder-facing tools.",
    ],
  },
  {
    label: "Touch Inspiration",
    title: "Backend Developer",
    date: "March 2019 – May 2021",
    id: "touch-inspiration",
    description: [
      "Fintech Loan Processing Platform — Built a backend loan application and processing engine for SME financing, handling multi-stage approval workflows, risk scoring integration, and regulatory compliance.",
      "Legal Tech Platform — Developed backend systems for a patent management platform streamlining application workflows, document generation, and status tracking.",
      "DevOps Automation — Improved CI/CD workflows, release automation, and infrastructure monitoring for production systems using infrastructure as code and configuration automation.",
    ],
  },
];

interface Education {
  label: string;
  description: string;
  link: string;
  date: string;
  highlights?: string[];
}

export const education: Education[] = [
  {
    label: "University of Nairobi",
    description: "Post Graduate Diploma in Project Planning & Management",
    link: "",
    date: "2018 – 2019",
    highlights: [
      "Specialized in agile project management methodologies",
    ],
  },
  {
    label: "University of Eldoret",
    description: "BSc in Biochemistry",
    link: "",
    date: "2013 – 2016",
    highlights: [
      "Graduated with honors",
    ],
  },
];

/**
 * Canonical competency model: 4 domains of expertise, each with a curated
 * set of capability tags. This is the single source of truth for domain
 * labels and skill mapping, consumed by the expertise pages, the Person
 * page "Domains & Skills" card, and the markdown copies.
 *
 * Domain order is canonical and matches the front-page hero, the SiteNav
 * expertise links, and the SeoShell grouping order.
 */
export type DomainId =
  | "platform-engineering"
  | "data-platform-engineering"
  | "agent-systems"
  | "applied-analytics";

export interface Domain {
  id: DomainId;
  /** Canonical label used everywhere, e.g. "Data Platform Engineering". */
  label: string;
  /** Matches the existing expertise page route slug for deep-linking. */
  slug: string;
  /** One or two sentence domain definition. */
  summary: string;
  /** Transferable engineering capabilities, expressed as first-person ability statements. */
  abilities: string[];
  /** Capability tags for this domain, shown as chips on the homepage and person page. */
  skills: string[];
}

export const domains: Domain[] = [
  {
    id: "platform-engineering",
    label: "Platform Engineering",
    slug: "platform-systems",
    summary:
      "Platform systems that make software easier to ship and safer to run: service boundaries, release workflows, deployment controls, environment isolation, and operational guardrails.",
    abilities: [
      "Design multi-tenant platforms on Kubernetes with namespace isolation, secret management, and per-project stateful workloads",
      "Establish GitOps-driven delivery workflows with environment boundaries, drift detection, and zero-downtime rollouts",
      "Build golden-path templates and operational guardrails that teams inherit instead of rebuilding from scratch — platform-as-product thinking",
      "Design event-driven application architectures with real-time log streaming, webhook pipelines, and auth integration",
      "Implement in-cluster build systems and container registry strategies for portable, reproducible delivery",
      "Drive DORA metrics improvement: deployment frequency, lead time, change-failure rate, and MTTR across platform consumers",
    ],
    skills: [
      "GitOps delivery",
      "Multi-tenant isolation",
      "In-cluster builds",
      "Secrets lifecycle",
      "Identity and SSO",
      "Network policy",
      "Ingress and TLS automation",
      "Infrastructure as code",
      "CI/CD pipelines",
      "Full-stack platform UIs and APIs",
    ],
  },
  {
    id: "data-platform-engineering",
    label: "Data Platform Engineering",
    slug: "data-platforms",
    summary:
      "The layer that carries analytics from ingestion to delivery: orchestration, compute, metadata, warehouse layers, observability, and scaling controls working together as one production system.",
    abilities: [
      "Architect ingest-to-serve data pipelines with orchestration, compute, metadata, and warehouse layers as one production system",
      "Design elastic compute scaling strategies that preserve query performance under load while controlling cost",
      "Operationalize data quality validation as a core pipeline concern, not an afterthought",
      "Design GitOps-managed infrastructure for data stacks so platform and data delivery share one operating model",
      "Build analytics APIs and serving surfaces that expose data capability safely to products and operators",
    ],
    skills: [
      "Pipeline orchestration",
      "Distributed compute",
      "Lakehouse storage",
      "Data modeling",
      "Query serving",
      "Elastic autoscaling",
      "Data quality validation",
      "Analytics APIs",
    ],
  },
  {
    id: "agent-systems",
    label: "Agent Systems",
    slug: "agent-systems",
    summary:
      "Agent systems as production infrastructure that can be deployed, observed, governed, and improved: multi-agent orchestration, model gateways, runtime packaging, control surfaces, approval paths, and domain-specific workflows.",
    abilities: [
      "Design multi-agent orchestration with specialist routing, human-in-the-loop approval paths, and safety boundaries",
      "Build model gateway infrastructure with compatible and self-hosted model interfaces behind one control plane",
      "Operationalize agent systems on Kubernetes with event-driven autoscaling, observability, and outcome tracking",
      "Design domain-specific agent workflows that connect live data pipelines to reasoning and action",
      "Own evaluation: build eval suites, trace-driven debugging, and regression detection that prove agents got better",
      "Engineer failure handling: idempotency, retry budgets, timeouts, partial completion, rollback, and blast-radius limits on tool calls",
      "Exercise product judgment: recognize when a deterministic workflow beats an agent, and default to less model autonomy",
    ],
    skills: [
      "Multi-agent orchestration",
      "Specialist routing",
      "Model gateways",
      "Human-in-the-loop approvals",
      "Agent observability",
      "Event-driven scaling",
    ],
  },
  {
    id: "applied-analytics",
    label: "Applied Analytics",
    slug: "applied-analytics",
    summary:
      "Where the underlying platform becomes usable: dashboards for operators, APIs for products, assistants for exploration, and reporting surfaces that turn reliable data and AI systems into decisions people can act on.",
    abilities: [
      "Build interfaces that connect live data to operator workflows without adding latency or complexity",
      "Design text-to-SQL and chart-generation assistants grounded in real data products, not demos",
      "Create analytics APIs and product surfaces that expose data capability safely to downstream consumers",
      "Design executive reporting and BI surfaces that translate operational data into strategic insight",
      "Connect platform infrastructure to human decision-making through usable, reliable interfaces",
    ],
    skills: [
      "Dashboards and reporting",
      "Data visualization",
      "Executive BI",
      "Text-to-SQL assistants",
      "Modeled analytics layers",
    ],
  },
];

export const professionalSummary = {
  title: "Professional Summary",
  description:
    "I build the internal platforms that product teams ship on. My work covers platform engineering, data platform engineering, agent systems, and applied analytics, with security architecture running through all four.",
};

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  /** Credly badge id, when the cert has a verifiable Credly badge. */
  credlyBadgeId?: string;
  /** Issuer certificate id, when available. */
  certificateId?: string;
  /** Expiry date as a human string, when the cert expires. */
  expires?: string;
}

export const certifications: Certification[] = [
  {
    title: "AWS Certified Solutions Architect (Associate)",
    issuer: "Amazon Web Services",
    date: "2022",
    description:
      "Professional certification for designing distributed systems and cloud-native architectures on AWS.",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    date: "2022",
    description:
      "Professional certificate covering the full data analysis lifecycle — from data cleaning and visualization to stakeholder reporting.",
  },
  {
    title: "KCNA: Kubernetes and Cloud Native Associate",
    issuer: "The Linux Foundation",
    date: "May 2026",
    description:
      "Foundational certification covering Kubernetes architecture, the cloud-native landscape (storage, networking, GitOps, service mesh), and cloud-native security principles.",
    credlyBadgeId: "8c88fa2d-8bb9-4a6b-861e-0851f62cf0d7",
    certificateId: "LF-urra1y7iek",
    expires: "May 2028",
  },
];

export interface Publication {
  title: string;
  description: string;
  url: string;
  /** Publication date in YYYY-MM-DD format, when known. Used for sorting newest-first. */
  date?: string;
}

export const publications: Publication[] = [
  {
    title: "Your Engineering Records Are a Production System",
    description:
      "Process records rot like production data: locks pinned to dead refs, evidence referenced by paths nobody resolves, ownership recorded as a bare string. They need the same architecture: validation, integrity, identity, and garbage collection.",
    url: "https://faenx.github.io/blog/your-engineering-records-are-a-production-system/",
    date: "2026-12-13",
  },
  {
    title: "Why We Deleted Our Metrics Exporter",
    description:
      "A KEDA-based metrics exporter counted running jobs to decide scaling. With zero executors, all jobs were pending. The fix was deleting the exporter.",
    url: "https://faenx.github.io/blog/why-we-deleted-our-metrics-exporter/",
    date: "2026-12-10",
  },
  {
    title: "Your Golden Path Is Only as Good as Its Exceptions",
    description:
      "Golden-path templates handle 95% of secrets correctly. The 5% case, where the standard is dangerous, needs a documented exception, not a new tool.",
    url: "https://faenx.github.io/blog/your-golden-path-is-only-as-good-as-its-exceptions/",
    date: "2026-12-08",
  },
  {
    title: "Demystifying Kubernetes Installation: A Comprehensive Guide for Beginners",
    description:
      "Practical guide to Kubernetes installation, cluster setup, and foundational concepts for engineers getting started with container orchestration.",
    url: "https://medium.com/@emmanueldavidson/demystifying-kubernetes-installation-a-comprehensive-guide-for-beginners-a3a1301615f9",
  },
  {
    title: "Kubernetes Networking Solutions",
    description:
      "Comparison of Kubernetes networking solutions (Cilium, Calico, Flannel) and guidance on choosing the right CNI for production clusters.",
    url: "https://medium.com/@emmanueldavidson/kubernetes-networking-solutions-8c7b43c70b5a",
  },
  {
    title: "Building a Robust Data Engineering Infrastructure with Spark, Hive, and Delta Lake",
    description:
      "End-to-end guide to building a data engineering platform with Apache Spark, Hive, and Delta Lake, deployable via Ansible.",
    url: "https://medium.com/@emmanueldavidson/building-a-robust-data-engineering-infrastructure-with-apache-spark-apache-hive-and-delta-lake-6f8756fbe57b",
  },
  {
    title: "Deploying Multiple AI-Powered Research Agents",
    description:
      "Architecture and deployment patterns for multi-agent research systems with task distribution, retrieval, and analysis workflows.",
    url: "https://medium.com/@emmanueldavidson/deploying-multiple-ai-powered-research-agents-4fda32170fbc",
  },
  {
    title: "A Developer's Guide to Structuring RESTful APIs for Hierarchical Data",
    description:
      "Design patterns for nested-resource APIs, pagination, and filtering in domain models with complex hierarchies.",
    url: "https://medium.com/@emmanueldavidson/a-developers-guide-to-structuring-restful-apis-for-hierarchical-data-relationships-c4ceeeea001b",
  },
  {
    title: "Building Your Own Data Warehouse from Scratch with Delta Lake",
    description:
      "Walkthrough of modern data warehousing with Delta Lake, covering table design, time travel, and schema evolution.",
    url: "https://medium.com/@emmanueldavidson/building-your-own-data-warehouse-from-scratch-with-delta-lake-ffe48743fb48",
  },
  {
    title: "Designing a Scalable UI System: A Journey from Scratch",
    description:
      "Frontend architecture for scalable UIs — error recovery, data loading coordination, and design system foundations.",
    url: "https://medium.com/@emmanueldavidson/designing-a-scalable-ui-system-a-journey-from-scratch-dd46069e8e0c",
  },
  {
    title: "Introduction to Terraform and GCP Autopilot Clusters",
    description:
      "Infrastructure-as-code guide for provisioning GKE Autopilot clusters with Terraform, covering module design and state management.",
    url: "https://medium.com/@emmanueldavidson/introduction-to-terraform-and-gcp-autopilot-clusters-54d4086e1d0d",
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Capability tags shown as chips on the project page (3-5 per project, no tool names). */
  capabilities: string[];
  githubUrl?: string;
  liveUrl?: string;
  metric?: string;
  year?: string;
  /** Short SEO-friendly summary for meta description (max 160 chars). Falls back to description if not set. */
  metaDescription?: string;
  /** Case study: the problem the project solves. */
  problem?: string;
  /** Case study: the architect's role. */
  role?: string;
  /** Case study: the technical approach. */
  approach?: string;
  /** Case study: concrete outcomes. */
  projectOutcomes?: string[];
  /** Inline SVG markup for an architecture diagram. */
  diagram?: string;
}

/**
 * Portfolio projects. Categories: Platform / Data.
 * Described by capability, not tech stack — tools are implementation details.
 */
export const projects: Project[] = [
  {
    id: "rusha",
    title: "Rusha",
    category: "Platform",
    description:
      "Rusha-Corp (founder) — a multi-tenant deployment platform for building, validating, deploying, and operating software on Kubernetes. Eight backend services handle the full delivery lifecycle from build through deploy to verification and billing. The platform runs its own products as tenants, including Task Master (work-packet tracker for the contract-engineering protocol) and an LLM gateway (adoption test tenant via Rusha-CLients). Golden-path starter templates, base images, and a forked data query engine with two-tier elastic executor scaling are published in the Rusha-Corp org.",
    capabilities: [
      "Multi-tenant platform design",
      "GitOps delivery",
      "CI/CD pipelines",
      "Kubernetes operations",
      "Golden-path templates",
      "Secrets management",
    ],
    githubUrl: "https://github.com/Rusha-Corp",
    liveUrl: "https://landing.rusha.dev",
    metaDescription: "Rusha-Corp: multi-tenant Kubernetes deployment platform with eight services, golden-path templates, and Task Master as a platform tenant.",
    year: "2022 – Present",
    problem: "Application teams deploying to Kubernetes faced a steep learning curve: packaging, configuring CI/CD, managing secrets, setting up ingress, and establishing rollout safety. Each team rebuilt the same delivery plumbing from scratch, leading to inconsistent standards and slow onboarding.",
    role: "Founder, sole architect and developer. Designed the platform architecture, built all eight service layers, the API and UI, and the golden-path templates.",
    approach: "A multi-tenant deployment platform on Kubernetes with eight backend services handling build, deploy, gate, scan, verify, pod-monitor, and billing. GitOps delivery with drift detection and zero-downtime rollouts, in-cluster image builds, golden-path templates that teams inherit, and event-driven orchestration with real-time log streaming. Secrets are managed through a vault with secret-sync to Kubernetes. Identity and SSO handle authentication. Network policy enforcement, ingress, and TLS automation are built in. Task Master (work-packet tracker for contract engineering) and an LLM gateway run as platform tenants.",
    projectOutcomes: [
      "Teams deploy through golden-path templates instead of rebuilding delivery plumbing",
      "GitOps provides drift detection and zero-downtime rollouts across environments",
      "In-cluster builds produce portable, reproducible container images",
      "Multi-tenant isolation with namespace boundaries and per-project stateful workloads",
      "Task Master and the LLM gateway deployed as Rusha tenants, proving the platform hosts real products",
    ],
    diagram: `<svg viewBox="0 0 760 520" role="img" aria-label="Rusha architecture: multi-tenant Kubernetes deployment platform with CI/CD pipeline, platform services, and tenant applications" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:760px;height:auto"><style>.tier{fill:var(--bg-alt);stroke:var(--hairline);stroke-width:1;rx:10}.tlabel{fill:var(--text-faint);font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:0.1em}.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1.5;rx:8}.wide{fill:var(--card-bg);stroke:var(--accent);stroke-width:1.5;rx:8}.txt{fill:var(--text);font-family:var(--font-mono);font-size:12px;text-anchor:middle;font-weight:600}.sub{fill:var(--text-muted);font-family:var(--font-mono);font-size:10px;text-anchor:middle}.arrow{stroke:var(--text-dim);stroke-width:1.5;fill:none;marker-end:url(#ra)}</style><defs><marker id="ra" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="var(--text-dim)"/></marker></defs><rect class="tier" x="20" y="20" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="42">CI/CD Pipeline</text><rect class="box" x="80" y="56" width="160" height="44"/><text class="txt" x="160" y="76">Source Control</text><text class="sub" x="160" y="92">Git repositories</text><rect class="box" x="300" y="56" width="160" height="44"/><text class="txt" x="380" y="76">Build and CI</text><text class="sub" x="380" y="92">In-cluster image builds</text><rect class="box" x="520" y="56" width="160" height="44"/><text class="txt" x="600" y="76">Registry and GitOps</text><text class="sub" x="600" y="92">Drift detection</text><line class="arrow" x1="240" y1="78" x2="300" y2="78"/><line class="arrow" x1="460" y1="78" x2="520" y2="78"/><line class="arrow" x1="600" y1="100" x2="600" y2="140"/><rect class="tier" x="20" y="140" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="162">Platform Control Plane</text><rect class="box" x="80" y="176" width="160" height="44"/><text class="txt" x="160" y="196">Platform API</text><text class="sub" x="160" y="212">Templates · Guardrails</text><rect class="box" x="300" y="176" width="160" height="44"/><text class="txt" x="380" y="196">Identity and SSO</text><text class="sub" x="380" y="212">OIDC authentication</text><rect class="box" x="520" y="176" width="160" height="44"/><text class="txt" x="600" y="196">Secrets Vault</text><text class="sub" x="600" y="212">Secret-sync to K8s</text><line class="arrow" x1="160" y1="220" x2="160" y2="260"/><line class="arrow" x1="380" y1="220" x2="380" y2="260"/><line class="arrow" x1="600" y1="220" x2="600" y2="260"/><rect class="tier" x="20" y="260" width="720" height="100" rx="10"/><text class="tlabel" x="40" y="282">Kubernetes Cluster</text><rect class="wide" x="60" y="296" width="640" height="52"/><text class="txt" x="380" y="318">Multi-tenant Kubernetes</text><text class="sub" x="380" y="336">Network policy · Ingress · TLS · 8 services</text><line class="arrow" x1="380" y1="360" x2="380" y2="400"/><rect class="tier" x="20" y="400" width="720" height="100" rx="10"/><text class="tlabel" x="40" y="422">Tenant Applications</text><rect class="box" x="140" y="436" width="200" height="48"/><text class="txt" x="240" y="457">Task Master</text><text class="sub" x="240" y="473">Work-packet tracker tenant</text><rect class="box" x="420" y="436" width="200" height="48"/><text class="txt" x="520" y="457">LLM Gateway</text><text class="sub" x="520" y="473">Adoption test tenant</text></svg>`,
  },
  {
    id: "tierraviva",
    title: "TierraViva AI",
    category: "Data",
    description:
      "One World Analytics — a biodiversity intelligence platform spanning six capability areas: agentic workflows, data engineering, data modeling, analytics, full-stack serving, and security. Ingests and mines policy, biodiversity, patent, and research data, processes it through cloud-native infrastructure with two-tier executor auto-scaling, serves it through APIs and web interfaces, and runs its own agents for analysis, navigation, reporting, and decision support. Public repos in the tierravivaai org, colleague-authored on this platform, include the Cali Fund allocation model, GBIF occurrence-source analysis, and linguistic diversity mapping.",
    capabilities: [
      "Data pipeline orchestration",
      "Distributed compute",
      "Lakehouse storage",
      "Multi-agent orchestration",
      "Allocation modeling",
      "Data quality validation",
    ],
    githubUrl: "https://github.com/tierravivaai",
    liveUrl: "https://platform.tierraviva.ai/",
    metric: "From ingestion and mining to serving and agent consumption on one platform",
    metaDescription: "Biodiversity intelligence platform: data engineering, modeling, analytics, agentic workflows, full-stack serving, and security on one system.",
    year: "2023 – Present",
    problem: "Biodiversity policy, patent, and research data is scattered across sources, hard to query at scale, and disconnected from the decision-makers who need it. Analysts need a single platform that ingests, mines, models, serves, and reasons over this data.",
    role: "Lead architect. Owned architecture, implementation, DevOps, and production operations across all six capability areas.",
    approach: "Data engineering: orchestrated ingest and mining pipelines, distributed processing on transactional lakehouse storage, and a query-serving layer with two-tier elastic autoscaling. Data modeling: transformation layers plus domain model infrastructure including the Cali Fund allocation model (Inverted UN Scale for the CBD AHTEG, 142 Parties in six bands) with interactive stewardship overlays and sensitivity tests. Analytics: GBIF occurrence-source analysis of 3.7B records, Glottolog × Ecoregions linguistic diversity mapping, and BI dashboards running on the platform's data pipeline. Agentic workflows: multi-agent orchestration with specialist routing, a compatible model gateway interface, and human-in-the-loop approval flows. Full-stack serving: APIs and web UIs. Security: RBAC-gated agent operations, Kubernetes security contexts, and secrets-in-vault lifecycle management. All infrastructure runs on AWS with GitOps delivery.",
    projectOutcomes: [
      "Query executors scale to zero when idle, so infrastructure cost tracks actual query load instead of provisioned capacity",
      "Two-tier executor auto-scaling with graceful scale-down controls cost while maintaining query latency",
      "Data quality validation as a pipeline concern",
      "Cali Fund allocation model, built on the platform's transformation layers, published and used in CBD AHTEG allocation methodology",
      "GBIF 3.7B-record occurrence analysis and Glottolog linguistic diversity mapping, running on the platform's data pipeline, published as public repos",
      "Agent systems running in production behind approval, RBAC, and observability layers",
    ],
    diagram: `<svg viewBox="0 0 760 560" role="img" aria-label="TierraViva architecture: biodiversity intelligence platform with data pipeline, agent system, serving layer, and public models on AWS Kubernetes" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:760px;height:auto"><style>.tier{fill:var(--bg-alt);stroke:var(--hairline);stroke-width:1;rx:10}.tlabel{fill:var(--text-faint);font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:0.1em}.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1.5;rx:8}.wide{fill:var(--card-bg);stroke:var(--accent);stroke-width:1.5;rx:8}.txt{fill:var(--text);font-family:var(--font-mono);font-size:12px;text-anchor:middle;font-weight:600}.sub{fill:var(--text-muted);font-family:var(--font-mono);font-size:10px;text-anchor:middle}.arrow{stroke:var(--text-dim);stroke-width:1.5;fill:none;marker-end:url(#ta)}</style><defs><marker id="ta" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="var(--text-dim)"/></marker></defs><rect class="tier" x="20" y="20" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="42">Data Pipeline</text><rect class="box" x="60" y="56" width="180" height="44"/><text class="txt" x="150" y="76">Data Sources</text><text class="sub" x="150" y="92">Policy · biodiversity</text><rect class="box" x="290" y="56" width="180" height="44"/><text class="txt" x="380" y="76">Orchestration</text><text class="sub" x="380" y="92">Pipeline scheduling</text><rect class="box" x="520" y="56" width="180" height="44"/><text class="txt" x="610" y="76">Distributed Compute</text><text class="sub" x="610" y="92">Elastic autoscaling</text><line class="arrow" x1="240" y1="78" x2="290" y2="78"/><line class="arrow" x1="470" y1="78" x2="520" y2="78"/><line class="arrow" x1="610" y1="100" x2="610" y2="140"/><rect class="tier" x="20" y="140" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="162">Storage and Modeling</text><rect class="box" x="120" y="176" width="200" height="44"/><text class="txt" x="220" y="196">Lakehouse Storage</text><text class="sub" x="220" y="212">Transactional tables</text><rect class="box" x="440" y="176" width="200" height="44"/><text class="txt" x="540" y="196">Data Modeling</text><text class="sub" x="540" y="212">Domain models · Transforms</text><line class="arrow" x1="320" y1="198" x2="440" y2="198"/><line class="arrow" x1="220" y1="220" x2="220" y2="260"/><line class="arrow" x1="540" y1="220" x2="540" y2="260"/><rect class="tier" x="20" y="260" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="282">Agent System</text><rect class="box" x="60" y="296" width="180" height="44"/><text class="txt" x="150" y="316">Model Gateway</text><text class="sub" x="150" y="332">Compatible interface</text><rect class="box" x="290" y="296" width="180" height="44"/><text class="txt" x="380" y="316">Agent Runtime</text><text class="sub" x="380" y="332">Multi-agent orchestration</text><rect class="box" x="520" y="296" width="180" height="44"/><text class="txt" x="610" y="316">Human Approvals</text><text class="sub" x="610" y="332">Approval workflows</text><line class="arrow" x1="240" y1="318" x2="290" y2="318"/><line class="arrow" x1="470" y1="318" x2="520" y2="318"/><line class="arrow" x1="380" y1="340" x2="380" y2="380"/><rect class="tier" x="20" y="380" width="720" height="90" rx="10"/><text class="tlabel" x="40" y="402">Serving and Infrastructure</text><rect class="box" x="120" y="416" width="200" height="44"/><text class="txt" x="220" y="436">Serving APIs and Web UI</text><text class="sub" x="220" y="452">Full-stack surfaces</text><rect class="wide" x="360" y="416" width="340" height="44"/><text class="txt" x="530" y="436">AWS Kubernetes</text><text class="sub" x="530" y="452">GitOps · RBAC · Security contexts</text><line class="arrow" x1="380" y1="460" x2="380" y2="500"/><rect class="tier" x="20" y="500" width="720" height="40" rx="10"/><text class="tlabel" x="40" y="522">Public Models</text><rect class="box" x="60" y="506" width="200" height="28"/><text class="txt" x="160" y="524">Cali Fund Model</text><rect class="box" x="290" y="506" width="200" height="28"/><text class="txt" x="390" y="524">GBIF 3.7B records</text><rect class="box" x="520" y="506" width="200" height="28"/><text class="txt" x="620" y="524">Glottolog mapping</text></svg>`,
  },
  {
    id: "dremio-oss-fork",
    title: "Dremio OSS Fork",
    category: "Data",
    description:
      "Rusha-Corp — a fork of an open-source data lakehouse query engine with two-tier elastic executor scaling added. The coordinator publishes desired executor counts as Prometheus gauges via in-process metrics; an event-driven autoscaler reads those gauges and scales executor StatefulSets from zero. The previous sidecar metrics exporter was removed after it created a circular dependency: it counted running jobs to decide whether to keep executors alive, but with zero executors all jobs were pending, so it never scaled up. The fork replaces that with direct gauge publishing from the coordinator. 49 commits ahead of upstream, with Kubernetes manifests, custom container images, and production deployment on a k3s cluster.",
    capabilities: [
      "Elastic executor scaling",
      "Two-tier query routing",
      "Scale-to-zero autoscaling",
      "Prometheus metrics publishing",
      "Kubernetes StatefulSet management",
    ],
    githubUrl: "https://github.com/Rusha-Corp/dremio-oss",
    metaDescription: "Forked data lakehouse query engine with two-tier elastic executor scaling, direct Prometheus gauge publishing, and scale-to-zero on Kubernetes.",
    year: "2026",
    problem: "The upstream query engine had no elastic executor scaling. A single executor tier meant either wasting resources on small interactive queries or running out of memory on large analytics workloads. The only autoscaling option was a sidecar exporter that counted running jobs, but with zero executors all jobs were pending, so the exporter never triggered scale-up.",
    role: "Sole engineer. Modified the Java resource allocator, admission calculator, and executor selector. Wrote all Kubernetes manifests, the Dockerfile, and deployment scripts. Built and pushed custom container images to the registry.",
    approach: "The ElasticResourceAllocator classifies each query as small or large using queue name as the primary signal and plan cost as a secondary fallback. QueueType is the single source of truth: the scaling logic and the downstream tag filter both read the same overridden classification, so they always agree on the tier. For each tier, the coordinator publishes elastic_desired_small or elastic_desired_large as a Prometheus gauge via Micrometer in-process. An event-driven autoscaler reads those gauges with native Prometheus triggers and scales the corresponding StatefulSet. A guard trigger keeps executors alive while jobs are active, even during the idle-reset window. Scale-down is handled by a background idle-reset thread that resets the gauges to zero after 30 minutes of inactivity. A cold-start guard suppresses the countdown during executor startup, when no jobs are registered yet. A wall-clock backstop force-resets after 90 minutes if gauges are stuck non-zero with no active jobs. Large queries fail fast when no large-tagged executors are available instead of falling back to small executors and risking OOM. The previous sidecar exporter, the Kubernetes API client dependency, and the ResourcePlatform abstraction were all deleted. Read-only RBAC is all that remains.",
    projectOutcomes: [
      "Both executor tiers scale to zero when idle, eliminating idle compute cost",
      "Sidecar exporter replaced by direct gauge publishing, removing the circular dependency that prevented scale-up",
      "QueueType as single source of truth for tier routing, fixing OOM from large queries landing on small executors",
      "Cold-start guard prevents premature idle-reset during executor startup",
      "Fail-fast for large queries on small executors instead of silent OOM",
      "30-minute idle reset with 90-minute wall-clock backstop for stuck gauges",
    ],
    diagram: `<svg viewBox="0 0 760 480" role="img" aria-label="Elastic scaling architecture: query engine coordinator publishes Prometheus gauges, autoscaler reads them and scales executor StatefulSets for small and large tiers" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:760px;height:auto"><style>.tier{fill:var(--bg-alt);stroke:var(--hairline);stroke-width:1;rx:10}.tlabel{fill:var(--text-faint);font-family:var(--font-mono);font-size:10px;text-transform:uppercase;letter-spacing:0.1em}.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1.5;rx:8}.txt{fill:var(--text);font-family:var(--font-mono);font-size:12px;text-anchor:middle;font-weight:600}.sub{fill:var(--text-muted);font-family:var(--font-mono);font-size:10px;text-anchor:middle}.arrow{stroke:var(--text-dim);stroke-width:1.5;fill:none;marker-end:url(#da)}</style><defs><marker id="da" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="var(--text-dim)"/></marker></defs><rect class="tier" x="20" y="20" width="720" height="110" rx="10"/><text class="tlabel" x="40" y="42">Query Engine Coordinator</text><rect class="box" x="60" y="56" width="200" height="56"/><text class="txt" x="160" y="80">Resource Allocator</text><text class="sub" x="160" y="96">Queue classification</text><rect class="box" x="300" y="56" width="200" height="56"/><text class="txt" x="400" y="80">Desired Count Gauges</text><text class="sub" x="400" y="96">elastic_desired_small/large</text><rect class="box" x="540" y="56" width="160" height="56"/><text class="txt" x="620" y="80">Idle Reset Thread</text><text class="sub" x="620" y="96">30-min threshold</text><line class="arrow" x1="260" y1="84" x2="300" y2="84"/><line class="arrow" x1="500" y1="84" x2="540" y2="84"/><line class="arrow" x1="400" y1="112" x2="400" y2="150"/><rect class="tier" x="20" y="150" width="720" height="80" rx="10"/><text class="tlabel" x="40" y="172">Metrics and Autoscaling</text><rect class="box" x="120" y="186" width="220" height="40"/><text class="txt" x="230" y="210">Prometheus Scrape</text><rect class="box" x="420" y="186" width="220" height="40"/><text class="txt" x="530" y="210">Event-Driven Autoscaler</text><line class="arrow" x1="340" y1="206" x2="420" y2="206"/><line class="arrow" x1="530" y1="226" x2="530" y2="266"/><line class="arrow" x1="230" y1="226" x2="230" y2="266"/><rect class="tier" x="20" y="266" width="720" height="100" rx="10"/><text class="tlabel" x="40" y="288">Executor StatefulSets</text><rect class="box" x="80" y="302" width="280" height="52"/><text class="txt" x="220" y="324">Small Executor Pool</text><text class="sub" x="220" y="340">Interactive queries · 4GB heap</text><rect class="box" x="400" y="302" width="280" height="52"/><text class="txt" x="540" y="324">Large Executor Pool</text><text class="sub" x="540" y="340">Analytics/ETL · 20GB heap</text><rect class="tier" x="20" y="386" width="720" height="70" rx="10"/><text class="tlabel" x="40" y="408">Removed Components</text><rect class="box" x="80" y="422" width="180" height="26"/><text class="txt" x="170" y="440">Sidecar Exporter</text><rect class="box" x="290" y="422" width="180" height="26"/><text class="txt" x="380" y="440">Kubernetes API Client</text><rect class="box" x="500" y="422" width="180" height="26"/><text class="txt" x="590" y="440">ResourcePlatform Abstraction</text></svg>`,
  },
  {
    id: "task-master",
    title: "Task Master",
    category: "Platform",
    description:
      "Rusha-Corp — a work-packet tracker for the contract-driven engineering protocol. Deployed on Rusha as a tenant application with api, web, and gateway services. The protocol defines phased delivery with evidence: spec, implementation, verification, and handoff. Task Master tracks work packets through those phases, recording decisions, specs, and commit references. The protocol itself is published as an open-source repository with templates and guidelines for AI-assisted software development.",
    capabilities: [
      "Work-packet tracking",
      "Contract-driven delivery",
      "Phased engineering workflow",
      "Tenant application design",
      "API and web services",
    ],
    githubUrl: "https://github.com/Rusha-Corp/contract-engineering-skills",
    metaDescription: "Work-packet tracker for contract-driven engineering, deployed as a Rusha platform tenant with phased delivery and evidence tracking.",
    year: "2022 – Present",
    problem: "AI-assisted software development needs structure to produce reviewable, evidence-backed work. Without a protocol, work becomes opaque: no clear phases, no decision trail, no way to verify that what was requested was actually delivered.",
    role: "Founder and developer. Designed the work-packet model, built the api, web, and gateway services, and deployed the application as a Rusha tenant.",
    approach: "Task Master runs as a three-service tenant on the Rusha platform: an api service for work-packet CRUD and state transitions, a web service for the operator interface, and a gateway service for routing. Each work packet moves through defined phases (spec, implementation, verification, handoff) with decision records, spec files, and commit references attached. The contract-driven engineering protocol is published separately as open-source templates and guidelines, so the protocol is usable independently of the tracker.",
    projectOutcomes: [
      "Work-packet tracking integrated with the contract-engineering protocol",
      "Deployed as a Rusha tenant with api, web, and gateway services, proving the platform hosts real products",
      "Phased delivery with evidence: decisions, specs, and commits recorded per packet",
      "Protocol published as open-source, usable independently of the tracker",
    ],
  },
];

/**
 * Generalized proof points — capability statements derived from real,
 * verifiable work (see docs/portfolio_contract.md). Each statement must
 * trace to a project in this file or to an evidence source in AGENTS.md.
 * Numbers appear only where honest and confirmed; the banned-metric list in
 * AGENTS.md is absolute.
 */
export const proofPoints: { statement: string; grounding: string }[] = [
  {
    statement: "Query compute that follows demand. Executors scale from zero on gauges the query engine itself publishes, so cost tracks actual load instead of provisioned capacity.",
    grounding: "Data query engine fork, Rusha-Corp",
  },
  {
    statement: "A deployment platform product teams ship on. Eight services split by failure mode, with golden-path templates tenants inherit instead of rebuilding delivery plumbing.",
    grounding: "Rusha multi-tenant platform, Rusha-Corp",
  },
  {
    statement: "Biodiversity intelligence end to end. Ingest, modeling, analytics, agent workflows, and serving on one system, including a fund-allocation model, built on the platform's infrastructure, that 142 Parties can inspect and test.",
    grounding: "TierraViva AI, One World Analytics",
  },
  {
    statement: "An engineering process that validates itself. Phased delivery where the records are machine-checked, so AI-assisted work stays reviewable, traceable, and honest.",
    grounding: "Contract-driven protocol, Rusha-Corp",
  },
  {
    statement: "Security architecture woven through the platform rather than bolted on: zero-trust networking, hierarchical RBAC, and secrets managed through a vault lifecycle.",
    grounding: "All production platforms",
  },
];
