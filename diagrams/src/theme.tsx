// Design system v2 — metaphor-scene diagrams as flat vector illustrations.
//
// Hard rules, enforced structurally (the render pipeline has no eyes: every
// visual quality is a measurable constraint verified by diagrams/analyze.py):
//  1. All ink sits on opaque pastel shapes. Canvas gutters stay transparent
//     so the GIF blends into the site's dark theme.
//  2. Text renders only through Headline / Label / Caption — always on a
//     shape. Navy text directly on the transparent canvas would be
//     invisible in dark mode.
//  3. Flat colors, no gradients, no hairline strokes. Strokes >= 3px.
//  4. 3-5 objects per scene, one hero motion, ambient motion elsewhere.
import React, { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

export const CANVAS = { W: 880, H: 540 };
export const LOOP = 150; // frames @ 30fps = 5s loop, reference pacing

export const COLORS = {
  // Pastel surfaces (opaque — carry all ink)
  blue: '#dce6fa',
  blueDeep: '#c5d6f0',
  peach: '#fde9e2',
  peachDeep: '#f8d3c4',
  mint: '#ddf3e6',
  mintDeep: '#c4e7d1',
  white: '#ffffff',
  // Text (only ever on pastel/white shapes)
  navy: '#16213a',
  navyMuted: 'rgba(22,33,58,0.62)',
  // Accents
  orange: '#e9582f',
  amber: '#e5a917',
  green: '#3aa06a',
  red: '#d64533',
};

export const FONT_DISPLAY = 'Archivo, sans-serif';
export const FONT_BODY = 'Inter, sans-serif';
export const FONT_MONO = "'Geist Mono', monospace";

// ── motion ────────────────────────────────────────────────────────────
export const cycle = (frame: number, period = LOOP) => (frame % period) / period;
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

// ── scene wrapper ──────────────────────────────────────────────────────
let fontCssCache: string | null = null;
export const fontCss = () => {
  if (!fontCssCache) {
    const face = (family: string, file: string) =>
      `@font-face { font-family: '${family}'; src: url('${staticFile(`fonts/${file}`)}') format('woff2-variations'); font-weight: 100 900; font-style: normal; }`;
    fontCssCache = [
      face('Archivo', 'Archivo-Variable.woff2'),
      face('Inter', 'Inter-Variable.woff2'),
      face('Geist Mono', 'GeistMono-Variable.woff2'),
    ].join('\n');
  }
  return fontCssCache;
};

export const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Hold capture until the webfonts resolve, or text renders in fallback sans.
  const [handle] = useState(() => delayRender('Load diagram fonts'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);
  return (
    <svg
      viewBox={`0 0 ${CANVAS.W} ${CANVAS.H}`}
      style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
    >
      <style>{fontCss()}</style>
      {children}
    </svg>
  );
};

// ── text on shapes (rule 2) ───────────────────────────────────────────
const textW = (text: string, size: number, factor = 0.56) => text.length * size * factor;

export const Headline: React.FC<{ text: string | string[]; y?: number }> = ({ text, y = 36 }) => {
  const lines = Array.isArray(text) ? text : [text];
  const lineH = 44;
  const longest = Math.max(...lines.map((l) => textW(l, 34, 0.62)));
  const w = Math.min(Math.max(longest + 72, 260), CANVAS.W - 48);
  const h = lines.length * lineH + 16;
  const x = CANVAS.W / 2 - w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={28} fill={COLORS.white} />
      {lines.map((l, i) => (
        <text
          key={l}
          x={CANVAS.W / 2}
          y={y + 16 + lineH * (i + 0.5) + 12}
          textAnchor="middle"
          fontFamily={FONT_DISPLAY}
          fontWeight={700}
          fontSize={34}
          fill={COLORS.navy}
        >
          {l}
        </text>
      ))}
    </g>
  );
};

export const Label: React.FC<{
  x: number; y: number; text: string;
  fill?: string; color?: string; size?: number;
}> = ({ x, y, text, fill = COLORS.white, color = COLORS.navy, size = 16 }) => {
  const w = textW(text, size, 0.58) + 36;
  const h = size + 20;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} />
      <text
        x={x}
        y={y + size * 0.36}
        textAnchor="middle"
        fontFamily={FONT_BODY}
        fontWeight={600}
        fontSize={size}
        fill={color}
      >
        {text}
      </text>
    </g>
  );
};

export const Caption: React.FC<{
  x: number; y: number; lines: string[];
  fill?: string; color?: string; size?: number;
}> = ({ x, y, lines, fill = COLORS.white, color = COLORS.navy, size = 15 }) => {
  const longest = Math.max(...lines.map((l) => textW(l, size, 0.58)));
  const w = longest + 36;
  const lineH = size + 12;
  const h = lines.length * lineH + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={16} fill={fill} />
      {lines.map((l, i) => (
        <text
          key={l}
          x={x}
          y={y - h / 2 + 12 + lineH * (i + 0.5) - lineH / 2 + size * 0.36 + 7}
          textAnchor="middle"
          fontFamily={FONT_MONO}
          fontWeight={500}
          fontSize={size}
          fill={color}
        >
          {l}
        </text>
      ))}
    </g>
  );
};

// ── scene objects ─────────────────────────────────────────────────────
export const Panel: React.FC<{
  x: number; y: number; w: number; h: number; fill: string; rx?: number;
}> = ({ x, y, w, h, fill, rx = 26 }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;

/** Dashed flow line — the ambient-motion workhorse (direction made visible). */
export const FlowLine: React.FC<{
  d: string; color: string; frame: number;
  width?: number; speed?: number; dash?: string;
}> = ({ d, color, frame, width = 5, speed = 2, dash = '14 12' }) => (
  <path
    d={d}
    stroke={color}
    strokeWidth={width}
    fill="none"
    strokeDasharray={dash}
    strokeDashoffset={-frame * speed}
    strokeLinecap="round"
  />
);

/** Flat ball with a fading trail (hero motion). */
export const Ball: React.FC<{
  x: number; y: number; r?: number; color: string;
  trail?: { x: number; y: number; opacity: number }[];
}> = ({ x, y, r = 20, color, trail = [] }) => (
  <g>
    {trail.map((t, i) => (
      <circle key={i} cx={t.x} cy={t.y} r={r * (0.5 + 0.5 * t.opacity)} fill={color} opacity={t.opacity * 0.35} />
    ))}
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);
