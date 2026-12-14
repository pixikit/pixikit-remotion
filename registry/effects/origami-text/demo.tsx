import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { countPieces, staggerRanks, textLines } from '../../lib/split-text';
import { OrigamiText, origamiTextDefaults, origamiTextSchema, type OrigamiTextProps } from './origami-text';

const Demo: React.FC<OrigamiTextProps> = (props) => (
  <TextStage>
    <OrigamiText {...props} />
  </TextStage>
);

const span = (props: OrigamiTextProps) => {
  const count = props.splitBy === 'line' ? textLines(props.text).length : countPieces(props.text, props.splitBy === 'char' ? 'chars' : 'words');
  return Math.max(0, ...staggerRanks(count, props.staggerFrom, props.seed)) * props.stagger + props.duration;
};

export const demo: VideoDemo<typeof origamiTextSchema> = {
  component: Demo,
  schema: origamiTextSchema,
  props: origamiTextDefaults,
  durationInFrames: (props) => Math.round(props.loop ? props.delay + span(props) * 1.6 + props.loopDelay + 8 : props.delay + span(props) + 30),
  lanes: (props) => [{ label: 'Unfold', from: props.delay, to: Math.round(props.delay + span(props)) }],
};
