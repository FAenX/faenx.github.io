// Scene 1 — "The loop that never started."
//
// Story (from the article and the AGENTS.md evidence map): the metrics
// exporter counted running jobs to decide scaling, but with zero executors
// all jobs were pending — so it never scaled up. A circular dependency.
//
// Metaphor: a red ball trapped on a circular track whose exit is gated by
// the ball itself, next to a green ball on a straight track that simply
// rolls out. Left is the exporter we deleted; right is the direct gauge
// publishing that replaced it.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  Ball, CANVAS, Caption, COLORS, cycle, Headline, Label, Panel, Scene,
} from './theme';

const LEFT = { x: 32, y: 136, w: 392, h: 356 };
const RIGHT = { x: 456, y: 136, w: 392, h: 356 };
const RING = { cx: 228, cy: 322, r: 100 };
const BALL_PERIOD = 50; // divides LOOP for a seamless gif

export const MetricsExporterDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const t = cycle(frame, BALL_PERIOD); // 0..1 around the ring / across the track

  // Left ball: circles the ring forever
  const angle = t * Math.PI * 2 - Math.PI / 2;
  const ballL = { x: RING.cx + RING.r * Math.cos(angle), y: RING.cy + RING.r * Math.sin(angle) };
  const trailL = [1, 2, 3].map((k) => {
    const a = angle - k * 0.13;
    return { x: RING.cx + RING.r * Math.cos(a), y: RING.cy + RING.r * Math.sin(a), opacity: 1 - k * 0.25 };
  });

  // Right ball: crosses the straight track, loops
  const trackL = 476 + 30;
  const trackR = 828 - 30;
  const ballR = { x: trackL + t * (trackR - trackL), y: 322 };
  const trailR = [1, 2, 3].map((k) => ({
    x: ballR.x - k * 14, y: ballR.y, opacity: 1 - k * 0.25,
  }));

  return (
    <Scene>
      <Headline text="The loop that never started" />

      {/* Left panel — the deleted exporter, circular */}
      <Panel {...LEFT} fill={COLORS.peach} />
      <Label x={LEFT.x + LEFT.w / 2} y={172} text="circular" />
      <circle cx={RING.cx} cy={RING.cy} r={RING.r} fill="none" stroke={COLORS.white} strokeWidth={22} />
      {/* Riding dots orbit the ring — the circular flow made visible */}
      {Array.from({ length: 10 }, (_, i) => {
        const a = t * Math.PI * 2 + (i * Math.PI * 2) / 10;
        return (
          <circle
            key={i}
            cx={RING.cx + RING.r * Math.cos(a)}
            cy={RING.cy + RING.r * Math.sin(a)}
            r={9}
            fill={COLORS.peachDeep}
          />
        );
      })}

      {/* Exit ramp — gated shut */}
      <rect x={RING.cx + RING.r - 2} y={308} width={100} height={28} rx={14} fill={COLORS.white} />
      <rect x={380} y={300} width={10} height={44} rx={5} fill={COLORS.red} />
      <rect x={395} y={300} width={10} height={44} rx={5} fill={COLORS.red} />

      <Ball x={ballL.x} y={ballL.y} r={32} color={COLORS.red} trail={trailL} />
      <Caption
        x={LEFT.x + LEFT.w / 2}
        y={448}
        lines={['needs executors running to count jobs', 'needs counted jobs to start executors']}
      />

      {/* Divider */}
      <circle cx={CANVAS.W / 2} cy={314} r={28} fill={COLORS.white} />
      <text x={CANVAS.W / 2} y={320} textAnchor="middle" fontFamily="'Geist Mono', monospace" fontWeight={600} fontSize={15} fill={COLORS.navy}>
        vs
      </text>

      {/* Right panel — the direct gauges that replaced it, linear */}
      <Panel {...RIGHT} fill={COLORS.mint} />
      <Label x={RIGHT.x + RIGHT.w / 2} y={172} text="linear" />
      <rect x={476} y={308} width={352} height={28} rx={14} fill={COLORS.white} />
      {/* Conveyor chips carry the ball's direction — flow made visible */}
      {Array.from({ length: 4 }, (_, i) => {
        const x = 490 + ((t * 320 + i * 80) % 320);
        return <rect key={i} x={x} y={314} width={16} height={16} rx={5} fill={COLORS.mintDeep} />;
      })}
      <Ball x={ballR.x} y={ballR.y} r={32} color={COLORS.green} trail={trailR} />
      <Caption x={RIGHT.x + RIGHT.w / 2} y={448} lines={['the engine publishes its own gauges']} />
    </Scene>
  );
};
