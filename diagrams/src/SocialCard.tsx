// Social preview card (Open Graph / X card), 1200 x 630, rendered as a still.
//
// The card carries the article title, its domain, the author and the site
// name. It adds no claim: every string comes from the article frontmatter or
// from src/data/data.ts. Colors are the site tokens (src/styles/variables.css).
import React, { useEffect, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { fontCss } from './theme';

export type SocialCardProps = {
  kicker: string; // domain label or the author's title
  title: string; // article title or the author's name
  author: string;
  line: string; // one line under the author
  site: string;
};

// Site tokens: dark background, ochre accent, light ink.
const BG = '#0f1412';
const ACCENT = '#d9a441';
const INK = '#e8ece9';
const INK_MUTED = 'rgba(232, 236, 233, 0.62)';

const titleSize = (title: string) => (title.length > 70 ? 56 : title.length > 44 ? 68 : 80);

export const SocialCard: React.FC<SocialCardProps> = ({ kicker, title, author, line, site }) => {
  const [handle] = useState(() => delayRender('Load card fonts'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1200,
        height: 630,
        backgroundColor: BG,
        color: INK,
        fontFamily: 'Inter, sans-serif',
        padding: '72px 88px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderLeft: `12px solid ${ACCENT}`,
      }}
    >
      <style>{fontCss()}</style>
      <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 26, letterSpacing: '0.12em', textTransform: 'uppercase', color: ACCENT }}>
        {kicker}
      </div>
      <div
        style={{
          fontFamily: 'Archivo, sans-serif',
          fontWeight: 620,
          fontSize: titleSize(title),
          lineHeight: 1.08,
          letterSpacing: '-0.02em',
          margin: '40px 0',
        }}
      >
        {title}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: `1px solid rgba(232, 236, 233, 0.18)`, paddingTop: 28 }}>
        <div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{author}</div>
          <div style={{ fontSize: 26, color: INK_MUTED, marginTop: 6 }}>{line}</div>
        </div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 26, color: INK_MUTED }}>{site}</div>
      </div>
    </div>
  );
};
