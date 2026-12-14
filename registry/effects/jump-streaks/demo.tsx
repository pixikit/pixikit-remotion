import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { JumpStreaks, jumpStreaksDefaults, jumpStreaksSchema, type JumpStreaksProps } from './jump-streaks';

const Demo: React.FC<JumpStreaksProps> = (props) => (
  <JumpStreaks {...props}>
    <BrandLockup />
  </JumpStreaks>
);

export const demo: VideoDemo<typeof jumpStreaksSchema> = {
  component: Demo,
  schema: jumpStreaksSchema,
  props: jumpStreaksDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
