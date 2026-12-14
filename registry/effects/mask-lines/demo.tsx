import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { MaskLines, maskLinesDefaults, maskLinesSchema, type MaskLinesProps } from './mask-lines';

const Demo: React.FC<MaskLinesProps> = (props) => (
  <TextStage>
    <MaskLines {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof maskLinesSchema> = {
  component: Demo,
  schema: maskLinesSchema,
  props: maskLinesDefaults,
  durationInFrames: (props) => props.durationInFrames,
  lanes: (props) => {
    const span = props.lineFrames + Math.max(0, props.lines.length - 1) * props.stagger;
    return [{ label: 'In', from: 0, to: span }, ...(props.exit ? [{ label: 'Out', from: props.durationInFrames - span, to: props.durationInFrames }] : [])];
  },
};
