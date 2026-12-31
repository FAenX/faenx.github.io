/**
 * Article figures. Every box and arrow label is a line of the article the
 * figure belongs to (src/content/blog/<slug>.md); the figure adds no claim.
 * Product names stay off the drawing (the site rule is skills, not tools):
 * "autoscaler", "secrets vault", "sync controller", "validators".
 */
import { Diagram, grid } from './svg.mts';

/** Two 196px columns on the 880px canvas: a 324px gap leaves room for a label on a horizontal arrow. */
const COL = [72, 592];
const W = 196;

/**
 * "Why We Deleted Our Metrics Exporter". The scaling signal travelled
 * coordinator -> exporter -> autoscaler and counted running jobs, which are
 * zero without executors; the coordinator now publishes how many executors it
 * wants and the autoscaler scales to that number.
 */
const exporter = new Diagram({
  id: 'article-metrics-exporter',
  title: 'Why the exporter never scaled up from zero',
  desc: 'Top: with the exporter, the autoscaler read a count of running jobs, which stays at zero while no executor runs, so nothing scales up. Bottom: the coordinator publishes how many executors it wants and the autoscaler scales to that number.',
});
exporter.boundary({ id: 'old', x: 40, y: 84, w: 800, h: 0, label: 'With the exporter: a loop with no way in' });
const coord1 = exporter.node({ id: 'coord1', kind: 'service', x: COL[0], y: 124, w: W, title: 'Query coordinator', sub: 'holds the job queue' });
const exp = exporter.node({ id: 'exp', kind: 'service', x: COL[1], y: 124, w: W, title: 'Metrics exporter', sub: 'sidecar, later deleted' });
const scaler1 = exporter.node({ id: 'scaler1', kind: 'infra', x: COL[1], y: 430, w: W, title: 'Autoscaler', sub: 'reads one metric' });
const exec1 = exporter.node({ id: 'exec1', kind: 'service', x: COL[0], y: 430, w: W, title: 'Executors', sub: 'zero when idle' });
exporter.boundaries[0].box.h = exec1.y + exec1.h + 24 - 84;
exporter.edge({ from: ['coord1', 'right'], to: ['exp', 'left'], label: 'every job pending', style: 'sync' });
exporter.edge({ from: ['exp', 'bottom'], to: ['scaler1', 'top'], label: 'running jobs: 0', style: 'sync' });
exporter.edge({ from: ['scaler1', 'left'], to: ['exec1', 'right'], label: 'scales on that count', style: 'sync' });
exporter.edge({ from: ['coord1', 'bottom'], to: ['exec1', 'top'], label: 'need executors to run', style: 'dep' });

exporter.boundary({ id: 'new', x: 40, y: 556, w: 800, h: 0, label: "With the coordinator's own gauge: the loop is broken" });
const coord2 = exporter.node({ id: 'coord2', kind: 'service', x: COL[0], y: 596, w: W, title: 'Query coordinator', sub: 'knows the queue' });
const scaler2 = exporter.node({ id: 'scaler2', kind: 'infra', x: COL[1], y: 596, w: W, title: 'Autoscaler', sub: 'reads the gauge' });
const exec2 = exporter.node({ id: 'exec2', kind: 'service', x: COL[1], y: 896, w: W, title: 'Executors', sub: 'start from zero' });
exporter.boundaries[1].box.h = exec2.y + exec2.h + 24 - 556;
exporter.edge({ from: ['coord2', 'right'], to: ['scaler2', 'left'], label: 'how many executors it wants', style: 'sync' });
exporter.edge({ from: ['scaler2', 'bottom'], to: ['exec2', 'top'], label: 'scales to that number', style: 'sync' });

/**
 * "Your Golden Path Is Only as Good as Its Exceptions". The standard route
 * takes a secret from the vault, through the sync controller, into a cluster
 * secret and into the service pod. The signing key takes its own lane: the
 * account controller reads it from the vault directly, and a contract
 * records why.
 */
