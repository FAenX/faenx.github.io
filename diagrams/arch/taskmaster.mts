/**
 * Task Master architecture diagrams. Every box and arrow is backed by a line
 * of the project record in src/data/data.ts ("Task Master"): a three-service
 * tenant on the Rusha platform, tracking work packets through the phases of
 * the contract-driven engineering protocol with evidence attached.
 */
import { Diagram } from './svg.mts';

/* ------------------------------------------------------------------ */
/* 1. The tenant on the platform                                       */
/* ------------------------------------------------------------------ */

const tenant = new Diagram({
  id: 'task-master-tenant',
  title: 'Task Master as a tenant on Rusha',
  desc: 'Task Master runs on the Rusha platform as a tenant with gateway, web and api services; an operator tracks work packets through the web service, and the api service keeps each packet\'s records in the work-packet store.',
});

// The boundary sits left of the boxes by 22px; its height is set once the boxes exist.
tenant.boundary({ id: 'tenant-box', x: 322, y: 196, w: 534, h: 0, label: 'Task Master tenant' });

// Outside: the operator on the left, the host platform above.
const op = tenant.node({ id: 'op', kind: 'person', x: 24, y: 240, w: 150, title: 'Operator', sub: 'tracks work packets' });
const platform = tenant.node({
  id: 'platform', kind: 'service', x: 548, y: 78, w: 160, title: 'Rusha platform',
  sub: 'Task Master runs on it as a tenant',
});

// Inside: two columns. The api service and the store share the lower row so
// the reads-and-writes arrow is a straight horizontal line.
const web = tenant.node({ id: 'web', kind: 'tenant', x: 344, y: 240, w: 160, title: 'Web', sub: 'operator interface' });
const gw = tenant.node({ id: 'gw', kind: 'tenant', x: 674, y: 240, w: 160, title: 'Gateway', sub: 'service for routing' });
const api = tenant.node({
  id: 'api', kind: 'tenant', x: 344, y: 450, w: 160, title: 'API',
  sub: 'work-packet records and state transitions',
});
const packets = tenant.node({
  id: 'packets', kind: 'store', x: 674, y: 450, w: 160, title: 'Work packets',
  sub: 'decision records, spec files, commit references',
});
tenant.boundaries[0].box.h = packets.y + packets.h + 22 - 196;

tenant.edge({ from: ['platform', 'bottom'], to: ['gw', 'top'], label: 'hosts', style: 'dep' });
tenant.edge({ from: ['op', 'right'], to: ['web', 'left'], label: 'tracks packets', style: 'sync' });
tenant.edge({ from: ['web', 'right'], to: ['gw', 'left'], label: 'sends to', style: 'sync' });
tenant.edge({ from: ['gw', 'bottom'], to: ['api', 'top'], label: 'routes', style: 'sync' });
tenant.edge({ from: ['api', 'right'], to: ['packets', 'left'], label: 'reads and writes', style: 'sync' });

/* ------------------------------------------------------------------ */
/* 2. The life of a work packet                                        */
/* ------------------------------------------------------------------ */

const packet = new Diagram({
  id: 'task-master-packet',
  title: 'The life of a work packet',
  desc: 'A work packet moves through the four phases of the protocol in order, spec, implementation, verification and handoff, with decision records, spec files and commit references attached as evidence.',
});

// Four phases in one row. "Implementation" needs a 14-character title line,
// so the boxes are sized to their titles; the 68px gaps fit a "then" label.
// Every box has a one-line title and a one-line sub, so the row arrows run straight.
const phase = (i: number, x: number, w: number, title: string, sub: string) =>
  packet.node({ id: `p${i}`, kind: 'service', x, y: 84, w, title, sub });

phase(1, 24, 124, '1. Spec', 'a spec file');
phase(2, 216, 190, '2. Implementation', 'commit references');
phase(3, 474, 168, '3. Verification', 'a packet phase');
phase(4, 710, 146, '4. Handoff', 'a packet phase');

for (let i = 1; i < 4; i++) {
  packet.edge({ from: [`p${i}`, 'right'], to: [`p${i + 1}`, 'left'], label: 'then', style: 'flow' });
}

// The evidence store below the phases. The dep arrow leaves the first phase
// and jogs to the store's centre; a straight drop would have no room for its label.
const evidence = packet.node({
  id: 'evidence', kind: 'store', x: 300, y: 263, w: 280, title: 'Evidence',
  sub: 'decision records, spec files and commit references',
});
packet.edge({ from: ['p1', 'bottom'], to: ['evidence', 'top'], label: 'attached at every phase', style: 'dep' });

export const taskmaster = [tenant, packet];
