import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { RollingNumber, rollingNumberDefaults, rollingNumberSchema, type RollingNumberProps } from './rolling-number';

const Demo: React.FC<RollingNumberProps> = (props) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ background: '#0c0c0e' }}>
      <RollingNumber {...props} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '58.5%', textAlign: 'center', color: '#9a9aa3', fontFamily: FONT, fontSize: 42 * u, fontWeight: 500 }}>posts scheduled with FoPost (sample)</div>
    </AbsoluteFill>
  );
};

export const demo: VideoDemo<typeof rollingNumberSchema> = {
  component: Demo,
  schema: rollingNumberSchema,
  props: rollingNumberDefaults,
  durationInFrames: 75,
  lanes: (props) => [
    { label: 'Hold', from: 0, to: props.startFrame },
    { label: 'Roll', from: props.startFrame, to: props.startFrame + props.rollFrames },
  ],
};
