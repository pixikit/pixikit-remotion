import React from 'react';
import type { VideoDemo } from '../../types';
import { SampleScreenShot } from '../../_demo/scenes';
import { Scanline, scanlineDefaults, scanlineSchema, type ScanlineProps } from './scanline';

const Demo: React.FC<ScanlineProps> = (props) => (
  <Scanline {...props}>
    <SampleScreenShot />
  </Scanline>
);

export const demo: VideoDemo<typeof scanlineSchema> = {
  component: Demo,
  schema: scanlineSchema,
  props: scanlineDefaults,
  durationInFrames: 78,
  lanes: (props) => [
    { label: 'Sweep', from: 0, to: Math.min(78, props.sweepFrames) },
    { label: 'Rest', from: Math.min(78, props.sweepFrames), to: Math.min(78, props.sweepFrames + props.restFrames), off: props.restFrames === 0 },
  ],
};
