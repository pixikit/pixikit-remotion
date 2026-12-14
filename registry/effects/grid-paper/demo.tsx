import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { GridPaper, gridPaperDefaults, gridPaperSchema, type GridPaperProps } from './grid-paper';

const Demo: React.FC<GridPaperProps> = (props) => (
  <GridPaper {...props}>
    <BrandLockup color="#0b1220" />
  </GridPaper>
);

export const demo: VideoDemo<typeof gridPaperSchema> = {
  component: Demo,
  schema: gridPaperSchema,
  props: gridPaperDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Grain', from: 0, to: 120 }],
};
