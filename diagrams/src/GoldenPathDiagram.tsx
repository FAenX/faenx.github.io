// Scene 3 — "Exceptions get a lane, not a wall."
//
// Story (from the article): a golden path is only as good as its
// exceptions. The standard lane serves the many automatically; the
// exception lane is rare but first-class — staffed, handled, and back on
// the road.
//
// Metaphor: a highway. Small cars stream through the automated gate
// without stopping. One large truck diverts into the exception lane,
// stops at the staffed booth, and rejoins the highway.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, Headline, Label, Panel, Scene } from './theme';

const MAIN = { x: 32, y: 125, w: 816, h: 140 };
const LANE = { x: 380, y: 370, w: 470, h: 110 };
const LANE_CY = 425;

const Truck: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x} y={y - 22} width={72} height={44} rx={10} fill={COLORS.amber} />
    <rect x={x + 44} y={y - 14} width={20} height={28} rx={6} fill={COLORS.white} />
  </g>
);

export const GoldenPathDiagram: React.FC = () => {
  const frame = useCurrentFrame();

  // Cars: two lanes, continuous stream, fading at the canvas edges
  const cars = [0, 1, 2, 3, 4, 5].map((i) => {
    const laneY = i % 2 === 0 ? 165 : 228;
    const x = -60 + ((frame * 5.87 + i * 150) % 900);
    const opacity = Math.max(0, Math.min(1, (x + 60) / 50, (880 - x) / 50));
    return (
      <g key={i} opacity={opacity}>
        <rect x={x} y={laneY - 11} width={40} height={22} rx={7} fill={COLORS.orange} />
        <rect x={x + 24} y={laneY - 6} width={12} height={12} rx={4} fill={COLORS.white} />
      </g>
    );
  });

  // Truck journey: main road → entry ramp → booth pause → lane → exit ramp → off
  let truck = { x: 0, y: 195 };
  if (frame <= 40) {
    truck = { x: (frame / 40) * 580, y: 195 };
  } else if (frame <= 58) {
    const p = (frame - 40) / 18;
    truck = { x: 580 + p * 60, y: 195 + p * 230 };
  } else if (frame <= 88) {
    truck = { x: 620, y: LANE_CY }; // stopped at the booth
  } else if (frame <= 108) {
    truck = { x: 620 + ((frame - 88) / 20) * 160, y: LANE_CY };
  } else if (frame <= 126) {
    const p = (frame - 108) / 18;
    truck = { x: 780 + p * 60, y: 425 - p * 230 };
  } else {
    truck = { x: 840 + ((frame - 126) / 24) * 100, y: 195 };
  }
  const atBooth = frame > 58 && frame <= 88;

  // Center dashes on both roads — flowing right, seamless at the loop
  const dashOffset = -(frame * 8) % 50;

  return (
    <Scene>
      <Headline text="Exceptions get a lane, not a wall." />

      {/* Exception lane and ramps */}
      <Panel {...LANE} fill={COLORS.peach} rx={24} />
      <path d="M 585 195 L 645 425" stroke={COLORS.peach} strokeWidth={90} strokeLinecap="round" fill="none" />
      <path d="M 785 425 L 845 195" stroke={COLORS.peach} strokeWidth={90} strokeLinecap="round" fill="none" />

      {/* Main highway */}
      <Panel {...MAIN} fill={COLORS.blue} rx={24} />
      <path
        d="M 60 195 L 820 195"
        stroke={COLORS.white}
        strokeWidth={8}
        strokeDasharray="30 20"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 400 425 L 830 425"
        stroke={COLORS.white}
        strokeWidth={8}
        strokeDasharray="30 20"
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        fill="none"
      />

      {/* Automated gate — cars pass without stopping */}
      <rect x={424} y={125} width={10} height={140} rx={5} fill={COLORS.navy} />
      <rect x={464} y={125} width={10} height={140} rx={5} fill={COLORS.navy} />
      <rect x={416} y={115} width={66} height={14} rx={7} fill={COLORS.navy} />
      <circle cx={449} cy={141} r={7} fill={COLORS.green} />

      {cars}
      <Truck x={truck.x} y={truck.y} />

      {/* Staffed booth */}
      <rect x={700} y={300} width={64} height={76} rx={10} fill={COLORS.white} />
      <rect x={692} y={288} width={80} height={14} rx={7} fill={COLORS.amber} />
      <rect x={712} y={314} width={40} height={26} rx={6} fill={COLORS.blue} />
      <circle cx={732} cy={352} r={9} fill={COLORS.navy} />
      <rect x={720} y={360} width={24} height={34} rx={10} fill={COLORS.navy} />
      <circle cx={768} cy={296} r={8} fill={atBooth ? COLORS.green : COLORS.red} />

      <Label x={110} y={195} text="standard" />
      <Label x={452} y={425} text="exception" />
      <Label x={449} y={102} text="automated" />
      <Label x={732} y={272} text="staffed" />
    </Scene>
  );
};
