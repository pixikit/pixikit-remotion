import React from 'react';
import type { VideoDemo } from '../../types';
import { SampleSpeakerShot } from '../../_demo/scenes';
import { NoiseOverlay, noiseOverlayDefaults, noiseOverlaySchema, type NoiseOverlayProps } from './noise-overlay';

const Demo: React.FC<NoiseOverlayProps> = (props) => (
  <NoiseOverlay {...props}>
    <SampleSpeakerShot />
  </NoiseOverlay>
);

export const demo: VideoDemo<typeof noiseOverlaySchema> = {
  component: Demo,
  schema: noiseOverlaySchema,
  props: { ...noiseOverlayDefaults, opacity: 0.45, dust: 0.6, scratches: 0.6 },
  durationInFrames: 90,
  lanes: () => [{ label: 'Grain', from: 0, to: 90 }],
};
