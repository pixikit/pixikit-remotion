import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { WaveLines, waveLinesDefaults, waveLinesSchema, type WaveLinesProps } from './wave-lines';

const Demo: React.FC<WaveLinesProps> = (props) => (
  <WaveLines {...props}>
    <BrandLockup />
  </WaveLines>
);

export const demo: VideoDemo<typeof waveLinesSchema> = {
  component: Demo,
  schema: waveLinesSchema,
  props: waveLinesDefaults,
  durationInFrames: 120,
  lanes: (props) => [
    { label: 'Spread', from: 0, to: 48, off: !props.intro },
    { label: 'Sway', from: 0, to: 120 },
  ],
};
