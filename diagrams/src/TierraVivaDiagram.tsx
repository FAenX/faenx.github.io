// Scene 5 — "Raw data in, public models out."
//
// Story (from the project): TierraViva ingests raw policy, biodiversity,
// patent, and research data, refines it through the platform pipeline, and
// publishes public models (Cali Fund allocation, GBIF occurrence source,
// linguistic diversity mapping — real repos in the tierravivaai org).
//
// Metaphor: three fields. Raw observations scatter on the left, stream
// into the machine in the middle (its stages light up as work happens),
// and finished, labeled models stack on the right.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, cycle, Headline, Label, Panel, Scene } from './theme';

const RAW = { x: 32, y: 150, w: 260, h: 310 };
const MACHINE = { x: 304, y: 150, w: 280, h: 310 };
const OUT = { x: 596, y: 150, w: 252, h: 310 };

const DOT_COLORS = [COLORS.orange, COLORS.amber, COLORS.green, COLORS.blueDeep];
// Scatter anchors for the raw field — varied heights, varied radii
const DOTS = Array.from({ length: 16 }, (_, i) => ({
  y: 185 + (i * 53) % 240,
  r: 14 + (i * 7) % 8,
  color: DOT_COLORS[i % DOT_COLORS.length],
  offset: i * 9.375, // frames — 16 dots staggered over 150
}));

// Finished-model stream: dots flow from the machine to the cards
const OUT_DOTS = Array.from({ length: 6 }, (_, i) => ({
  y: 240 + (i * 37) % 150,
  offset: i * 25,
}));

const CARDS = [
  { x: 622, y: 176, label: 'Cali Fund' },
  { x: 664, y: 254, label: 'GBIF source' },
  { x: 630, y: 332, label: 'diversity map' },
];

export const TierraVivaDiagram: React.FC = () => {
  const frame = useCurrentFrame();

  // Raw dots: stream from the scatter field into the machine, fading in/out
  const dots = DOTS.map((d, i) => {
    const p = ((frame + d.offset) % 50) / 50; // 50-frame crossing (divides 150)
    const x = 56 + p * 250;
    const y = d.y + Math.sin(cycle(frame + d.offset, 50) * Math.PI * 2) * 8;
    const opacity = Math.max(0, Math.min(1, (x - 56) / 30, (306 - x) / 24));
    return <circle key={i} cx={x} cy={y} r={d.r} fill={d.color} opacity={opacity} />;
  });

  // Finished-model stream: dots leave the machine and flow to the cards
  const outDots = OUT_DOTS.map((d, i) => {
    const p = ((frame + d.offset) % 50) / 50;
    const x = 588 + p * 160;
    const opacity = Math.max(0, Math.min(1, (x - 588) / 24, (744 - x) / 20));
    return <circle key={i} cx={x} cy={d.y} r={11} fill={COLORS.white} opacity={opacity * 0.9} />;
  });

  // Machine stages light up in sequence as work passes through
  const stages = [0, 1, 2].map((i) => {
    const phase = (frame + i * 25) % 75;
    const lit = phase < 25 ? (1 - Math.abs(phase - 12.5) / 12.5) : 0;
    return (
      <g key={i}>
        <rect x={352} y={196 + i * 76} width={184} height={58} rx={12} fill={COLORS.white} />
        <rect x={352} y={196 + i * 76} width={184} height={58} rx={12} fill={COLORS.blueDeep} opacity={lit * 0.6} />
        {[0, 1, 2].map((b) => (
          <rect key={b} x={380 + b * 48} y={216 + i * 76} width={32} height={16} rx={5} fill={COLORS.navy} opacity={0.75} />
        ))}
      </g>
    );
  });

  // Finished models: cards settle with a bounce when a new one lands
  const cards = CARDS.map((c, i) => {
    const t = (frame + i * 50) % 150;
    const bounce = t < 10 ? (1 - t / 10) * 8 : 0;
    return (
      <g key={c.label} transform={`translate(0 ${bounce})`}>
        <rect x={c.x} y={c.y} width={124} height={74} rx={10} fill={COLORS.white} />
        <rect x={c.x} y={c.y} width={124} height={20} rx={10} fill={COLORS.navy} />
        <text
          x={c.x + 62}
          y={c.y + 52}
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontWeight={600}
          fontSize={15}
          fill={COLORS.navy}
        >
          {c.label}
        </text>
        <circle cx={c.x + 106} cy={c.y + 56} r={7} fill={COLORS.green} />
      </g>
    );
  });

  return (
    <Scene>
      <Headline text="Raw data in, public models out." />

      <Panel {...RAW} fill={COLORS.peach} />
      <Panel {...MACHINE} fill={COLORS.blue} />
      <Panel {...OUT} fill={COLORS.mint} />

      {dots}
      {stages}
      {outDots}
      {cards}

      <Label x={162} y={425} text="raw observations" />
      <Label x={444} y={425} text="pipeline" />
      <Label x={722} y={425} text="public models" />
    </Scene>
  );
};
