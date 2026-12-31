/**
 * Rusha architecture diagrams. Every box and arrow is backed by a line in
 * src/data/data.ts (Rusha project entry), the AGENTS.md evidence map, or a
 * public repository of the Rusha-Corp org. Tool names stay off the
 * drawing; the site rule is skills, not tools.
 */
import { Diagram, grid } from './svg.mts';

const g = grid(3, 164); // three 168px columns; a 164px gap leaves room for a label on a horizontal arrow

const context = new Diagram({
  id: 'rusha-context',
  title: 'Rusha in its surroundings',
  desc: 'Rusha as one box. A developer pushes code to a source repository, the repository signals Rusha, Rusha hosts tenant workloads such as the LLM gateway and Task Master, and an operator tracks work packets in Task Master.',
});
const dev = context.node({ id: 'dev', kind: 'person', x: g.x(0), y: 84, w: g.w(), title: 'Developer', sub: 'writes a tenant\'s code' });
const repo = context.node({ id: 'repo', kind: 'external', x: g.x(1), y: 84, w: g.w(), title: 'Source repository', sub: 'tenant code on a git host' });
context.boundary({ id: 'platform', x: g.x(1) - 20, y: 292, w: g.x(2) + g.w() - g.x(1) + 40, h: 0, label: 'Rusha platform', labelAt: 190 });
const platform = context.node({ id: 'rusha', kind: 'service', x: g.x(1), y: 324, w: g.w(), title: 'Rusha platform', sub: 'builds, deploys and operates tenants on Kubernetes' });
const gateway = context.node({ id: 'gw', kind: 'tenant', x: g.x(2), y: 324, w: g.w(), title: 'LLM gateway', sub: 'model gateway service' });
const master = context.node({ id: 'tm', kind: 'tenant', x: g.x(2), y: 470, w: g.w(), title: 'Task Master', sub: 'work-packet tracker' });
const operator = context.node({ id: 'op', kind: 'person', x: g.x(0), y: 470, w: g.w(), title: 'Operator', sub: 'tracks work packets' });
context.boundaries[0].box.h = master.y + master.h + 24 - 292;

context.edge({ from: ['dev', 'right'], to: ['repo', 'left'], label: 'pushes code', style: 'sync' });
context.edge({ from: ['repo', 'bottom'], to: ['rusha', 'top'], label: 'push signal', style: 'event' });
context.edge({ from: ['rusha', 'right'], to: ['gw', 'left'], label: 'hosts', style: 'dep' });
context.edge({ from: ['rusha', 'bottom'], to: ['tm', 'top'], label: 'hosts', style: 'dep' });
context.edge({ from: ['op', 'right'], to: ['tm', 'left'], label: 'tracks work packets', style: 'sync' });
void dev;

/**
 * Container view: the eight services inside one boundary, in the order of the
 * recorded sentence "building, validating, deploying, and operating", with
 * billing last. Columns are hand-placed (176px boxes, 80px gaps) so the
 * validating services gate, scan and verify fan out from build and fan back
 * into deploy; api sits beside build as the box the request arrives at.
 */
const services = new Diagram({
  id: 'rusha-services',
  title: 'What a delivery passes through inside Rusha',
  desc: 'A developer or operator requests a delivery at the API and console. Inside the Rusha platform the delivery goes from build through the validating services gate, scan and verify to deploy, then on to pod-monitor and billing.',
});
const sCol = [104, 360, 616]; // column x positions, 176px wide
const sW = 176;
const requester = services.node({ id: 'requester', kind: 'person', x: 72, y: 78, w: 240, title: 'Developer or operator' });
const api = services.node({ id: 'api', kind: 'service', x: sCol[0], y: 328, w: sW, title: 'api', sub: 'API and console; streams logs in real time' });
const build = services.node({ id: 'build', kind: 'service', x: sCol[1], y: api.y + api.h / 2 - 23, w: sW, title: 'build' });
const gate = services.node({ id: 'gate', kind: 'service', x: sCol[0], y: 520, w: sW, title: 'gate' });
const scan = services.node({ id: 'scan', kind: 'service', x: sCol[1], y: 520, w: sW, title: 'scan' });
const verify = services.node({ id: 'verify', kind: 'service', x: sCol[2], y: 520, w: sW, title: 'verify' });
const deploy = services.node({ id: 'deploy', kind: 'service', x: sCol[1], y: 640, w: sW, title: 'deploy' });
const podmon = services.node({ id: 'pod-monitor', kind: 'service', x: sCol[1], y: 772, w: sW, title: 'pod-monitor' });
const billing = services.node({ id: 'billing', kind: 'service', x: sCol[0], y: 772, w: sW, title: 'billing' });
services.boundary({ id: 'platform', x: 24, y: 300, w: 832, h: 0, label: 'Rusha platform' });
services.boundaries[0].box.h = podmon.y + podmon.h + 22 - 300;

