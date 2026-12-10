import { experiences, info, projects, domains, outcomes, type DomainId } from "./data";

export type SearchPage = {
  slug: string;
  title: string;
  navLabel: string;
  description: string;
  headline: string;
  intro: string;
  sections: Array<{
    title: string;
    body: string;
    bullets?: string[];
  }>;
  relatedProjectIds: string[];
  keywords: string[];
  /** Canonical domain this expertise page documents. Drives the page title, headline, and the Tools subsection. */
  domainId: DomainId;
};

export const expertisePages: SearchPage[] = [
  {
    slug: "platform-systems",
    domainId: "platform-engineering",
    title: `Platform Systems | ${info.name}`,
    navLabel: "Platform Systems",
    description:
      "Platform systems work by Emmanuel K. Davidson across GitOps, Kubernetes delivery, multi-tenancy, and production operations.",
    headline: "Infrastructure that makes delivery repeatable",
    intro:
      "I build platform systems that make software easier to ship and safer to run. The work covers service boundaries, release workflows, deployment standards, environment controls, and the operational guardrails that keep production change manageable.",
    sections: [
      {
        title: "What the work covers",
        body:
          "The platform layer turns delivery discipline into a reusable capability. It covers architecture, build pipelines, deployment controls, integration boundaries, and operating standards that teams can inherit instead of rebuilding from scratch.",
        bullets: [
          "GitOps-driven deployment workflows and release controls",
          "Kubernetes multi-tenancy, namespace boundaries, and secret handling",
          "Reusable templates and guardrails for build and deploy paths",
          "Operational visibility into logs, events, and rollout health",
        ],
      },
      {
        title: "Where I’ve built this",
        body:
          "Rusha shows this approach clearly: a platform at Rusha-Corp for designing, validating, deploying, and operating software on Kubernetes, with reusable delivery paths, environment isolation, and shared visibility into change. Task Master and an LLM gateway run as platform tenants.",
      },
    ],
    relatedProjectIds: ["rusha"],
    keywords: [
      "platform systems",
      "platform engineer",
      "cloud architect",
      "gitops",
      "kubernetes platform",
      "deployment platform",
    ],
  },
  {
    slug: "data-platforms",
    domainId: "data-platform-engineering",
    title: `Data Platforms | ${info.name}`,
    navLabel: "Data Platforms",
    description:
      "Big data platform work by Emmanuel K. Davidson across cloud-native analytics infrastructure, pipeline orchestration, and elastic scaling.",
    headline: "Data platforms that turn raw inputs into usable intelligence",
    intro:
      "I work on data platforms as the layer that carries analytics from ingestion to delivery. That means orchestration, compute, metadata, warehouse layers, observability, and scaling controls working together as one production system.",
    sections: [
      {
        title: "What the work covers",
        body:
          "The work spans ingest, transform, model, serve, observe, and scale. It connects orchestration, compute, metadata, and serving into one operating layer for analytical workloads.",
        bullets: [
          "Distributed compute on Kubernetes and cloud-managed infrastructure",
          "Lakehouse storage, data modeling, metadata, and warehouse layers",
          "GitOps-managed infrastructure on AWS",
          "Cost, performance, and reliability tuning for analytics systems",
        ],
      },
      {
        title: "Where I’ve built this",
        body:
          "TierraViva AI spans ingestion and mining pipelines, GitOps-managed AWS and Kubernetes infrastructure, analytical processing systems, serving layers such as APIs and web interfaces, and agent-ready biodiversity workflows.",
      },
    ],
    relatedProjectIds: ["tierraviva"],
    keywords: [
      "data platform engineer",
      "big data platform",
      "lakehouse architecture",
      "elastic query scaling",
      "pipeline orchestration",
      "analytics infrastructure",
    ],
  },
  {
    slug: "agent-systems",
    domainId: "agent-systems",
    title: `Agent Systems | ${info.name}`,
    navLabel: "Agent Systems",
    description:
      "Agent systems work by Emmanuel K. Davidson across multi-agent orchestration, model gateways, approval workflows, and operational AI.",
    headline: "Agent systems built for real operations",
    intro:
      "I build agent systems as production infrastructure that can be deployed, observed, governed, and improved over time. The work spans multi-agent orchestration, model gateways, runtime packaging, control surfaces, approval paths, observability, and domain-specific workflows.",
    sections: [
      {
        title: "What the work covers",
        body:
          "Agent systems need orchestration, runtime control, approvals, tool access, and observability around behavior in production. The work covers the stack needed to make automation safe, visible, portable, and useful in real operations.",
        bullets: [
          "Agent workflows deployed on production infrastructure",
          "Multi-agent orchestration, specialist routing, and domain-specific research agents",
          "Model gateway layers with OpenAI-compatible and self-hosted interfaces",
          "Observability, approval loops, health checks, and outcome tracking",
        ],
      },
      {
        title: "Where I’ve built this",
        body:
          "TierraViva work includes multi-agent orchestration with specialist routing, human-in-the-loop approvals, and a compatible model gateway interface. Rusha-Corp hosts a model gateway as an adoption test tenant on the Rusha platform.",
      },
    ],
    relatedProjectIds: ["tierraviva"],
    keywords: [
      "agent systems",
      "ai agents",
      "agentic frameworks",
      "kubernetes",
      "operational ai",
      "llm workflows",
    ],
  },
  {
    slug: "applied-analytics",
    domainId: "applied-analytics",
    title: `Applied Analytics | ${info.name}`,
    navLabel: "Applied Analytics",
    description:
      "Applied analytics work by Emmanuel K. Davidson across dashboards, text-to-SQL assistants, reporting systems, and decision support surfaces.",
    headline: "Analytics surfaces built for real decisions",
    intro:
      "I build interfaces and product surfaces that turn reliable infrastructure, data, and AI capability into reporting, exploration, charting, and decision support for real users.",
    sections: [
      {
        title: "What the work covers",
        body:
          "Applied analytics sits where product delivery meets operational data. It covers dashboards, APIs, AI-assisted analytical interfaces, and domain-specific products that make complex systems usable.",
        bullets: [
          "Dashboard and reporting systems for operational use",
          "Text-to-SQL and chart-generation assistants",
          "Biodiversity and research-oriented data products",
          "APIs and product surfaces that expose analytical capability safely",
        ],
      },
      {
        title: "Where I’ve built this",
        body:
          "TierraViva AI and AMBAND work includes analytics dashboards, biodiversity interfaces, reporting surfaces, and assistant-driven exploratory workflows tied to actual research and decision-support needs.",
      },
    ],
    relatedProjectIds: ["tierraviva"],
    keywords: [
      "applied analytics",
      "analytics dashboard",
      "text to sql",
      "data products",
      "biodiversity analytics",
      "reporting systems",
    ],
  },
];

