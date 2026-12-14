import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { DotWave, dotWaveDefaults, dotWaveSchema, type DotWaveProps } from './dot-wave';

const Demo: React.FC<DotWaveProps> = (props) => (
  <DotWave {...props}>
    <BrandLockup />
  </DotWave>
);

export const demo: VideoDemo<typeof dotWaveSchema> = {
  component: Demo,
  schema: dotWaveSchema,
  props: dotWaveDefaults,
  durationInFrames: 108,
  lanes: (props) => [{ label: 'Wave', from: 0, to: Math.min(108, props.cycleFrames * 2) }],
};
