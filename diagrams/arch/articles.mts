/**
 * Article figures. Every box and arrow label is a line of the article the
 * figure belongs to (src/content/blog/<slug>.md); the figure adds no claim.
 * Product names stay off the drawing (the site rule is skills, not tools):
 * "autoscaler", "secrets vault", "sync controller", "validators".
 */
import { Diagram } from './svg.mts';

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

export const articles = [exporter, golden, records];
