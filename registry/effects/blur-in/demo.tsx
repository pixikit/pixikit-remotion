import React from 'react';
import type { VideoDemo } from '../../types';
import { BannerCard, CardStage } from '../../_demo/effect-stage';
import { BlurIn, blurInDefaults, blurInSchema, type BlurInProps } from './blur-in';

const Demo: React.FC<BlurInProps> = (props) => (
  <CardStage>
    <BlurIn {...props}>
      <BannerCard />
    </BlurIn>
  </CardStage>
);

export const demo: VideoDemo<typeof blurInSchema> = {
  component: Demo,
  schema: blurInSchema,
  props: blurInDefaults,
  durationInFrames: 45,
  lanes: (props) => [{ label: 'Focus', from: props.delay, to: props.delay + props.duration }],
};
