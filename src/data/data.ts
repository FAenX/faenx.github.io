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
    "Senior Software Engineer and Platform Architect building cloud-native platforms, data infrastructure, and AI-enabled automation. My work spans four domains: Platform Engineering (multi-tenant deployment platforms with GitOps delivery, golden-path templates, and self-service onboarding). Data Platform Engineering (ingest-to-serve pipelines with elastic compute scaling and data quality as a first-class concern). Agent Systems (multi-agent orchestration with human-in-the-loop approval paths, running inside production data platforms). Applied Analytics (dashboards and APIs that turn reliable data into decisions people can act on). Security architecture (zero-trust networking, hierarchical RBAC, and secrets lifecycle management) is woven through every domain.",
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
      "TierraViva AI Platform — Lead architect for a biodiversity intelligence platform that ingests and mines policy, biodiversity, patent, and research data, processes it on cloud-native analytics infrastructure, and serves the results through reporting interfaces and agent-ready workflows.",
      "Agent Systems — Built production multi-agent orchestration inside TierraViva, combining LLM reasoning with live data pipelines, Kubernetes-native scheduling, Slack approval flows, and RBAC-gated operations for research, monitoring, and governance tasks.",
      "Elastic Auto-Scaling — Designed and implemented two-tier executor auto-scaling with graceful scale-down, reducing infrastructure costs while maintaining query performance under load.",
      "Data Quality & Reliability — Operationalized data quality validation as a first-class pipeline concern, with standardized validation frameworks improving reliability across analytics workflows.",
      "MLOps Enablement — Partnered with data scientists to productionize ML models, supporting training, deployment, monitoring, and lifecycle management.",
      "Full DevOps Ownership — Owned CI/CD pipelines, infrastructure automation, container registry management, production observability, and zero-downtime GitOps deployments.",
      "Platform as Product — Treated internal infrastructure as a product with adoption metrics, starter templates, and developer onboarding paths.",
      "Cost & Infrastructure Efficiency — Reduced networking costs 60–80% across production environments through autoscaling, resource rightsizing, and elastic executor management.",
      "Business Intelligence & Stakeholder Reporting — Delivered executive dashboards and data visualizations supporting strategic decision-making across engineering and business leadership.",
    ],
  },
  {
    label: "The Jitu",
    title: "Software Engineer III (Architecture & DevOps)",
    date: "June 2021 – June 2023",
    id: "the-jitu",
    description: [
      "Enterprise Data Reliability Platform — Architected and operationalized data quality pipelines using AWS Glue and Great Expectations, improving reliability across Chick-fil-A MLOps workflows and reducing data incidents by standardizing validation frameworks.",
      "Architecture Ownership — Led design and implementation of data platforms and backend services, owning system architecture, technical direction, and cross-team alignment.",
      "DevOps & Operational Excellence — Built CI/CD pipelines, automated deployments, and production monitoring while operationalizing data quality pipelines for enterprise-grade reliability.",
      "Cloud-Native Systems — Developed and maintained Azure-based customer feedback platforms with Power BI integration for real-time analytics and executive reporting.",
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
      "DevOps Automation — Improved CI/CD workflows, release automation, and infrastructure monitoring for production systems using Ansible, Terraform, and cloud platforms.",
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
 * inventory of tools and the role each tool plays in that domain. This is
 * the single source of truth for domain labels and tool→role mapping,
 * consumed by the expertise pages, the Person page "Domains & Tools" card,
 * and the SeoShell grouped skills section.
 *
 * Fullstack delivery tools (React, NestJS, FastAPI, Next.js, Solidity, TypeScript)
 * are marked `fullstack: true` and listed inside every domain where they are
 * used to build that domain's UIs, dashboards, or APIs. This keeps fullstack
 * application engineering visible as a cross-cutting capability rather than
 * hiding it inside a single domain.
 *
 * Domain order is canonical and matches the front-page hero, the SiteNav
 * expertise links, and the SeoShell grouping order.
 */
export type DomainId =
  | "platform-engineering"
  | "data-platform-engineering"
  | "agent-systems"
  | "applied-analytics";

export interface Tool {
  /** Tool or product name, e.g. "Apache Airflow". */
  name: string;
  /** Short role this tool plays in the parent domain, e.g. "pipeline orchestration". */
  role: string;
  /** Marks tools that are the fullstack delivery vehicle (UIs, APIs, dashboards). */
  fullstack?: boolean;
}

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
  tools: Tool[];
}

export const domains: Domain[] = [
  {
    id: "platform-engineering",
    label: "Platform Engineering",
    slug: "platform-systems",
    summary:
      "Platform systems that make software easier to ship and safer to run: service boundaries, release workflows, deployment controls, environment isolation, and operational guardrails.",
    abilities: [
      "Design multi-tenant Kubernetes platforms with namespace isolation, secret management, and per-project stateful workloads",
      "Establish GitOps-driven delivery workflows with environment boundaries, drift detection, and zero-downtime rollouts",
      "Build golden-path templates and operational guardrails that teams inherit instead of rebuilding from scratch — platform-as-product thinking",
      "Design event-driven application architectures with real-time log streaming, webhook pipelines, and auth integration",
      "Implement in-cluster build systems and container registry strategies for portable, reproducible delivery",
      "Drive DORA metrics improvement: deployment frequency, lead time, change-failure rate, and MTTR across platform consumers",
    ],
    tools: [
      { name: "Kubernetes", role: "container orchestration & multi-tenant workload isolation" },
      { name: "ArgoCD", role: "GitOps-driven delivery and release rollouts" },
      { name: "Helm", role: "package management and templated deployments" },
      { name: "KEDA", role: "event-driven autoscaling for stateful and event-driven workloads" },
      { name: "Docker", role: "containerization for portable builds" },
      { name: "OpenBao", role: "vault-based secret management" },
      { name: "External Secrets Operator", role: "sync secrets from vault to Kubernetes" },
      { name: "Keycloak", role: "OIDC authentication and token refresh" },
      { name: "Cilium", role: "network policy enforcement and service mesh" },
      { name: "Traefik + cert-manager", role: "ingress and TLS automation" },
      { name: "Kaniko", role: "in-cluster image builds" },
      { name: "GitHub Actions", role: "CI/CD pipelines" },
      { name: "Terraform", role: "infrastructure as code" },
      { name: "Ansible", role: "configuration automation" },
      { name: "GitHub Container Registry (GHCR)", role: "container registry" },
      {
        name: "NestJS · React · Next.js · TypeScript",
        role: "fullstack delivery (APIs, UIs, log streaming)",
        fullstack: true,
      },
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
      "Operationalize data quality validation as a first-class pipeline concern, not an afterthought",
      "Design GitOps-managed infrastructure for data stacks so platform and data delivery share one operating model",
      "Build analytics APIs and serving surfaces that expose data capability safely to products and operators",
    ],
    tools: [
      { name: "Apache Airflow", role: "pipeline orchestration" },
      { name: "dbt", role: "data modeling and transformation" },
      { name: "Apache Spark", role: "distributed compute and processing" },
      { name: "Delta Lake", role: "transactional storage and warehouse layer" },
      { name: "Dremio", role: "serving/query engine (with KEDA-driven elastic autoscaling)" },
      { name: "Databricks", role: "ML and analytics compute" },
      { name: "Great Expectations", role: "data quality validation" },
      { name: "PostgreSQL", role: "relational store" },
      { name: "KEDA", role: "event-driven executor autoscaling" },
      { name: "Amazon EKS", role: "Kubernetes-managed analytics infrastructure" },
      { name: "ArgoCD (GitOps)", role: "infrastructure-as-code delivery for the data stack" },
      {
        name: "FastAPI · React · Solidity · TypeScript",
        role: "fullstack delivery (analytics APIs, dashboards, serving surfaces)",
        fullstack: true,
      },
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
      "Build model gateway infrastructure with OpenAI-compatible and self-hosted model interfaces behind one control plane",
      "Operationalize agent systems on Kubernetes with event-driven autoscaling, observability, and outcome tracking",
      "Design domain-specific agent workflows that connect live data pipelines to reasoning and action",
      "Own evaluation: build eval suites, trace-driven debugging, and regression detection that prove agents got better",
      "Engineer failure handling: idempotency, retry budgets, timeouts, partial completion, rollback, and blast-radius limits on tool calls",
      "Exercise product judgment: recognize when a deterministic workflow beats an agent, and default to less model autonomy",
    ],
    tools: [
      { name: "Hermes", role: "agentic runtime framework" },
      { name: "NATS JetStream", role: "agent state and specialist routing" },
      { name: "LLM (OpenAI, Ollama)", role: "model gateway and reasoning core" },
      { name: "Slack API", role: "human-in-the-loop approval workflows" },
      { name: "Kubernetes", role: "agent deployment and scheduling" },
      { name: "KEDA", role: "event-driven agent autoscaling" },
      { name: "Python", role: "agent and runtime implementation" },
      {
        name: "FastAPI · React · TypeScript",
        role: "fullstack delivery (agent control surfaces, profiles, dashboards)",
        fullstack: true,
      },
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
    tools: [
      { name: "React", role: "dashboard and reporting UIs" },
      { name: "FastAPI", role: "analytical APIs and serving surfaces" },
      { name: "D3.js", role: "data visualization and chart rendering" },
      { name: "Power BI", role: "executive BI reporting" },
      { name: "Grafana", role: "operational dashboards" },
      { name: "dbt", role: "modeled analytics layers" },
      { name: "Dremio", role: "query layer for analytical surfaces" },
      {
        name: "TypeScript · Python",
        role: "fullstack delivery (analytical product surfaces)",
        fullstack: true,
      },
    ],
  },
];

export const professionalSummary = {
  title: "Professional Summary",
  description:
    "Senior Software Engineer and Platform Architect building production-grade cloud-native platforms, data infrastructure, and AI-enabled automation across four domains: platform engineering, data platform engineering, agent systems, and applied analytics — with security architecture woven through every domain.",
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
    url: "https://medium.com/@emmanueldavidson/demystifying-kubernetes-installation-a-comprehensive-guide-for-beginners-7e1f1be1b0f7",
  },
  {
    title: "Kubernetes Networking Solutions",
    description:
      "Comparison of Kubernetes networking solutions (Cilium, Calico, Flannel) and guidance on choosing the right CNI for production clusters.",
    url: "https://medium.com/@emmanueldavidson/kubernetes-networking-solutions-8c7b43c7d8e9",
  },
  {
    title: "Building a Robust Data Engineering Infrastructure with Spark, Hive, and Delta Lake",
    description:
      "End-to-end guide to building a data engineering platform with Apache Spark, Hive, and Delta Lake, deployable via Ansible.",
    url: "https://medium.com/@emmanueldavidson/building-a-robust-data-engineering-infrastructure-with-apache-spark-apache-hive-and-delta-lake-5fe2a3f8b247",
  },
  {
    title: "Deploying Multiple AI-Powered Research Agents",
    description:
      "Architecture and deployment patterns for multi-agent research systems with task distribution, retrieval, and analysis workflows.",
    url: "https://medium.com/@emmanueldavidson/deploying-multiple-ai-powered-research-agents-0c8bc6b75f4e",
  },
  {
    title: "A Developer's Guide to Structuring RESTful APIs for Hierarchical Data",
    description:
      "Design patterns for nested-resource APIs, pagination, and filtering in domain models with complex hierarchies.",
    url: "https://medium.com/@emmanueldavidson/a-developers-guide-to-structuring-restful-apis-for-hierarchical-data-relationships-93a3f3ba94b6",
  },
  {
    title: "Building Your Own Data Warehouse from Scratch with Delta Lake",
    description:
      "Walkthrough of modern data warehousing with Delta Lake, covering table design, time travel, and schema evolution.",
    url: "https://medium.com/@emmanueldavidson/building-your-own-data-warehouse-from-scratch-with-delta-lake-cf4d4e8c5d97",
  },
  {
    title: "Designing a Scalable UI System: A Journey from Scratch",
    description:
      "Frontend architecture for scalable UIs — error recovery, data loading coordination, and design system foundations.",
    url: "https://medium.com/@emmanueldavidson/designing-a-scalable-ui-system-a-journey-from-scratch-9f4e6b5e9b2e",
  },
  {
    title: "Introduction to Terraform and GCP Autopilot Clusters",
    description:
      "Infrastructure-as-code guide for provisioning GKE Autopilot clusters with Terraform, covering module design and state management.",
    url: "https://medium.com/@emmanueldavidson/introduction-to-terraform-and-gcp-autopilot-clusters-3f7e4e6c1e8f",
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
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
 * Portfolio projects. Categories: Platform / Data / Governance / Portfolio System.
 * Described by capability, not tech stack — tools are implementation details.
 */
export const projects: Project[] = [
  {
    id: "rusha",
    title: "Rusha",
    category: "Platform",
    description:
      "Personal project — a multi-tenant deployment platform for building, validating, deploying, and operating software on Kubernetes. Combines GitOps-driven delivery, event-driven application architecture, multi-tenant isolation, in-cluster builds, deployment templates, shared operational guardrails, and VCS integration across API, UI, and service layers.",
    technologies: [],
    githubUrl: "https://github.com/FAenX/rusha-ui",
    liveUrl: "https://landing.rusha.tierravivaai.net/",
    metaDescription: "Personal project: multi-tenant Kubernetes deployment platform with GitOps delivery, golden-path templates, and operational guardrails.",
    year: "2022 – Present",
    problem: "Application teams deploying to Kubernetes faced a steep learning curve: writing Helm charts, configuring CI/CD, managing secrets, setting up ingress, and establishing rollout safety. Each team rebuilt the same delivery plumbing from scratch, leading to inconsistent standards and slow onboarding.",
    role: "Sole architect and developer. Designed the platform architecture, built the API, UI, and service layers, and defined the golden-path templates.",
    approach: "A multi-tenant deployment platform on Kubernetes that combines GitOps-driven delivery via ArgoCD, in-cluster builds with Kaniko, golden-path templates that teams inherit, event-driven application architecture with real-time log streaming, and shared operational guardrails. Secrets are managed through OpenBao with External Secrets Operator syncing to Kubernetes. Keycloak handles OIDC authentication. Cilium enforces network policy, and Traefik with cert-manager provides ingress and TLS automation.",
    projectOutcomes: [
      "Teams deploy through golden-path templates instead of rebuilding delivery plumbing",
      "GitOps provides drift detection and zero-downtime rollouts across environments",
      "In-cluster builds with Kaniko produce portable, reproducible container images",
      "Multi-tenant isolation with namespace boundaries and per-project stateful workloads",
    ],
    diagram: `<svg viewBox="0 0 720 320" role="img" aria-label="Rusha architecture diagram" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto"><style>.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1;rx:8}text{fill:var(--text);font-family:var(--font-mono);font-size:11px;text-anchor:middle}.label{fill:var(--text-muted);font-size:9px}.arrow{stroke:var(--text-dim);stroke-width:1;fill:none;marker-end:url(#a)}</style><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--text-dim)"/></marker></defs><rect class="box" x="10" y="10" width="90" height="40"/><text x="55" y="34">Git Repo</text><rect class="box" x="130" y="10" width="90" height="40"/><text x="175" y="34">GitHub Actions</text><rect class="box" x="250" y="10" width="80" height="40"/><text x="290" y="34">Kaniko</text><rect class="box" x="360" y="10" width="80" height="40"/><text x="400" y="34">GHCR</text><line class="arrow" x1="100" y1="30" x2="130" y2="30"/><line class="arrow" x1="220" y1="30" x2="250" y2="30"/><line class="arrow" x1="330" y1="30" x2="360" y2="30"/><rect class="box" x="480" y="10" width="90" height="40"/><text x="525" y="34">ArgoCD</text><line class="arrow" x1="440" y1="30" x2="480" y2="30"/><line class="arrow" x1="525" y1="50" x2="525" y2="90"/><rect class="box" x="430" y="90" width="190" height="50"/><text x="525" y="115">Kubernetes Cluster</text><text class="label" x="525" y="130">Cilium · Traefik · cert-manager</text><rect class="box" x="430" y="160" width="90" height="36"/><text x="475" y="183">OpenBao</text><rect class="box" x="530" y="160" width="90" height="36"/><text x="575" y="183">ESO</text><line class="arrow" x1="475" y1="160" x2="475" y2="140"/><line class="arrow" x1="475" y1="196" x2="530" y2="178"/><rect class="box" x="430" y="220" width="90" height="36"/><text x="475" y="243">Keycloak</text><text class="label" x="475" y="270">OIDC Auth</text><line class="arrow" x1="475" y1="220" x2="475" y2="140"/><rect class="box" x="10" y="90" width="190" height="50"/><text x="105" y="115">Platform API (NestJS)</text><text class="label" x="105" y="130">Templates · Guardrails</text><line class="arrow" x1="200" y1="115" x2="430" y2="115"/><rect class="box" x="10" y="160" width="190" height="40"/><text x="105" y="184">Platform UI (React/Next.js)</text><line class="arrow" x1="105" y1="160" x2="105" y2="140"/></svg>`,
  },
  {
    id: "tierraviva",
    title: "TierraViva AI",
    category: "Data",
    description:
      "One World Analytics — a biodiversity intelligence platform that ingests and mines policy, biodiversity, patent, and research data, processes it through cloud-native data infrastructure with two-tier executor auto-scaling, serves it through APIs and web interfaces, and runs its own agents for analysis, navigation, reporting, and decision support. Agent capabilities include multi-agent orchestration with human-in-the-loop approval paths, domain-specific research and monitoring agents, and model-gateway infrastructure — all operating inside the platform.",
    technologies: [],
    githubUrl: "https://github.com/Rusha-Corp",
    liveUrl: "https://platform.tierraviva.ai/",
    metric: "From ingestion and mining to serving and agent consumption on one platform",
    metaDescription: "Biodiversity intelligence platform with data pipelines, analytics APIs, and built-in agent systems for research and governance.",
    year: "2023 – Present",
    problem: "Biodiversity policy, patent, and research data is scattered across sources, hard to query at scale, and disconnected from the decision-makers who need it. Analysts need a single platform that ingests, mines, serves, and reasons over this data.",
    role: "Lead architect. Owned architecture, implementation, DevOps, and production operations for the data platform, serving surfaces, and agent systems.",
    approach: "Airflow orchestrates ingest and mining pipelines. Spark processes data on Delta Lake storage, with dbt modeling transformations. Dremio serves queries with KEDA-driven elastic autoscaling that scales tiers based on real workload metrics. FastAPI and React provide serving surfaces. Agent systems use Hermes runtime with NATS JetStream for specialist routing, an OpenAI-compatible LLM gateway, and Slack approval flows for human-in-the-loop governance. All infrastructure runs on Amazon EKS with GitOps delivery via ArgoCD.",
    projectOutcomes: [
      "60-80% networking cost reduction across production infrastructure",
      "Two-tier executor auto-scaling with graceful scale-down controls cost while maintaining query latency",
      "Data quality validation as a first-class pipeline concern via Great Expectations",
      "Agent systems running in production behind approval, RBAC, and observability layers",
    ],
    diagram: `<svg viewBox="0 0 720 340" role="img" aria-label="TierraViva architecture diagram" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto"><style>.box{fill:var(--card-bg);stroke:var(--accent);stroke-width:1;rx:8}text{fill:var(--text);font-family:var(--font-mono);font-size:11px;text-anchor:middle}.label{fill:var(--text-muted);font-size:9px}.arrow{stroke:var(--text-dim);stroke-width:1;fill:none;marker-end:url(#a)}</style><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--text-dim)"/></marker></defs><rect class="box" x="10" y="10" width="100" height="36"/><text x="60" y="33">Data Sources</text><rect class="box" x="140" y="10" width="80" height="36"/><text x="180" y="33">Airflow</text><line class="arrow" x1="110" y1="28" x2="140" y2="28"/><rect class="box" x="250" y="10" width="80" height="36"/><text x="290" y="33">Spark</text><line class="arrow" x1="220" y1="28" x2="250" y2="28"/><rect class="box" x="360" y="10" width="90" height="36"/><text x="405" y="33">Delta Lake</text><line class="arrow" x1="330" y1="28" x2="360" y2="28"/><rect class="box" x="480" y="10" width="60" height="36"/><text x="510" y="33">dbt</text><line class="arrow" x1="450" y1="28" x2="480" y2="28"/><rect class="box" x="570" y="10" width="80" height="36"/><text x="610" y="33">Dremio</text><line class="arrow" x1="540" y1="28" x2="570" y2="28"/><text class="label" x="610" y="58">+ KEDA autoscaling</text><line class="arrow" x1="610" y1="46" x2="610" y2="80"/><rect class="box" x="510" y="80" width="140" height="40"/><text x="580" y="105">FastAPI + React</text><text class="label" x="580" y="118">Serving surfaces</text><rect class="box" x="10" y="80" width="100" height="36"/><text x="60" y="103">LLM Gateway</text><text class="label" x="60" y="116">OpenAI / Ollama</text><rect class="box" x="140" y="80" width="80" height="36"/><text x="180" y="103">Hermes</text><text class="label" x="180" y="116">Agent runtime</text><line class="arrow" x1="110" y1="98" x2="140" y2="98"/><rect class="box" x="250" y="80" width="100" height="36"/><text x="300" y="103">NATS JetStream</text><line class="arrow" x1="220" y1="98" x2="250" y2="98"/><line class="arrow" x1="350" y1="98" x2="510" y2="98"/><rect class="box" x="10" y="140" width="100" height="36"/><text x="60" y="163">Slack Approvals</text><line class="arrow" x1="60" y1="140" x2="60" y2="116"/><line class="arrow" x1="110" y1="158" x2="180" y2="140"/><rect class="box" x="250" y="160" width="380" height="40"/><text x="440" y="185">Amazon EKS Cluster</text><text class="label" x="440" y="195">GitOps via ArgoCD · Observability · RBAC</text><line class="arrow" x1="580" y1="120" x2="580" y2="160"/><line class="arrow" x1="300" y1="116" x2="300" y2="160"/><line class="arrow" x1="180" y1="116" x2="180" y2="160"/><rect class="box" x="250" y="220" width="120" height="36"/><text x="310" y="243">Great Expectations</text><text class="label" x="310" y="270">Data quality validation</text><line class="arrow" x1="310" y1="220" x2="310" y2="200"/><rect class="box" x="430" y="240" width="180" height="36"/><text x="520" y="263">PostgreSQL</text><text class="label" x="520" y="275">Relational store</text></svg>`,
  },
  {
    id: "task-master",
    title: "Task Master",
    category: "Governance",
    description:
      "Personal project — a governance automation platform for policy enforcement and audit trails. Designed to bring the same discipline to organizational governance that platform engineering brings to infrastructure: bounded enforcement domains, explicit policy contracts, traceable decision paths, and audit-ready compliance surfaces.",
    technologies: [],
    githubUrl: "",
    metric: "Governance automation with policy enforcement and audit-ready compliance",
    metaDescription: "Governance automation platform: policy enforcement, audit trails, and compliance surfaces.",
    year: "2025 – Present",
  },
  {
    id: "faenx",
    title: "faenx.github.io",
    category: "Portfolio System",
    description:
      "This portfolio — a prerendered React single-page application with server-side generation for all routes, CSS-driven scroll sections with IntersectionObserver, token-based light/dark theming, and a layered SEO/AI-SEO pipeline (JSON-LD, prerendered HTML, llms.txt, ai.txt, sitemap.xml). Deployed to GitHub Pages via CI.",
    technologies: [],
    githubUrl: "https://github.com/FAenX/faenx.github.io",
    liveUrl: "https://faenx.github.io/",
    metaDescription: "Prerendered React portfolio with SSG, CSS-driven scroll sections, token-based theming, and AI-SEO pipeline.",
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
  { metric: `${projects.length} portfolio systems`, context: "Spanning platform, data, governance, and portfolio" },
];
