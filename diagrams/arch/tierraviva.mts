/**
 * TierraViva AI architecture diagrams. Every box and arrow is backed by a
 * line of the project record in src/data/data.ts ("TierraViva AI"), the
 * AGENTS.md evidence map, or a public repository. Tool names stay off the
 * drawing; the site rule is skills, not tools.
 */
import { Diagram } from './svg.mts';

const pipeline = new Diagram({
  id: 'tierraviva-pipeline',
  title: "From source data to served results",
  desc: "Source data enters the ingest and mining pipelines, is validated, processed and stored in the lakehouse, then modelled or served: the query-serving layer feeds the APIs and web UIs that serve an analyst; the transformation layers feed domain models such as the Cali Fund allocation model.",
});
pipeline.boundary({ id: 'platform', x: 24, y: 250, w: 832, h: 707, label: "TierraViva platform on Amazon Web Services", labelAt: 14 });
pipeline.node({ id: 'sources', kind: 'external', x: 664, y: 84, w: 168, title: "Source data", sub: "policy, biodiversity, patent and research data" });
pipeline.node({ id: 'ingest', kind: 'service', x: 664, y: 340, w: 168, title: "Ingest and mining pipelines", sub: undefined });
pipeline.node({ id: 'quality', kind: 'service', x: 356, y: 340, w: 168, title: "Data quality validation", sub: "a pipeline concern" });
pipeline.node({ id: 'processing', kind: 'service', x: 48, y: 340, w: 168, title: "Distributed processing", sub: undefined });
pipeline.node({ id: 'transformation', kind: 'service', x: 356, y: 560, w: 168, title: "Transformation layers", sub: undefined });
pipeline.node({ id: 'lakehouse', kind: 'store', x: 48, y: 560, w: 168, title: "Lakehouse storage", sub: "transactional" });
pipeline.node({ id: 'models', kind: 'service', x: 664, y: 560, w: 168, title: "Domain models", sub: "including the Cali Fund allocation model" });
pipeline.node({ id: 'apis', kind: 'service', x: 356, y: 806, w: 168, title: "APIs and web UIs", sub: undefined });
pipeline.node({ id: 'query', kind: 'service', x: 48, y: 806, w: 168, title: "Query-serving layer", sub: "two executor tiers, scale to zero when idle" });
pipeline.node({ id: 'analyst', kind: 'person', x: 356, y: 985, w: 168, title: "Analyst", sub: undefined });
pipeline.edge({ from: ['sources', 'bottom'], to: ['ingest', 'top'], label: "source data", style: 'flow' });
pipeline.edge({ from: ['ingest', 'left'], to: ['quality', 'right'], label: "checks", style: 'flow' });
pipeline.edge({ from: ['quality', 'left'], to: ['processing', 'right'], label: "processes", style: 'flow' });
pipeline.edge({ from: ['processing', 'bottom'], to: ['lakehouse', 'top'], label: "stores", style: 'flow' });
pipeline.edge({ from: ['lakehouse', 'right'], to: ['transformation', 'left'], label: "transforms", style: 'flow' });
pipeline.edge({ from: ['transformation', 'right'], to: ['models', 'left'], label: "feeds", style: 'flow' });
pipeline.edge({ from: ['lakehouse', 'bottom'], to: ['query', 'top'], label: "serves queries", style: 'flow' });
pipeline.edge({ from: ['query', 'right'], to: ['apis', 'left'], label: "serves", style: 'flow' });
pipeline.edge({ from: ['apis', 'bottom'], to: ['analyst', 'top'], label: "results", style: 'flow' });


