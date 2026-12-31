import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { SocialCard } from './src/SocialCard';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="social-card" component={SocialCard} durationInFrames={1} fps={1} width={1200} height={630} defaultProps={{ kicker: 'Article', title: 'Title', author: 'Author', line: '', site: 'faenx.github.io' }} />
    </>
  );
};

registerRoot(RemotionRoot);
