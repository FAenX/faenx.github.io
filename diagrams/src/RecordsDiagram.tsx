// Scene 2 — "Unvalidated records drift. Validated records live."
//
// Story (from the article): engineering records without a validation gate
// silently rot — unvalidated records drift out of use. Validated records
// get checked, stamped, and stay alive on the shelf.
//
// Metaphor: two conveyor belts. The top belt has no gate at its end:
// envelopes slide along and fall off into nothing. The bottom belt runs
// through a scanner arch: envelopes get a check stamp and stack on a shelf.
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { Caption, COLORS, easeOutCubic, Headline, Label, Panel, Scene } from './theme';

const TOP = { x: 32, y: 150, w: 816, h: 168 };
const BOT = { x: 32, y: 342, w: 816, h: 168 };
const ENV_W = 64;
const ENV_H = 42;
const LIFE = 150; // one envelope lifecycle per loop
const BELT_SPAN = 750; // chips/envelopes wrap seamlessly: speed x 150 = k x span

// A flat envelope: white body, pastel flap line
const Envelope: React.FC<{ x: number; y: number; checked: boolean; opacity: number }> = ({ x, y, checked, opacity }) => (
  <g opacity={opacity}>
    <rect x={x} y={y} width={ENV_W} height={ENV_H} rx={7} fill={COLORS.white} />
    <path d={`M ${x} ${y} L ${x + ENV_W / 2} ${y + 26} L ${x + ENV_W} ${y}`} stroke={COLORS.peachDeep} strokeWidth={3} fill="none" />
    {checked && <circle cx={x + ENV_W - 16} cy={y + 14} r={10} fill={COLORS.green} />}
  </g>
);

export const RecordsDiagram: React.FC = () => {
  const frame = useCurrentFrame();

  // Belt chips (ambient motion, both belts) — 10px/frame, 2 wraps per loop
  const chips = (y: number, color: string) =>
    Array.from({ length: 8 }, (_, i) => {
      const x = 60 + ((frame * 10 + i * 94) % BELT_SPAN);
      return <rect key={i} x={x} y={y} width={20} height={20} rx={6} fill={color} />;
    });

  // Top envelopes: slide right fast, then fall off the end and fade
  const topEnvs = [0, 50, 100].map((offset) => {
    const p = ((frame + offset) % LIFE) / LIFE; // 0..1 lifecycle
    if (p < 0.66) {
      const x = interpolate(p, [0, 0.66], [60, 790]);
      return <Envelope key={offset} x={x} y={204} checked={false} opacity={1} />;
    }
    const f = (p - 0.66) / 0.34; // fall phase
    return <Envelope key={offset} x={790} y={204 + f * f * 56} checked={false} opacity={1 - easeOutCubic(f)} />;
  });

  // Bottom envelopes: continuous stream, checked at the scanner, filed at the shelf
  const bottomEnvs = [0, 250, 500].map((offset) => {
    const x = 60 + ((frame * 5 + offset) % BELT_SPAN);
    const passed = x > 560;
    return <Envelope key={offset} x={x} y={394} checked={passed} opacity={x > 700 ? 0.85 : 1} />;
  });

  // Shelf stack: three filed cards; the top card settles when an envelope lands
  const stack = [0, 1, 2].map((i) => {
    const settle = interpolate(frame % 50, [46, 50], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const y = 448 - i * 20 + (i === 0 ? settle * 8 : 0);
    return (
      <g key={i}>
        <rect x={736} y={y} width={88} height={20} rx={6} fill={COLORS.white} />
        <circle cx={806} cy={y + 10} r={6} fill={COLORS.green} />
      </g>
    );
  });

  // Scanner beam pulses as envelopes pass under the arch
  const beamOn = (frame % 50) > 30 && (frame % 50) < 44;

  return (
    <Scene>
      <Headline text={['Unvalidated records drift.', 'Validated records live.']} />

      {/* Top belt — no gate, envelopes fall off the end */}
      <Panel {...TOP} fill={COLORS.peach} />
      <Label x={110} y={182} text="unvalidated" />
      <rect x={52} y={246} width={776} height={18} rx={9} fill={COLORS.white} />
      {chips(247, COLORS.peachDeep)}
      {topEnvs}
      <Caption x={700} y={300} lines={['records fall out of use']} />

      {/* Bottom belt — scanner gate, envelopes get stamped and filed */}
      <Panel {...BOT} fill={COLORS.mint} />
      <Label x={110} y={374} text="validated" />
      <rect x={52} y={436} width={776} height={18} rx={9} fill={COLORS.white} />
      {chips(437, COLORS.mintDeep)}
      {bottomEnvs}

      {/* Scanner arch over the belt at x=560 */}
      <rect x={548} y={386} width={10} height={50} rx={5} fill={COLORS.navy} />
      <rect x={574} y={386} width={10} height={50} rx={5} fill={COLORS.navy} />
      <rect x={540} y={376} width={52} height={12} rx={6} fill={COLORS.navy} />
      <circle cx={566} cy={382} r={6} fill={beamOn ? COLORS.green : COLORS.amber} />
      {beamOn && <rect x={562} y={392} width={8} height={38} rx={4} fill={COLORS.amber} opacity={0.55} />}

      {/* Shelf */}
      <rect x={724} y={470} width={112} height={10} rx={5} fill={COLORS.mintDeep} />
      {stack}
      <Caption x={640} y={492} lines={['checked, stamped, filed']} />
    </Scene>
  );
};
