import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { GrainGradient, grainGradientDefaults, grainGradientSchema, type GrainGradientProps } from './grain-gradient';

const Demo: React.FC<GrainGradientProps> = (props) => (
  <GrainGradient {...props}>
    <BrandLockup />
  </GrainGradient>
);

export const demo: VideoDemo<typeof grainGradientSchema> = {
  component: Demo,
  schema: grainGradientSchema,
  props: grainGradientDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
