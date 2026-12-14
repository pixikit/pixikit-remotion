import React from 'react';
import type { VideoDemo } from '../../types';
import { BrandLockup } from '../../_demo/stage';
import { TopoLines, topoLinesDefaults, topoLinesSchema, type TopoLinesProps } from './topo-lines';

const Demo: React.FC<TopoLinesProps> = (props) => (
  <TopoLines {...props}>
    <BrandLockup />
  </TopoLines>
);

export const demo: VideoDemo<typeof topoLinesSchema> = {
  component: Demo,
  schema: topoLinesSchema,
  props: topoLinesDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