services.edge({ from: ['requester', 'bottom'], to: ['api', 'top'], label: 'requests a delivery', style: 'sync' });
services.edge({ from: ['api', 'right'], to: ['build', 'left'], label: 'then', style: 'flow' });
// The three validating services hang off build: scan straight down, gate and verify via a turn just below build.
services.edge({ from: ['build', 'bottom'], to: ['scan', 'top'], label: 'then', style: 'flow' });
services.edge({ from: ['build', 'bottom'], to: ['gate', 'top'], label: 'then', style: 'flow', exit: 90 });
services.edge({ from: ['build', 'bottom'], to: ['verify', 'top'], label: 'then', style: 'flow', exit: 90 });
services.edge({ from: ['gate', 'bottom'], to: ['deploy', 'left'], label: 'then', style: 'flow', exit: 40 });
services.edge({ from: ['scan', 'bottom'], to: ['deploy', 'top'], label: 'then', style: 'flow' });
services.edge({ from: ['verify', 'bottom'], to: ['deploy', 'right'], label: 'then', style: 'flow', exit: 40 });
services.edge({ from: ['deploy', 'bottom'], to: ['pod-monitor', 'top'], label: 'then', style: 'flow' });
services.edge({ from: ['pod-monitor', 'left'], to: ['billing', 'right'], label: 'then', style: 'flow' });
void requester;

/**
 * Deployment view: two tenant namespaces on one cluster, with the platform's
 * shared parts in a strip below the tenants so each arrow has a straight run
 * for its label. The secrets vault and the Rusha platform sit outside the
 * cluster. "gateway" is the Task Master gateway box.
 */
const isolation = new Diagram({
  id: 'rusha-isolation',
  title: 'How tenants stay separated on one cluster',
  desc: 'Two tenants share one Kubernetes cluster in separate namespaces: Task Master with its api, web and gateway services, and the LLM gateway. Ingress and TLS, a secrets sync and network policy sit in the cluster outside the namespaces. The secrets sync reads a vault outside the cluster and delivers secrets to both tenants, and the Rusha platform deploys and monitors Task Master through its gateway.', });
const vault = isolation.node({ id: 'vault', kind: 'external', x: 474, y: 824, w: 160, title: 'Secrets vault' });
const rushaPlatform = isolation.node({ id: 'platform', kind: 'service', x: 464, y: 84, w: 180, title: 'Rusha platform' });
isolation.boundary({ id: 'cluster', x: 24, y: 326, w: 832, h: 382, label: 'Kubernetes cluster' });
// One vertical spine at the gateway's centre: Rusha platform above the cluster, Secrets sync and the vault below it.
// Ingress and TLS sits left of the Task Master namespace so its arrow runs straight into the gateway's side.
isolation.boundary({ id: 'tm-ns', x: 228, y: 358, w: 578, h: 196, label: 'Task Master namespace' });
const tmGw = isolation.node({ id: 'tm-gw', kind: 'tenant', x: 484, y: 390, w: 140, title: 'gateway' });
const tmApi = isolation.node({ id: 'tm-api', kind: 'tenant', x: 664, y: 390, w: 140, title: 'api' });
const tmWeb = isolation.node({ id: 'tm-web', kind: 'tenant', x: 286, y: 460, w: 140, title: 'web' });
isolation.boundary({ id: 'llm-ns', x: 46, y: 592, w: 176, h: 94, label: 'LLM gateway namespace' });
const llm = isolation.node({ id: 'llm', kind: 'tenant', x: 68, y: 618, w: 130, title: 'LLM gateway' });
const sync = isolation.node({ id: 'sync', kind: 'service', x: 474, y: 618, w: 160, title: 'Secrets sync' });
const ingress = isolation.node({ id: 'ingress', kind: 'service', x: 46, y: 390, w: 168, title: 'Ingress and TLS' });
const policy = isolation.node({ id: 'policy', kind: 'service', x: 654, y: 618, w: 160, title: 'Network policy' });

isolation.edge({ from: ['sync', 'bottom'], to: ['vault', 'top'], label: 'reads secrets', style: 'sync' });
isolation.edge({ from: ['sync', 'top'], to: ['tm-gw', 'bottom'], label: 'delivers secrets', style: 'event' });
isolation.edge({ from: ['ingress', 'right'], to: ['tm-gw', 'left'], label: 'routes traffic', style: 'sync' });
isolation.edge({ from: ['policy', 'top'], to: ['tm-api', 'bottom'], label: 'restricts traffic', style: 'dep' });
isolation.edge({ from: ['platform', 'bottom'], to: ['tm-gw', 'top'], label: 'deploys and monitors', style: 'dep' });
isolation.edge({ from: ['sync', 'left'], to: ['llm', 'right'], label: 'delivers secrets', style: 'event' });
void [llm, tmWeb];

export const rusha = [context, services, isolation];