export const personPage = {
  slug: "emmanuel-davidson",
  title: `${info.name} | Platform Engineer & Architect`,
  navLabel: "About",
  description:
    "Platform engineer and architect building production systems across platform infrastructure, data platforms, and agent operations.",
  headline: `${info.name}`,
  intro:
      "I'm Emmanuel. I build the internal platforms that product teams ship on. My work covers platform engineering, data platforms, agent systems, and applied analytics. I work end to end: architecture, backend, frontend, and DevOps.",
  sections: [
    {
      title: "How I got here",
      body:
        "I started building fintech and legal-tech backends in Nairobi, moved into data reliability and DevOps at scale, and then into platform architecture — designing the systems that other engineers deploy on. The throughline is the same: I build the layer underneath the product.",
    },
    {
      title: "What I build now",
      body:
        "My current work spans TierraViva AI as a biodiversity intelligence platform with built-in agent systems at One World Analytics, Rusha as a multi-tenant deployment platform at Rusha-Corp with Task Master running as a platform tenant, and applied analytics products that put live data in front of operators and decision-makers.",
    },
    {
      title: "What I bring to a team",
      body:
        "I bring platform thinking, delivery discipline, operational visibility, and cost-aware AI experience to teams building complex systems.",
      bullets: [
        "System design, platform boundaries, and operating models",
        "Build and release workflows for services, pipelines, UIs, and tooling",
        "Deployment controls, GitOps delivery, and environment safety",
        "Observability for runtime health, change visibility, and faster response",
        "Reliability guardrails, approval paths, and secure execution",
        "Scaling policy, infrastructure efficiency, and cost-aware growth",
      ],
    },
    {
      title: "Engineering approach",
      body:
        "How I think about building systems — the transferable engineering decisions, not the tools.",
      bullets: [
        "Multi-tenancy is a platform boundary, not an afterthought: isolate early, share deliberately, and make every tenant's blast radius visible",
        "GitOps is the operating model, not just the deploy step: infrastructure, data, and agent configuration all live in Git with drift detection",
        "Autoscaling decisions trade cost for performance explicitly — scale on workload metrics so the scaling signal reflects the real load, not a proxy",
        "Observability is built into the platform, not bolted on: traces, metrics, and logs are available from the first deployment, not added after an incident",
        "Agent systems need governance before capability: approval paths, RBAC, and audit trails are designed first, then the agent's tools are layered on",
        "Cost-awareness is an engineering discipline: measure unit economics per workload, right-size continuously, and make cost visible to the team that owns the workload",
      ],
    },
    {
      title: "What the work delivers",
      body:
        "Concrete outcomes from production systems I have designed, built, and operated.",
      bullets: outcomes.map((o) => `${o.metric} — ${o.context}`),
    },
    {
      title: "Where it has been built",
      body: experiences.map((exp) => `${exp.label}: ${exp.title} (${exp.date})`).join(" · "),
    },
  ],
  relatedProjectIds: ["rusha", "tierraviva", "dremio-oss-fork", "task-master"],
  keywords: [
    "Emmanuel Davidson",
    "platform engineering",
    "cloud architect",
    "kubernetes",
    "gitops",
    "data platforms",
    "agent systems",
  ],
};

export const crawlProjects = projects.map((project) => ({
  id: project.id,
  title: project.title,
  category: project.category,
  metaDescription: project.metaDescription,
  description: project.description,
  capabilities: project.capabilities,
  metric: project.metric,
  year: project.year,
  githubUrl: project.githubUrl,
  liveUrl: project.liveUrl,
}));

/**
 * Consolidated "Domains & Skills" card data for the Person page. Lists all 4
 * canonical domains with a one-line summary and capability chips,
 * and links out to each expertise page. Built from the
 * canonical `domains[]` source of truth so it never drifts from the
 * expertise pages or SeoShell.
 */
export const domainsAndSkillsCard = {
  title: "Domains & Abilities",
  intro:
    "My work breaks down into four domains of expertise. Each domain has transferable engineering abilities and a curated set of capability tags.",
  entries: domains.map((domain) => ({
    domainId: domain.id,
    domainLabel: domain.label,
    domainSummary: domain.summary,
    abilities: domain.abilities,
    expertiseSlug: domain.slug,
    skills: domain.skills,
  })),
};

export const staticRoutePaths = [
  "/",
  "/blog/",
  "/privacy/",
  `/${personPage.slug}/`,
  ...crawlProjects.map((project) => `/projects/${project.id}/`),
];
