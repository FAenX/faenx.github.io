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
    "I build and operate internal developer platforms that teams deploy through. My work spans platform engineering, data infrastructure, and agent operations — defined by a single principle: decompose complex problems into bounded, independently-evolvable components with clear ownership boundaries and explicit contracts between them.",
  title: "Platform Engineering Leader · Cloud & Data Architect",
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
      "Rusha Platform — Lead architect for Rusha, a production-grade deployment platform: designed golden-path templates and deployment guardrails that teams inherited instead of rebuilding from scratch, GitOps-driven deployments, and real-time updates across the build and deploy lifecycle.",
      "Multi-Tenant Kubernetes Infrastructure — Implemented multi-tenant namespace isolation with self-service provisioning, vault-based secrets management, OIDC authentication with automatic token refresh, default-deny network policies, and HMAC-verified webhook pipelines for GitHub App integration.",
      "TierraViva AI Platform — Built a biodiversity intelligence platform that ingests and mines policy, biodiversity, patent, and research data, processes it on cloud-native analytics infrastructure, and serves the results through reporting interfaces and agent-ready workflows.",
      "Dremio Elastic Auto-Scaling — Designed and implemented two-tier executor auto-scaling (small/large) using KEDA, Kubernetes StatefulSets, and a custom metrics exporter with graceful scale-down, reducing infrastructure costs while maintaining query performance.",
      "LLM Automation Platform — Built production agent systems using agent runtimes and orchestration frameworks, combining LLM reasoning with live data pipelines, Kubernetes-native scheduling, Slack approval flows, and RBAC-gated operations.",
      "MLOps Enablement — Partnered with data scientists to productionize ML models, supporting training, deployment, monitoring, and lifecycle management on Databricks and custom AI platforms.",
      "Full DevOps Ownership — Implemented CI/CD pipelines (GitHub Actions), infrastructure automation (Terraform, Ansible), container registry management (GHCR), production observability (Grafana, Prometheus, Jaeger, OpenTelemetry), and zero-downtime GitOps deployments.",
      "Platform as Product — Treated the platform as an internal product with adoption metrics, starter templates, and developer onboarding paths. 78% self-service adoption within 6 months of launch.",
      "Cost & Infrastructure Efficiency — Reduced networking costs 60–80% across production environments through autoscaling, resource rightsizing, and elastic query executor management.",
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
      "Platform systems that make software easier to ship and safer to run — service boundaries, release workflows, deployment controls, environment isolation, and operational guardrails, with fullstack delivery as the vehicle for the platform's own APIs, UIs, and log-streaming surfaces.",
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
      "The layer that carries analytics from ingestion to delivery — orchestration, compute, metadata, warehouse layers, observability, and scaling controls working together as one production system, with fullstack delivery for the analytics APIs, dashboards, and serving surfaces.",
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
      "Agent systems as production infrastructure that can be deployed, observed, governed, and improved — multi-agent orchestration, model gateways, runtime packaging, control surfaces, approval paths, observability, and domain-specific workflows, with fullstack delivery for the agent control surfaces and dashboards.",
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
      "Where the underlying platform becomes usable — dashboards for operators, APIs for products, assistants for exploration, and reporting surfaces that turn reliable data and AI systems into decisions people can act on, built with fullstack delivery.",
    abilities: [
      "Build decision-support surfaces that connect live data to operator workflows without adding latency or complexity",
      "Design text-to-SQL and chart-generation assistants grounded in real data products, not demos",
      "Create analytics APIs and product surfaces that expose data capability safely to downstream consumers",
      "Design executive reporting and BI surfaces that translate operational data into strategic insight",
      "Bridge the gap between platform infrastructure and human decision-making through usable, reliable interfaces",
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
    "I build and operate internal developer platforms that teams deploy through. My work spans platform engineering, data infrastructure, and agent operations — defined by a single principle: decompose complex problems into bounded, independently-evolvable components with clear ownership boundaries and explicit contracts between them.",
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
}

/**
 * Portfolio projects. Categories: Platform / AI / Data / Portfolio System.
 */
