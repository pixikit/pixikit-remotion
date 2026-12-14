import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { SunShafts, sunShaftsDefaults, sunShaftsSchema, type SunShaftsProps } from './sun-shafts';

const Demo: React.FC<SunShaftsProps> = (props) => (
  <SunShafts {...props}>
    <BrandLockup />
  </SunShafts>
);

export const demo: VideoDemo<typeof sunShaftsSchema> = {
  component: Demo,
  schema: sunShaftsSchema,
  props: sunShaftsDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
