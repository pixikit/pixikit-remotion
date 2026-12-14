import React from 'react';
import type { VideoDemo } from '../../types';
import { SampleSpeakerShot } from '../../_demo/scenes';
import { ScanBeam, scanBeamDefaults, scanBeamSchema, type ScanBeamProps } from './scan-beam';

const Demo: React.FC<ScanBeamProps> = (props) => (
  <ScanBeam {...props}>
    <SampleSpeakerShot />
  </ScanBeam>
);

export const demo: VideoDemo<typeof scanBeamSchema> = {
  component: Demo,
  schema: scanBeamSchema,
  props: scanBeamDefaults,
  durationInFrames: 120,
  lanes: () => [{ label: 'Drift', from: 0, to: 120 }],
};
