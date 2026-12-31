/**
 * Query engine fork architecture diagrams. Every box and arrow is backed by
 * a line of the project record in src/data/data.ts ("Dremio OSS Fork").
 * The product name stays off the drawing; the boxes say "the query engine".
 * The product's own metric names are not written either.
 *
 * Columns: 160px boxes at x = 24, 356, 688 leave 172px between columns, enough
 * for a 16-character label on a horizontal arrow. The grid() helper is not
 * used because its 164px gap is 4px short for "publishes gauges".
 */
import { Diagram } from './svg.mts';

const X = [24, 356, 688];
const W = 160;

/* ------------------------------------------------------------------ */
/* 1. The scaling loop                                                 */
/* ------------------------------------------------------------------ */

const scaling = new Diagram({
  id: 'dremio-scaling',
  // 32 characters: the gate's width estimate fails any title longer than 33.
  title: 'How executors follow query load',
  desc: 'A query from a client reaches the query coordinator, which classifies it and publishes the desired executor count per tier as gauges; the autoscaler reads those gauges and scales the two executor tiers, and the idle reset zeroes the gauges after 30 minutes.',
});

// Row 0: the reset, above the coordinator it feeds.
const idle = scaling.node({
  id: 'idle', kind: 'service', x: X[0], y: 84, w: W, title: 'Idle reset',
  sub: 'resets the gauges to zero after 30 minutes',
});

// Row 1: the query path. The client and the metrics endpoint are moved a few
// pixels so their centres match the coordinator's; a horizontal arrow between
// boxes of different heights takes a jog that leaves no room for its label.
const client = scaling.node({
  id: 'client', kind: 'external', x: X[0], y: 289.5, w: W, title: 'Query client',
  sub: 'runs a query or a dashboard',
});
const coord = scaling.node({
  id: 'coord', kind: 'service', x: X[1], y: 250, w: W, title: 'Query coordinator',
  sub: 'classifies each query small or large by queue name, then by plan cost',
});
const metrics = scaling.node({
  id: 'metrics', kind: 'service', x: X[2], y: 269, w: W, title: 'Metrics endpoint',
  sub: 'gauges published in-process by the coordinator',
});

// Row 2 and 3: the autoscaler between the two executor tiers.
const scaler = scaling.node({
  id: 'scaler', kind: 'service', x: X[1], y: 561, w: W, title: 'Autoscaler',
  sub: 'event-driven; reads the gauges for each tier',
});
const small = scaling.node({
  id: 'small', kind: 'infra', x: X[2], y: 559.5, w: W, title: 'Small executors',
  sub: 'scales to zero when idle',
});
const large = scaling.node({
  id: 'large', kind: 'infra', x: X[2], y: 740, w: W, title: 'Large executors',
  sub: 'scales to zero when idle',
});

// Query path.
scaling.edge({ from: ['client', 'right'], to: ['coord', 'left'], label: 'runs a query', style: 'sync' });
// Gauges leave the coordinator and are read by the autoscaler.
scaling.edge({ from: ['coord', 'right'], to: ['metrics', 'left'], label: 'publishes gauges', style: 'event' });
scaling.edge({ from: ['metrics', 'bottom'], to: ['scaler', 'top'], label: 'desired counts', style: 'sync' });
// The guard trigger: active jobs keep executors alive.
scaling.edge({ from: ['coord', 'bottom'], to: ['scaler', 'left'], label: 'active jobs', style: 'event' });
// Scaling, per tier.
scaling.edge({ from: ['scaler', 'right'], to: ['small', 'left'], label: 'scales', style: 'sync' });
scaling.edge({ from: ['scaler', 'bottom'], to: ['large', 'top'], label: 'scales', style: 'sync' });
// Scale-down.
scaling.edge({ from: ['idle', 'bottom'], to: ['coord', 'top'], label: 'resets gauges', style: 'event' });

/* ------------------------------------------------------------------ */
/* 2. A cold start, step by step                                       */
/* ------------------------------------------------------------------ */

const cold = new Diagram({
  id: 'dremio-cold-start',
  // 33 characters: the gate's width estimate fails any title longer than 33.
  title: 'Query arrives, no executor running',
  desc: 'Eight steps from a query arriving with every executor tier at zero to the gauges and the tier returning to zero after 30 idle minutes.',
});

// Four steps per row, 150px boxes with 77px gaps: a 4-character label fits.
const SX = [24, 251, 478, 705];
const SW = 150;
const ROW1 = 84;
const ROW2 = 318;
const step = (i: number, y: number, title: string, sub: string) =>
  cold.node({ id: `s${i}`, kind: 'service', x: SX[(i - 1) % 4], y, w: SW, title, sub });

// Every box has a two-line title and a three-line sub, so the eight boxes are
// the same height and the flow arrows between them run straight.
step(1, ROW1, '1. Query arrives', 'no executor is running; both tiers at zero');
step(2, ROW1, '2. Query classified', 'small or large, by queue name then plan cost');
step(3, ROW1, '3. Gauge published', 'the desired executor count for that tier');
step(4, ROW1, '4. Autoscaler reads', 'the gauge for that tier, event-driven');
step(5, ROW2, '5. Executors start', "the tier's executor set, from zero");
step(6, ROW2, '6. Cold-start guard', 'suppresses the countdown while they start');
step(7, ROW2, '7. Query plan runs', 'on the executors of that tier');
step(8, ROW2, '8. Reset to zero', 'tier and gauges at zero after 30 idle minutes');

for (let i = 1; i < 8; i++) {
  const fromSide = i === 4 ? 'bottom' : 'right';
  const toSide = i === 4 ? 'top' : 'left';
  cold.edge({ from: [`s${i}`, fromSide], to: [`s${i + 1}`, toSide], label: 'then', style: 'flow' });
}

export const dremio = [scaling, cold];
