import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { ColorSwells, colorSwellsDefaults, colorSwellsSchema, type ColorSwellsProps } from './color-swells';

const Demo: React.FC<ColorSwellsProps> = (props) => (
  <ColorSwells {...props}>
    <BrandLockup />
  </ColorSwells>
);

export const demo: VideoDemo<typeof colorSwellsSchema> = {
  component: Demo,
  schema: colorSwellsSchema,
  props: colorSwellsDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