const golden = new Diagram({
  id: 'article-golden-path',
  title: 'Where the signing key travels',
  desc: 'A service secret goes from the secrets vault through the sync controller into a cluster secret and is mounted by the service pod. The account controller reads the signing key from the vault directly, follows the contract that records the exception, and the key is never synced into a cluster secret.',
});
golden.boundary({ id: 'cluster', x: 40, y: 84, w: 800, h: 0, label: 'Rusha platform' });
const vault = golden.node({ id: 'vault', kind: 'external', x: COL[0], y: 124, w: W, title: 'Secrets vault', sub: 'holds every secret' });
const sync = golden.node({ id: 'sync', kind: 'infra', x: COL[1], y: 124, w: W, title: 'Sync controller', sub: 'the standard route' });
const store = golden.node({ id: 'store', kind: 'store', x: COL[1], y: 430, w: W, title: 'Cluster secret', sub: 'readable in its namespace' });
const pod = golden.node({ id: 'pod', kind: 'service', x: COL[1], y: 730, w: W, title: 'Service pod', sub: 'uses it at startup' });
const controller = golden.node({ id: 'controller', kind: 'service', x: COL[0], y: 730, w: W, title: 'Account controller', sub: 'key stays in memory' });
const contract = golden.node({ id: 'contract', kind: 'store', x: 332, y: 430, w: W, title: 'Contract', sub: 'writes the exception down' });
golden.boundaries[0].box.h = pod.y + pod.h + 24 - 84;
golden.edge({ from: ['vault', 'right'], to: ['sync', 'left'], label: 'syncs each secret', style: 'sync' });
golden.edge({ from: ['sync', 'bottom'], to: ['store', 'top'], label: 'into a cluster secret', style: 'sync' });
golden.edge({ from: ['store', 'bottom'], to: ['pod', 'top'], label: 'mounted at startup', style: 'sync' });
golden.edge({ from: ['vault', 'bottom'], to: ['controller', 'top'], label: 'reads the signing key directly', style: 'event' });
golden.edge({ from: ['controller', 'top'], to: ['contract', 'bottom'], label: 'follows the contract', style: 'dep' });

/**
 * "Your Engineering Records Are a Production System". A work packet carries
 * records; validators run over them and only valid records merge into the
 * record store. A grooming check, still in design, would read the store on
 * demand and send corrections back as packets.
 */
const records = new Diagram({
  id: 'article-records',
  title: 'How records enter the store and how rot is found',
  desc: 'A work packet carries a spec, decisions and evidence to the validators; only valid records merge into the record store. A grooming check, still in design, would read the whole store on demand and send corrections back as packets.',
});
records.boundary({ id: 'store-boundary', x: 40, y: 84, w: 800, h: 0, label: 'The record store' });
const packet = records.node({ id: 'packet', kind: 'service', x: COL[0], y: 124, w: W, title: 'Work packet', sub: 'carries the records' });
const validators = records.node({ id: 'validators', kind: 'infra', x: COL[1], y: 124, w: W, title: 'Validators', sub: 'types, references, lineage' });
const recordStore = records.node({ id: 'records', kind: 'store', x: COL[1], y: 450, w: W, title: 'Record store', sub: 'what merged' });
const grooming = records.node({ id: 'grooming', kind: 'infra', x: COL[0], y: 450, w: W, title: 'Grooming check', sub: 'still in design' });
records.boundaries[0].box.h = recordStore.y + recordStore.h + 24 - 84;
records.edge({ from: ['packet', 'right'], to: ['validators', 'left'], label: 'spec, decisions, evidence', style: 'sync' });
records.edge({ from: ['validators', 'bottom'], to: ['records', 'top'], label: 'only valid records merge', style: 'sync' });
records.edge({ from: ['records', 'left'], to: ['grooming', 'right'], label: 'walked on demand', style: 'event' });
records.edge({ from: ['grooming', 'top'], to: ['packet', 'bottom'], label: 'fixes go back as packets', style: 'event' });

