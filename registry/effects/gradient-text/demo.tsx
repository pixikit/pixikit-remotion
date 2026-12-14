import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { GradientText, gradientTextDefaults, gradientTextSchema, type GradientTextProps } from './gradient-text';

const Demo: React.FC<GradientTextProps> = (props) => (
  <TextStage>
    <GradientText {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof gradientTextSchema> = {
  component: Demo,
  schema: gradientTextSchema,
  props: gradientTextDefaults,
  durationInFrames: (props) => Math.round(props.duration),
  lanes: (props) => [{ label: props.variant === 'pan' ? 'Pan' : 'Shine', from: 0, to: Math.round(props.variant === 'pan' ? props.duration : props.duration / 2) }],
};
