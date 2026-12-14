import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { SheenText, sheenTextDefaults, sheenTextSchema, type SheenTextProps } from './sheen-text';

const Demo: React.FC<SheenTextProps> = (props) => (
  <TextStage>
    <SheenText {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof sheenTextSchema> = {
  component: Demo,
  schema: sheenTextSchema,
  props: sheenTextDefaults,
  durationInFrames: (props) => Math.round(props.start + (props.speed + props.delay) * 2),
  lanes: (props) => [
    { label: 'Sweep', from: props.start, to: Math.round(props.start + props.speed) },
    { label: 'Sweep', from: Math.round(props.start + props.speed + props.delay), to: Math.round(props.start + props.speed * 2 + props.delay) },
  ],
};
