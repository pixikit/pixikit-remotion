import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { OutlineDraw, outlineDrawDefaults, outlineDrawLength, outlineDrawSchema, type OutlineDrawProps } from './outline-draw';

const Demo: React.FC<OutlineDrawProps> = (props) => (
  <TextStage line="FoPost puts every post in front of the right people.">
    <OutlineDraw {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof outlineDrawSchema> = {
  component: Demo,
  schema: outlineDrawSchema,
  props: outlineDrawDefaults,
  durationInFrames: (props) => Math.round(props.loop ? props.delay + outlineDrawLength(props) * (1 + 1 / 2.2) + 51 : props.delay + outlineDrawLength(props) + 30),
  lanes: (props) => [{ label: 'Draw and fill', from: props.delay, to: Math.round(props.delay + outlineDrawLength(props)) }],
};
