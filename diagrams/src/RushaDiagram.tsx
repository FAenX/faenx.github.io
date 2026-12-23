// Scene 4 — "One gated path, commit to running."
//
// Story (from the Rusha platform): a commit travels one paved path to
// production — built, gated, deployed, running as a tenant. The platform
// enforces the path; the developer never assembles it.
//
// Metaphor: the big panel is the platform. A package rides the road line
// across it: a press stamps it (build), a scanner arch clears it (gate),
// a shelf lifts it up (deploy), and it lands as a window with a pulsing
// status dot (running tenant).
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS, cycle, Headline, Label, Panel, Scene } from './theme';

const FIELD = { x: 32, y: 240, w: 816, h: 260 };
const CY = 400;
const PKG = 52;

export const RushaDiagram: React.FC = () => {
  const frame = useCurrentFrame();

  // Package journey along the road line, with pauses at each station
  let pkg = { x: 60, y: CY, opacity: 1 };
  if (frame <= 30) {
    pkg.x = interpolate(frame, [0, 30], [60, 180]);
  } else if (frame <= 45) {
    pkg.x = 180; // under the press
  } else if (frame <= 75) {
    pkg.x = interpolate(frame, [45, 75], [180, 420]);
  } else if (frame <= 85) {
    pkg.x = 420; // under the scanner
  } else if (frame <= 115) {
    pkg.x = interpolate(frame, [85, 115], [420, 620]);
  } else if (frame <= 130) {
    pkg.x = 620;
    pkg.y = interpolate(frame, [115, 130], [CY, 146]);
  } else {
    pkg.x = interpolate(frame, [130, 140], [620, 690]);
    pkg.y = 146;
    pkg.opacity = interpolate(frame, [130, 140], [1, 0]);
  }
  const stamped = frame > 45;
  const scanned = frame > 85;

  // Press plunger: idle bob, full press when the package is under it
  const pressing = frame > 30 && frame <= 45;
  const idleBob = Math.sin(cycle(frame, 50) * Math.PI * 2) * 6;
  const plungerTip = pressing ? 374 : 340 + idleBob;

  // Scanner light: red until the package passes, green after
  const scanLight = scanned ? COLORS.green : COLORS.red;

  // Traffic dots behind the package — the path is always busy
  const flowDots = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const x = -40 + ((frame * 5.87 + i * 115) % 920);
    const opacity = Math.max(0, Math.min(1, (x + 40) / 40, (900 - x) / 40));
    return <rect key={i} x={x} y={428} width={30} height={30} rx={10} fill={COLORS.white} opacity={opacity * 0.8} />;
  });

  // Window card appears as the package lands on the shelf
  const windowOpacity = interpolate(frame, [130, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dotPulse = 8 + Math.sin(cycle(frame, 30) * Math.PI * 2) * 3;

  return (
    <Scene>
      <Headline text="One gated path, commit to running" />

      {/* Platform field */}
      <Panel {...FIELD} fill={COLORS.blue} rx={28} />

      {/* Deploy shelf and running window, above the field */}
      <rect x={610} y={168} width={150} height={16} rx={8} fill={COLORS.mintDeep} />
      <g opacity={windowOpacity}>
        <rect x={635} y={82} width={110} height={78} rx={12} fill={COLORS.white} />
        <rect x={635} y={82} width={110} height={18} rx={9} fill={COLORS.navy} />
        <circle cx={690} cy={142} r={dotPulse} fill={COLORS.green} />
      </g>

      {/* Build press, on the field's top edge */}
      <rect x={140} y={185} width={90} height={76} rx={12} fill={COLORS.peach} />
      <rect x={172} y={261} width={26} height={plungerTip - 261} rx={8} fill={COLORS.navy} />

      {/* Gate scanner arch */}
      <rect x={414} y={240} width={10} height={130} rx={5} fill={COLORS.navy} />
      <rect x={456} y={240} width={10} height={130} rx={5} fill={COLORS.navy} />
      <rect x={406} y={228} width={68} height={14} rx={7} fill={COLORS.navy} />
      <circle cx={445} cy={252} r={8} fill={scanLight} />

      {/* Road line */}
      <path
        d="M 70 400 L 810 400"
        stroke={COLORS.white}
        strokeWidth={18}
        strokeDasharray="36 24"
        strokeDashoffset={-(frame * 12) % 60}
        strokeLinecap="round"
        fill="none"
      />
      {flowDots}

      {/* Package */}
      <g opacity={pkg.opacity}>
        {[1, 2, 3].map((k) => (
          <rect
            key={k}
            x={pkg.x - PKG / 2 - k * 16}
            y={pkg.y - PKG / 2 + k * 2}
            width={PKG - k * 8}
            height={PKG - k * 8}
            rx={12}
            fill={COLORS.orange}
            opacity={0.28 - k * 0.07}
          />
        ))}
        <rect x={pkg.x - PKG / 2} y={pkg.y - PKG / 2} width={PKG} height={PKG} rx={12} fill={COLORS.orange} />
        <rect x={pkg.x - 11} y={pkg.y - 3} width={22} height={6} rx={3} fill={COLORS.white} />
        <rect x={pkg.x - 3} y={pkg.y - 11} width={6} height={22} rx={3} fill={COLORS.white} />
        {stamped && <circle cx={pkg.x + 20} cy={pkg.y - 20} r={7} fill={COLORS.navy} />}
        {scanned && <circle cx={pkg.x + 20} cy={pkg.y - 20} r={7} fill="none" stroke={COLORS.green} strokeWidth={3} />}
      </g>

      {/* Station labels on the field */}
      <Label x={90} y={470} text="commit" />
      <Label x={185} y={470} text="build" />
      <Label x={445} y={470} text="gate" />
      <Label x={690} y={470} text="running" />
    </Scene>
  );
};
