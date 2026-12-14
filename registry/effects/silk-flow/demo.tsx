import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { SilkFlow, silkFlowDefaults, silkFlowSchema, type SilkFlowProps } from './silk-flow';

const Demo: React.FC<SilkFlowProps> = (props) => (
  <SilkFlow {...props}>
    <BrandLockup />
  </SilkFlow>
);

export const demo: VideoDemo<typeof silkFlowSchema> = {
  component: Demo,
  schema: silkFlowSchema,
  props: silkFlowDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
