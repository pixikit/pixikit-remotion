import React from 'react';
import type { VideoDemo } from '../../types';
import { BannerCard, CardStage } from '../../_demo/effect-stage';
import { RiseIn, riseInDefaults, riseInSchema, type RiseInProps } from './rise-in';

const Demo: React.FC<RiseInProps> = (props) => (
  <CardStage>
    <RiseIn {...props}>
      <BannerCard />
    </RiseIn>
  </CardStage>
);

export const demo: VideoDemo<typeof riseInSchema> = {
  component: Demo,
  schema: riseInSchema,
  props: riseInDefaults,
  durationInFrames: 45,
  lanes: (props) => [{ label: 'Rise', from: props.delay, to: props.delay + props.duration }],
};