export const projects: Project[] = [
  {
    id: "rusha",
    title: "Rusha",
    category: "Platform",
    description:
      "Production platform system for building, validating, deploying, and operating software on Kubernetes. Combines GitOps-driven delivery, event-driven application architecture, multi-tenant namespace isolation, in-cluster builds, deployment templates, shared operational guardrails, and VCS integration across API, UI, and service layers. Serves the Platform Engineering domain.",
    technologies: [
      "NestJS",
      "React",
      "TypeScript",
      "Kubernetes",
      "ArgoCD",
      "Kaniko",
      "OpenBao",
      "Keycloak",
      "Cilium",
    ],
    githubUrl: "https://github.com/Rusha-Corp",
    liveUrl: "https://landing.rusha.tierravivaai.net/",
    metaDescription: "Kubernetes deployment platform with GitOps delivery, multi-tenant isolation, in-cluster builds, and operational guardrails.",
    year: "2023 – Present",
  },
  {
    id: "hermes",
    title: "Agentic Systems",
    category: "AI",
    description:
      "Production agent systems spanning multi-agent orchestration, domain-specific research agents, runtime-backed workflows, profile distributions, and model-gateway infrastructure. The work includes Kubernetes-based deployments, NATS-backed specialist routing, OpenAI-compatible and Ollama-facing gateway layers, approval paths, observability, and domain workflows for biodiversity, policy, and analytical operations, with Hermes used as one runtime within that stack. Serves the Agent Systems domain.",
    technologies: [
      "Python",
      "LLM (OpenAI, Ollama)",
      "NATS JetStream",
      "Kubernetes",
      "KEDA",
      "Docker",
      "Slack API",
      "Traefik",
      "cert-manager",
    ],
    githubUrl: "https://github.com/Rusha-Corp",
    metric: "Multi-agent systems, agent distributions, and model-gateway infrastructure in production",
    metaDescription: "Production agent systems with multi-agent orchestration, model gateways, approval paths, and observability on Kubernetes.",
    year: "2024 – Present",
  },
  {
    id: "tierraviva",
    title: "TierraViva AI",
    category: "Data",
    description:
      "Biodiversity intelligence platform that ingests and mines policy, biodiversity, patent, and research data, processes it through GitOps-managed cloud data infrastructure, serves it through APIs and web interfaces, and makes it available to agents for analysis, navigation, reporting, and decision support. Its implementation spans document and research corpora, ETL and orchestration systems, Spark and analytics infrastructure, serving layers, and agent-consumable knowledge workflows. Serves the Data Platform Engineering and Applied Analytics domains.",
    technologies: [
      "Apache Airflow",
      "Apache Spark",
      "Amazon EKS",
      "dbt",
      "Delta Lake",
      "Dremio",
      "FastAPI",
      "React",
      "TypeScript",
      "Hermes Runtime",
      "KEDA",
      "StatefulSets",
      "Grafana",
      "Prometheus",
      "Loki",
      "Jaeger",
      "OpenTelemetry",
      "Databricks",
    ],
    githubUrl: "https://github.com/Rusha-Corp",
    liveUrl: "https://platform.tierraviva.ai/",
    metric: "From ingestion and mining to serving and agent consumption on one platform",
    metaDescription: "Biodiversity intelligence platform: ingests and mines research data, processes it on cloud infrastructure, and serves it through APIs and agents.",
    year: "2023 – Present",
  },
  {
    id: "faenx",
    title: "faenx.github.io",
    category: "Portfolio System",
    description:
      "This portfolio — a prerendered React single-page application with server-side generation for all routes, CSS-driven scroll sections with IntersectionObserver, token-based light/dark theming, and a layered SEO/AI-SEO pipeline (JSON-LD, prerendered HTML, llms.txt, ai.txt, sitemap.xml). Built with Vite, TypeScript, CSS Modules, react-helmet-async, and react-router. Deployed to GitHub Pages via CI.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS Modules",
      "react-helmet-async",
      "react-router",
    ],
    githubUrl: "https://github.com/FAenX/faenx.github.io",
    liveUrl: "https://faenx.github.io/",
    metaDescription: "Prerendered React portfolio with SSG, CSS-driven scroll sections, token-based theming, and AI-SEO pipeline. Built with Vite and TypeScript.",
    year: "2025",
  },
];

/**
 * Concrete production outcomes — measurable results from real systems.
 * Surfaced as a structured list on the Person page instead of buried in prose.
 */
export const outcomes: { metric: string; context: string }[] = [
  { metric: "60–80% networking cost reduction", context: "OWA infrastructure, across 3 production environments over 6 months" },
  { metric: "Elastic Dremio executor scaling", context: "From fixed 4 executors to 0–8 auto-scaled via KEDA, query latency maintained under P95 target" },
  { metric: "Deployment frequency 2/week → 8/day", context: "DORA metric improvement after GitOps golden-path adoption across 25+ services" },
  { metric: "Lead time 2 days → 25 minutes", context: "Commit-to-production, after ArgoCD + template standardization" },
  { metric: "78% self-service adoption", context: "Of infrastructure requests via platform templates within 6 months of IDP launch" },
  { metric: "Production agent systems", context: "Running on Kubernetes behind approval, RBAC, and observability layers" },
  { metric: `${projects.length} portfolio systems`, context: "Spanning platform, data, and AI" },
];
