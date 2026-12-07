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
  image: "https://avatars.githubusercontent.com/u/10434501?v=4",
  email: "kipronofb@gmail.com",
  period: "7+ years",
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
      "Data Modeling — Built transformation layers and domain models including the Cali Fund allocation model (Inverted UN Scale for the CBD AHTEG, 142 Parties in six bands) with interactive stewardship overlays and sensitivity tests.",
      "Analytics — Delivered GBIF occurrence-source analysis of 3.7B records, Glottolog × Ecoregions linguistic diversity mapping, and executive BI dashboards.",
      "Full-Stack Delivery — Built serving surfaces (APIs and web UIs) that expose data and agent capabilities to operators and decision-makers.",
      "Security — Enforced RBAC-gated agent operations, secrets audits, Kubernetes security contexts, and secrets-in-vault lifecycle management across all platform workloads.",
      "Cost & Infrastructure Efficiency — Reduced networking costs 60–80% across production environments through autoscaling, resource rightsizing, and elastic executor management.",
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
}

export const publications: Publication[] = [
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
 * Portfolio projects. Categories: Platform / Data / Portfolio System.
 * Described by capability, not tech stack — tools are implementation details.
 */
export const projects: Project[] = [
  {
    id: "rusha",
    title: "Rusha",
    category: "Platform",
    description:
      "Rusha-Corp (founder) — a multi-tenant deployment platform for building, validating, deploying, and operating software on Kubernetes. Eight backend services handle the full delivery lifecycle from build through deploy to verification and billing. The platform runs its own products as tenants, including Task Master (work-packet tracker for the contract-engineering protocol) and an LLM gateway (adoption test tenant via Rusha-CLients). Golden-path starter templates, base images, and a custom metrics exporter are published in the Rusha-Corp org.",
    capabilities: [
      "Multi-tenant platform design",
      "GitOps delivery",
      "CI/CD pipelines",
      "Kubernetes operations",
      "Golden-path templates",
      "Secrets management",
    ],
    githubUrl: "https://github.com/Rusha-Corp",
    liveUrl: "https://landing.rusha.tierravivaai.net/",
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
    diagram: `<svg viewBox="0 0 720 380" role="img" aria-label="Rusha architecture diagram" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto"><style>.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1;rx:8}text{fill:var(--text);font-family:var(--font-mono);font-size:11px;text-anchor:middle}.label{fill:var(--text-muted);font-size:9px}.arrow{stroke:var(--text-dim);stroke-width:1;fill:none;marker-end:url(#a)}</style><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--text-dim)"/></marker></defs><rect class="box" x="10" y="10" width="90" height="40"/><text x="55" y="34">Source Control</text><rect class="box" x="130" y="10" width="80" height="40"/><text x="170" y="34">CI</text><rect class="box" x="240" y="10" width="100" height="40"/><text x="290" y="34">Image Build</text><rect class="box" x="370" y="10" width="80" height="40"/><text x="410" y="34">Registry</text><line class="arrow" x1="100" y1="30" x2="130" y2="30"/><line class="arrow" x1="210" y1="30" x2="240" y2="30"/><line class="arrow" x1="340" y1="30" x2="370" y2="30"/><rect class="box" x="480" y="10" width="90" height="40"/><text x="525" y="34">GitOps Sync</text><line class="arrow" x1="450" y1="30" x2="480" y2="30"/><line class="arrow" x1="525" y1="50" x2="525" y2="90"/><rect class="box" x="430" y="90" width="190" height="50"/><text x="525" y="115">Kubernetes Cluster</text><text class="label" x="525" y="130">Network policy · Ingress · TLS</text><rect class="box" x="430" y="160" width="90" height="36"/><text x="475" y="183">Secrets Vault</text><rect class="box" x="530" y="160" width="90" height="36"/><text x="575" y="183">Secret Sync</text><line class="arrow" x1="475" y1="160" x2="475" y2="140"/><line class="arrow" x1="475" y1="196" x2="530" y2="178"/><rect class="box" x="430" y="220" width="90" height="36"/><text x="475" y="243">Identity / SSO</text><text class="label" x="475" y="270">OIDC Auth</text><line class="arrow" x1="475" y1="220" x2="475" y2="140"/><rect class="box" x="10" y="90" width="190" height="50"/><text x="105" y="113">Platform API</text><text class="label" x="105" y="128">Templates · Guardrails</text><line class="arrow" x1="200" y1="115" x2="430" y2="115"/><rect class="box" x="10" y="160" width="190" height="40"/><text x="105" y="184">Platform UI</text><line class="arrow" x1="105" y1="160" x2="105" y2="140"/><rect class="box" x="10" y="220" width="190" height="40"/><text class="label" x="105" y="240">8 services: build · deploy · gate ·</text><text class="label" x="105" y="252">scan · verify · pod-monitor · billing</text><line class="arrow" x1="200" y1="240" x2="430" y2="240"/><rect class="box" x="240" y="300" width="100" height="36"/><text x="290" y="323">Task Master</text><text class="label" x="290" y="350">Platform tenant</text><rect class="box" x="360" y="300" width="100" height="36"/><text x="410" y="323">LLM Gateway</text><text class="label" x="410" y="350">Adoption test tenant</text><line class="arrow" x1="475" y1="256" x2="410" y2="300"/><line class="arrow" x1="400" y1="256" x2="290" y2="300"/></svg>`,
  },
  {
    id: "tierraviva",
    title: "TierraViva AI",
    category: "Data",
    description:
      "One World Analytics — a biodiversity intelligence platform spanning six capability areas: agentic workflows, data engineering, data modeling, analytics, full-stack serving, and security. Ingests and mines policy, biodiversity, patent, and research data, processes it through cloud-native infrastructure with two-tier executor auto-scaling, serves it through APIs and web interfaces, and runs its own agents for analysis, navigation, reporting, and decision support. Public repos in the tierravivaai org include the Cali Fund allocation model, GBIF occurrence-source analysis, and linguistic diversity mapping.",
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
    approach: "Data engineering: orchestrated ingest and mining pipelines, distributed processing on transactional lakehouse storage, and a query-serving layer with two-tier elastic autoscaling. Data modeling: transformation layers plus domain models including the Cali Fund allocation model (Inverted UN Scale for the CBD AHTEG, 142 Parties in six bands) with interactive stewardship overlays and sensitivity tests. Analytics: GBIF occurrence-source analysis of 3.7B records, Glottolog × Ecoregions linguistic diversity mapping, and BI dashboards. Agentic workflows: multi-agent orchestration with specialist routing, a compatible model gateway interface, and human-in-the-loop approval flows. Full-stack serving: APIs and web UIs. Security: RBAC-gated agent operations, Kubernetes security contexts, and secrets-in-vault lifecycle management. All infrastructure runs on AWS with GitOps delivery.",
    projectOutcomes: [
      "60-80% networking cost reduction across production infrastructure",
      "Two-tier executor auto-scaling with graceful scale-down controls cost while maintaining query latency",
      "Data quality validation as a pipeline concern",
      "Cali Fund allocation model published and used in CBD AHTEG allocation methodology",
      "GBIF 3.7B-record occurrence analysis and Glottolog linguistic diversity mapping delivered as public repos",
      "Agent systems running in production behind approval, RBAC, and observability layers",
    ],
    diagram: `<svg viewBox="0 0 720 360" role="img" aria-label="TierraViva architecture diagram" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto"><style>.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1;rx:8}text{fill:var(--text);font-family:var(--font-mono);font-size:11px;text-anchor:middle}.label{fill:var(--text-muted);font-size:9px}.arrow{stroke:var(--text-dim);stroke-width:1;fill:none;marker-end:url(#a)}</style><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--text-dim)"/></marker></defs><rect class="box" x="10" y="10" width="100" height="36"/><text x="60" y="33">Data Sources</text><rect class="box" x="140" y="10" width="90" height="36"/><text x="185" y="33">Orchestration</text><line class="arrow" x1="110" y1="28" x2="140" y2="28"/><rect class="box" x="260" y="10" width="100" height="36"/><text x="310" y="33">Distributed Compute</text><line class="arrow" x1="230" y1="28" x2="260" y2="28"/><rect class="box" x="390" y="10" width="100" height="36"/><text x="440" y="33">Lakehouse Storage</text><line class="arrow" x1="360" y1="28" x2="390" y2="28"/><rect class="box" x="520" y="10" width="80" height="36"/><text x="560" y="33">Data Modeling</text><line class="arrow" x1="490" y1="28" x2="520" y2="28"/><rect class="box" x="630" y="10" width="80" height="36"/><text x="670" y="33">Query Serving</text><line class="arrow" x1="600" y1="28" x2="630" y2="28"/><text class="label" x="670" y="58">+ Elastic autoscaling</text><line class="arrow" x1="670" y1="46" x2="670" y2="80"/><rect class="box" x="530" y="80" width="150" height="40"/><text x="605" y="105">Serving APIs + Web UI</text><text class="label" x="605" y="118">Full-stack surfaces</text><rect class="box" x="10" y="80" width="100" height="36"/><text x="60" y="103">Model Gateway</text><text class="label" x="60" y="116">Compatible interface</text><rect class="box" x="140" y="80" width="90" height="36"/><text x="185" y="103">Agent Runtime</text><text class="label" x="185" y="116">Multi-agent</text><line class="arrow" x1="110" y1="98" x2="140" y2="98"/><rect class="box" x="260" y="80" width="100" height="36"/><text x="310" y="103">Event Bus / Routing</text><line class="arrow" x1="230" y1="98" x2="260" y2="98"/><line class="arrow" x1="360" y1="98" x2="530" y2="98"/><rect class="box" x="10" y="140" width="100" height="36"/><text x="60" y="163">Human Approvals</text><line class="arrow" x1="60" y1="140" x2="60" y2="116"/><line class="arrow" x1="110" y1="158" x2="185" y2="140"/><rect class="box" x="250" y="160" width="380" height="40"/><text x="440" y="185">AWS Kubernetes Cluster</text><text class="label" x="440" y="195">GitOps · Observability · RBAC · Security Contexts</text><line class="arrow" x1="605" y1="120" x2="605" y2="160"/><line class="arrow" x1="310" y1="116" x2="310" y2="160"/><line class="arrow" x1="185" y1="116" x2="185" y2="160"/><rect class="box" x="250" y="220" width="120" height="36"/><text x="310" y="243">Data Quality</text><text class="label" x="310" y="270">Pipeline validation</text><line class="arrow" x1="310" y1="220" x2="310" y2="200"/><rect class="box" x="430" y="240" width="180" height="36"/><text x="520" y="263">Relational Store</text><text class="label" x="520" y="275">Operational data</text><rect class="box" x="10" y="240" width="180" height="36"/><text x="100" y="263">Cali Fund Model · GBIF · Glottolog</text><text class="label" x="100" y="275">Public repos (tierravivaai)</text><line class="arrow" x1="100" y1="240" x2="100" y2="220"/><line class="arrow" x1="190" y1="258" x2="250" y2="258"/></svg>`,
  },
  {
    id: "faenx",
    title: "faenx.github.io",
    category: "Portfolio System",
    description:
      "This portfolio — a static Astro site with zero client-side JavaScript, inline interactivity for theme toggle and navigation, token-based light/dark theming, and a layered SEO/AI-SEO pipeline (JSON-LD, prerendered HTML, per-page markdown copies, llms.txt, llms-full.txt, ai.txt, sitemap.xml). Deployed to GitHub Pages via CI.",
    capabilities: [
      "Static site generation",
      "SEO/AI-SEO pipeline",
      "Zero-JS interactivity",
      "Token-based theming",
    ],
    githubUrl: "https://github.com/FAenX/faenx.github.io",
    liveUrl: "https://faenx.github.io/",
    metaDescription: "Static Astro portfolio with zero JavaScript, token-based theming, and AI-SEO pipeline with per-page markdown.",
    year: "2025",
  },
];

/**
 * Concrete production outcomes — measurable results from real systems.
 * `dora` marks the four DORA metrics so they can be highlighted consistently.
 * Surfaced as a structured list on the Person page instead of buried in prose.
 */
export const outcomes: { metric: string; context: string; dora?: boolean }[] = [
  { metric: "60–80% networking cost reduction", context: "One World Analytics production infrastructure" },
  { metric: "Deployment frequency 2/week → 8/day", context: "DORA metric improvement after GitOps golden-path adoption", dora: true },
  { metric: "Lead time 2 days → 25 minutes", context: "Commit-to-production, after GitOps and template standardization", dora: true },
  { metric: `${projects.length} portfolio systems`, context: "Spanning platform, data, and portfolio systems" },
];
