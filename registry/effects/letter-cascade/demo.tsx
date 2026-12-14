import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { countPieces, staggerRanks } from '../../lib/split-text';
import { LetterCascade, letterCascadeDefaults, letterCascadeSchema, type LetterCascadeProps } from './letter-cascade';

const Demo: React.FC<LetterCascadeProps> = (props) => (
  <TextStage>
    <LetterCascade {...props} />
  </TextStage>
);

const span = (props: LetterCascadeProps) => Math.max(0, ...staggerRanks(countPieces(props.text, props.splitType), props.staggerFrom, props.seed)) * props.stagger + props.duration;

export const demo: VideoDemo<typeof letterCascadeSchema> = {
  component: Demo,
  schema: letterCascadeSchema,
  props: letterCascadeDefaults,
  durationInFrames: (props) => Math.round(props.loop ? props.delay + span(props) * 2 + props.loopDelay : props.delay + span(props) + 30),
  lanes: (props) => [{ label: 'Cascade', from: props.delay, to: Math.round(props.delay + span(props)) }],
};
