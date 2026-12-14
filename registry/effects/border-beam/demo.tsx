import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { BorderBeam, borderBeamDefaults, borderBeamSchema, type BorderBeamProps } from './border-beam';

const Demo: React.FC<BorderBeamProps> = (props) => (
  <AbsoluteFill style={{ background: '#07070c' }}>
    <BorderBeam {...props} />
  </AbsoluteFill>
);

export const demo: VideoDemo<typeof borderBeamSchema> = {
  component: Demo,
  schema: borderBeamSchema,
  props: { ...borderBeamDefaults, text: 'FoPost sends it to every network on time.' },
  durationInFrames: 90,
  lanes: (props) => [{ label: 'Lap', from: 0, to: Math.min(90, props.lapFrames) }],
};
