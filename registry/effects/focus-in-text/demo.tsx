import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { countPieces, staggerRanks } from '../../lib/split-text';
import { FocusInText, focusInTextDefaults, focusInTextSchema, type FocusInTextProps } from './focus-in-text';

const Demo: React.FC<FocusInTextProps> = (props) => (
  <TextStage>
    <FocusInText {...props} />
  </TextStage>
);

const span = (props: FocusInTextProps) =>
  Math.max(0, ...staggerRanks(countPieces(props.text, props.animateBy === 'letters' ? 'chars' : 'words'), props.staggerFrom, props.seed)) * props.stagger + props.stepDuration * 2;

export const demo: VideoDemo<typeof focusInTextSchema> = {
  component: Demo,
  schema: focusInTextSchema,
  props: focusInTextDefaults,
  durationInFrames: (props) => Math.round(props.loop ? props.delay + span(props) * 2 + props.loopDelay : props.delay + span(props) + 30),
  lanes: (props) => [{ label: 'Focus in', from: props.delay, to: Math.round(props.delay + span(props)) }],
};