/**
 * "Enterprise sign-in and authorization" (guide, in drafting). The customer's
 * identity provider vouches for the employee; the platform's identity broker
 * trusts it for that customer's domain only, creates the platform account at
 * first sign-in, and issues tokens that carry the user's current organization
 * memberships, which the application reads instead of keeping a role table.
 */
const signin = new Diagram({
  id: 'article-enterprise-sign-in',
  title: 'Who vouches for what at sign-in',
  desc: 'The identity broker sends the sign-in to the customer\'s identity provider, which vouches for the employee; the broker then creates the platform account at the employee\'s first sign-in and issues a token carrying the user\'s current permissions, which the application reads, granting access when a membership matches and refusing it otherwise.',
});

signin.boundary({ id: 'customer', x: 40, y: 84, w: 260, label: 'The customer' });
const employee = signin.node({ id: 'employee', kind: 'person', x: COL[0], y: 124, w: W, title: 'Employee', sub: 'signs in with a work address' });
const provider = signin.node({ id: 'provider', kind: 'external', x: COL[0], y: 830, w: W, title: "Customer's identity provider", sub: 'the employee signs in here; holds the roles' });
signin.boundaries[0].box.h = provider.y + provider.h + 24 - 84;

signin.boundary({ id: 'platform', x: 548, y: 84, w: 308, label: 'The platform' });
const app = signin.node({ id: 'app', kind: 'service', x: COL[1], y: 124, w: W, title: 'Application', sub: 'reads each token; keeps no role table' });
const broker = signin.node({ id: 'broker', kind: 'service', x: COL[1], y: 490, w: W, title: 'Identity broker', sub: "trusts the provider for the customer's domain only" });
const account = signin.node({ id: 'account', kind: 'store', x: COL[1], y: 830, w: W, title: 'Platform account', sub: "created at first sign-in; no password" });
signin.boundaries[1].box.h = account.y + account.h + 24 - 84;

signin.edge({ from: [broker.id, 'left'], to: [provider.id, 'top'], label: '1. sign-in sent to the provider', style: 'sync' });
signin.edge({ from: [provider.id, 'right'], to: [broker.id, 'bottom'], label: '2. vouches for the employee', style: 'sync', exit: 230, approach: 8 });
signin.edge({ from: [broker.id, 'bottom'], to: [account.id, 'top'], label: '3. creates the account', style: 'flow' });
signin.edge({ from: [broker.id, 'top'], to: [app.id, 'bottom'], label: '4. token: permissions', style: 'flow' });
signin.edge({ from: [app.id, 'left'], to: [employee.id, 'right'], label: '5. access on a match', style: 'flow' });

/**
 * "Architecting enterprise sign-in and authorization" (guide), second
 * question: how a change in an employee's role reaches the application with
 * no manual step. Two routes, each in its own labelled boundary, as the
 * article's "Authorization" section describes them: an ordinary change
 * travels to the next token; a high-risk removal or a departure ends the
 * session once the broker is told, and every application signs out.
 */
const rolechange = new Diagram({
  id: 'article-role-change',
  title: 'A role change reaches the app',
  desc: 'Two routes from a role change in the customer\'s directory: an ordinary change reaches the broker by a push or at the next sign-in, is mapped, and is carried by the next token to the application, which grants access on a match and refuses it otherwise; a high-risk removal or a departure ends the session at once and every application of that session signs out.',
});

const RW = 150;
const RX = [24, 251, 478, 705];
rolechange.boundary({ id: 'customer', x: 24, y: 84, w: 832, label: 'The customer' });
const change = rolechange.node({ id: 'rc1', kind: 'external', x: 365, y: 124, w: RW, title: '1. Role changes', sub: 'in the customer\'s directory' });
rolechange.boundaries[0].box.h = change.y + change.h + 24 - 84;