const deployment = new Diagram({
  id: 'tierraviva-deployment',
  title: "Where the platform runs and what guards it",
  desc: "All infrastructure runs on Amazon Web Services with GitOps delivery, which delivers the ingest and mining pipelines, query serving, the APIs and web UIs and the agent workloads inside the Kubernetes workloads boundary, where RBAC gates the agent operations with secrets held in a vault.",
});
deployment.boundary({ id: 'aws', x: 24, y: 106, w: 832, h: 674, label: "Amazon Web Services infrastructure", labelAt: 14 });
deployment.boundary({ id: 'k8s', x: 350, y: 144, w: 480, h: 423, label: "Kubernetes workloads", labelAt: 14 });
deployment.node({ id: 'gitops', kind: 'service', x: 48, y: 210, w: 150, title: "GitOps delivery", sub: "delivers all infrastructure" });
deployment.node({ id: 'ingest-wl', kind: 'service', x: 372, y: 210, w: 168, title: "Ingest and mining pipelines", sub: undefined });
deployment.node({ id: 'query-wl', kind: 'service', x: 640, y: 210, w: 168, title: "Query-serving layer", sub: "two executor tiers, scale to zero when idle" });
deployment.node({ id: 'agents-wl', kind: 'service', x: 372, y: 430, w: 168, title: "Agent workloads", sub: "run inside Kubernetes security contexts" });
deployment.node({ id: 'apis-wl', kind: 'service', x: 640, y: 430, w: 168, title: "APIs and web UIs", sub: undefined });
deployment.node({ id: 'rbac', kind: 'service', x: 640, y: 670, w: 168, title: "RBAC", sub: "gates agent operations" });
deployment.node({ id: 'vault', kind: 'service', x: 48, y: 440, w: 150, title: "Secrets vault", sub: "lifecycle management" });
deployment.edge({ from: ['gitops', 'right'], to: ['ingest-wl', 'left'], label: "delivers", style: 'dep' });
deployment.edge({ from: ['gitops', 'top'], to: ['query-wl', 'top'], label: "delivers", style: 'dep' });
deployment.edge({ from: ['gitops', 'bottom'], to: ['agents-wl', 'top'], label: "delivers", style: 'dep' });
deployment.edge({ from: ['gitops', 'bottom'], to: ['apis-wl', 'top'], label: "delivers", style: 'dep' });
deployment.edge({ from: ['rbac', 'top'], to: ['agents-wl', 'bottom'], label: "gates operations", style: 'dep' });


const agents = new Diagram({
  id: 'tierraviva-agents',
  title: "How an agent request is approved and watched",
  desc: "An analyst sends a request to the model gateway, which routes it to the agent orchestrator and calls model providers outside the platform; the orchestrator assigns specialist agents after asking a human approver and checking permission with RBAC, records its actions to observability, and returns the specialists results.",
});
agents.boundary({ id: 'platform', x: 24, y: 250, w: 832, h: 616, label: "TierraViva platform on Amazon Web Services", labelAt: 14 });
agents.node({ id: 'analyst', kind: 'person', x: 388, y: 84, w: 150, title: "Analyst", sub: undefined });
agents.node({ id: 'providers', kind: 'external', x: 678, y: 84, w: 150, title: "Model providers", sub: undefined });
agents.node({ id: 'gateway', kind: 'service', x: 388, y: 300, w: 150, title: "Model gateway", sub: "compatible interface" });
agents.node({ id: 'approver', kind: 'person', x: 48, y: 484, w: 150, title: "Human approver", sub: "approval flows" });
agents.node({ id: 'orchestrator', kind: 'service', x: 388, y: 474, w: 150, title: "Agent orchestrator", sub: "multi-agent orchestration" });
agents.node({ id: 'specialists', kind: 'service', x: 678, y: 474, w: 150, title: "Specialist agents", sub: "specialist routing" });
agents.node({ id: 'observability', kind: 'service', x: 388, y: 746, w: 150, title: "Observability", sub: undefined });
agents.node({ id: 'rbac', kind: 'service', x: 678, y: 756, w: 150, title: "RBAC", sub: "gates agent operations" });
agents.edge({ from: ['analyst', 'bottom'], to: ['gateway', 'top'], label: "sends a request", style: 'sync' });
agents.edge({ from: ['gateway', 'bottom'], to: ['orchestrator', 'top'], label: "routes", style: 'sync' });
agents.edge({ from: ['gateway', 'right'], to: ['providers', 'bottom'], label: "calls a model", style: 'sync' });
agents.edge({ from: ['orchestrator', 'left'], to: ['approver', 'top'], label: "asks approval", style: 'sync' });
agents.edge({ from: ['approver', 'right'], to: ['orchestrator', 'left'], label: "approves", style: 'sync' });
agents.edge({ from: ['orchestrator', 'right'], to: ['specialists', 'left'], label: "assigns", style: 'sync' });
agents.edge({ from: ['specialists', 'top'], to: ['orchestrator', 'right'], label: "returns results", style: 'sync' });
agents.edge({ from: ['orchestrator', 'bottom'], to: ['rbac', 'left'], label: "checks permission", style: 'sync' });
agents.edge({ from: ['orchestrator', 'bottom'], to: ['observability', 'top'], label: "records actions", style: 'event' });

export const tierraviva = [pipeline, deployment, agents];
