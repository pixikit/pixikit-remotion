import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { Aurora, auroraDefaults, auroraSchema, type AuroraProps } from './aurora';

const Demo: React.FC<AuroraProps> = (props) => (
  <Aurora {...props}>
    <BrandLockup />
  </Aurora>
);

export const demo: VideoDemo<typeof auroraSchema> = {
  component: Demo,
  schema: auroraSchema,
  props: auroraDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