rolechange.boundary({ id: 'ordinary', x: 24, y: 440, w: 832, label: 'The platform: an ordinary change', labelAt: 470 });
const o2 = rolechange.node({ id: 'ro2', kind: 'service', x: RX[0], y: 480, w: RW, title: '2. Broker told', sub: 'nobody types the change in' });
rolechange.node({ id: 'ro3', kind: 'service', x: RX[1], y: 480, w: RW, title: '3. Role mapped', sub: 'to a permission; others grant nothing' });
rolechange.node({ id: 'ro4', kind: 'service', x: RX[2], y: 480, w: RW, title: '4. Next token', sub: 'carries the change; valid for five minutes' });
rolechange.node({ id: 'ro5', kind: 'service', x: RX[3], y: 480, w: RW, title: '5. App reads token', sub: 'on each request; keeps no role table' });
const o6 = rolechange.node({ id: 'ro6', kind: 'service', x: RX[0], y: 755, w: RW, title: '6. Access follows', sub: 'granted on a match, refused otherwise' });
rolechange.boundaries[1].box.h = o6.y + o6.h + 24 - 440;

rolechange.boundary({ id: 'removal', x: 24, y: 905, w: 832, label: 'The platform: a high-risk removal or a departure, once the broker is told' });
const r7 = rolechange.node({ id: 'rr7', kind: 'service', x: RX[0], y: 945, w: RW, title: '7. Session ended', sub: 'at once, by the broker' });
const r8 = rolechange.node({ id: 'rr8', kind: 'service', x: RX[1], y: 945, w: RW, title: '8. Sign-out', sub: 'every application of that session' });
rolechange.boundaries[2].box.h = r8.y + r8.h + 24 - 905;

rolechange.edge({ from: ['rc1', 'bottom'], to: ['ro2', 'top'], label: 'push, or at sign-in', style: 'sync' });
rolechange.edge({ from: ['ro2', 'right'], to: ['ro3', 'left'], label: 'then', style: 'flow', exit: 6, approach: 6 });
rolechange.edge({ from: ['ro3', 'right'], to: ['ro4', 'left'], label: 'then', style: 'flow', exit: 6, approach: 6 });
rolechange.edge({ from: ['ro4', 'right'], to: ['ro5', 'left'], label: 'then', style: 'flow', exit: 6, approach: 6 });
rolechange.edge({ from: ['ro5', 'bottom'], to: ['ro6', 'top'], label: 'then', style: 'flow', exit: 6, approach: 6 });
rolechange.edge({ from: ['rr7', 'right'], to: ['rr8', 'left'], label: 'then', style: 'flow', exit: 6, approach: 6 });

/**
 * "Adding one column" (guide, in drafting). First question: what one new
 * column touches in a data platform. Nine areas in a 3x3 grid, in three
 * bands: the data (the source, the tables, the earlier rows), the change
 * (access rules, the transformation code and its tests) and the running
 * system (metadata and quality, the consumers, the operational plan).
 * Only the data path is drawn as arrows; the other areas are named by
 * their box, because their connection to the column is not a flow.
 */
const column = new Diagram({
  id: 'article-one-column-areas',
  title: 'One column, nine areas to change',
  desc: 'A new field arrives from a source with a request limit, the stored tables are altered and earlier rows are backfilled, the transformation code and its tests change and the column is served to consumers, while access rules, metadata and quality checks and operations are each set for the same column.',
});
const GX = [24, 355, 686];
const GW = 170;
const GY = [124, 390, 680];
column.boundary({ id: 'band-data', x: 12, y: 92, w: 856, h: 172, label: 'The data' });
column.boundary({ id: 'band-change', x: 12, y: 358, w: 856, h: 196, label: 'The change' });
column.boundary({ id: 'band-running', x: 12, y: 648, w: 856, h: 196, label: 'The running system' });
const g = (id: string, c: number, r: number, kind: 'external' | 'service' | 'tenant' | 'store', title: string, sub: string) =>
  column.node({ id, kind, x: GX[c], y: GY[r], w: GW, title, sub });
