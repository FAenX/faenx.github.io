import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { MetricsExporterDiagram } from './src/MetricsExporterDiagram';
import { RecordsDiagram } from './src/RecordsDiagram';
import { GoldenPathDiagram } from './src/GoldenPathDiagram';
import { RushaDiagram } from './src/RushaDiagram';
import { TierraVivaDiagram } from './src/TierraVivaDiagram';
import { CANVAS, LOOP } from './src/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="metrics-exporter"
        component={MetricsExporterDiagram}
        durationInFrames={LOOP}
        fps={30}
        width={CANVAS.W}
        height={CANVAS.H}
      />
      <Composition
        id="records"
        component={RecordsDiagram}
        durationInFrames={LOOP}
        fps={30}
        width={CANVAS.W}
        height={CANVAS.H}
      />
      <Composition
        id="golden-path"
        component={GoldenPathDiagram}
        durationInFrames={LOOP}
        fps={30}
        width={CANVAS.W}
        height={CANVAS.H}
      />
      <Composition
        id="rusha"
        component={RushaDiagram}
        durationInFrames={LOOP}
        fps={30}
        width={CANVAS.W}
        height={CANVAS.H}
      />
      <Composition
        id="tierraviva"
        component={TierraVivaDiagram}
        durationInFrames={LOOP}
        fps={30}
        width={CANVAS.W}
        height={CANVAS.H}
      />
    </>
  );
};

registerRoot(RemotionRoot);
