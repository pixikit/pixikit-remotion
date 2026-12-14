import React from 'react';
import type { VideoDemo } from '../../types';
import { BannerCard, CardStage } from '../../_demo/effect-stage';
import { Jolt, joltDefaults, joltSchema, type JoltProps } from './jolt';

const Demo: React.FC<JoltProps> = (props) => (
  <CardStage line="Your week just got scheduled">
    <Jolt {...props}>
      <BannerCard />
    </Jolt>
  </CardStage>
);

export const demo: VideoDemo<typeof joltSchema> = {
  component: Demo,
  schema: joltSchema,
  props: { ...joltDefaults, startAt: 8 },
  durationInFrames: 45,
  lanes: (props) => [{ label: 'Shake', from: props.startAt, to: props.startAt + props.frames }],
};