g('src', 0, 0, 'external', 'Source and its limits', "the field's origin; a limited request rate");
g('tbl', 1, 0, 'store', 'Tables altered', 'staging and target, in a migration');
g('hist', 2, 0, 'store', 'Earlier rows', 'lack the column until backfilled');
g('acl', 0, 1, 'service', 'Access rules', 'who may read the new field');
g('code', 1, 1, 'service', 'Transformation code', 'logic for the column; merges with other work');
g('tests', 2, 1, 'service', 'Tests and delivery', 'unit tests rewritten; test environment; pipeline');
g('meta', 0, 2, 'store', 'Metadata and quality', 'lineage, documentation, checks on the values');
g('users', 1, 2, 'tenant', 'Consumers and exports', 'dashboards, applications, exports');
g('ops', 2, 2, 'service', 'Operations', 'cost, query speed, alerts, rollback plan');

column.edge({ from: ['src', 'right'], to: ['tbl', 'left'], label: 'new field', style: 'flow', exit: 6, approach: 6 });
column.edge({ from: ['tbl', 'right'], to: ['hist', 'left'], label: 'backfill rows', style: 'flow', exit: 6, approach: 6 });
column.edge({ from: ['tbl', 'bottom'], to: ['code', 'top'], label: 'filled in', style: 'flow' });
column.edge({ from: ['code', 'right'], to: ['tests', 'left'], label: 'code changed', style: 'flow', exit: 6, approach: 6 });
column.edge({ from: ['code', 'bottom'], to: ['users', 'top'], label: 'column served', style: 'flow' });

/**
 * "Adding one column" (guide, in drafting). Second question: the order of a
 * safe change, twelve numbered steps in three rows of four.
 */
const columnOrder = new Diagram({
  id: 'article-one-column-order',
  title: 'One new column: the order of a safe change',
  desc: 'Twelve steps from a stakeholder requesting a column to the finished column being shown to them: the impact and the source limits are checked and the rollback plan written before any table is altered, the code and tests change, the change is delivered, the history is backfilled within the source limits, metadata and access rules are refreshed, the consumers are updated, and the rollout is watched.',
});
const O4 = grid(4, 80);
const OY = [84, 300, 516];
const o = (i: number, title: string, sub: string) =>
  columnOrder.node({ id: `o${i}`, kind: i === 1 || i === 12 ? 'person' : 'service', x: O4.x((i - 1) % 4), y: OY[Math.floor((i - 1) / 4)], w: O4.w(), title, sub });
o(1, '1. Column requested', 'a stakeholder asks; one line, it seems');
o(2, '2. Impact mapped', 'every consumer of the table');
o(3, '3. Source checked', "the field's origin and its rate limits");
o(4, '4. Rollback plan written', 'how each later step is undone');
o(5, '5. Tables altered', 'staging and target; added, so existing queries keep running');
o(6, '6. Code and tests', 'logic written; tests cover the new column');
o(7, '7. Delivered', 'test environment and pipeline; same engine as production');
o(8, '8. History backfilled', 'earlier rows, within the source limits');
o(9, '9. Metadata and access refreshed', 'lineage, documentation, quality rules; who may read the field');
o(10, '10. Consumers updated', 'dashboards, applications, exports');
o(11, '11. Rollout watched', 'pipeline run, alerts, cost');
o(12, '12. Column shown', 'a demo for the stakeholders');
for (let i = 1; i < 12; i++) {
  const wrap = i % 4 === 0;
  columnOrder.edge({ from: [`o${i}`, wrap ? 'bottom' : 'right'], to: [`o${i + 1}`, wrap ? 'top' : 'left'], label: 'then', style: 'flow', exit: 4, approach: 4 });
}

export const articles = [exporter, golden, records, signin, rolechange, column, columnOrder];
