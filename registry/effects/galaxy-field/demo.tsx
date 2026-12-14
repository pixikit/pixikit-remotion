import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { GalaxyField, galaxyFieldDefaults, galaxyFieldSchema, type GalaxyFieldProps } from './galaxy-field';

const Demo: React.FC<GalaxyFieldProps> = (props) => (
  <GalaxyField {...props}>
    <BrandLockup />
  </GalaxyField>
);

export const demo: VideoDemo<typeof galaxyFieldSchema> = {
  component: Demo,
  schema: galaxyFieldSchema,
  props: galaxyFieldDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
