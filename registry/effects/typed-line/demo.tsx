import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { TypedLine, typedLineDefaults, typedLineLength, typedLineSchema, type TypedLineProps } from './typed-line';

const Demo: React.FC<TypedLineProps> = (props) => (
  <TextStage>
    <TypedLine {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof typedLineSchema> = {
  component: Demo,
  schema: typedLineSchema,
  props: typedLineDefaults,
  durationInFrames: (props) => typedLineLength(props) + (props.loop ? 0 : 36),
  lanes: (props) => [{ label: 'Type', from: Math.round(props.initialDelay), to: typedLineLength(props) }],
};
