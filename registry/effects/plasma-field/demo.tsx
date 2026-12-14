import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { PlasmaField, plasmaFieldDefaults, plasmaFieldSchema, type PlasmaFieldProps } from './plasma-field';

const Demo: React.FC<PlasmaFieldProps> = (props) => (
  <PlasmaField {...props}>
    <BrandLockup />
  </PlasmaField>
);

export const demo: VideoDemo<typeof plasmaFieldSchema> = {
  component: Demo,
  schema: plasmaFieldSchema,
  props: plasmaFieldDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
