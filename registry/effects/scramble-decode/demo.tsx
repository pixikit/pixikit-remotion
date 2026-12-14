import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { ScrambleDecode, scrambleDecodeDefaults, scrambleDecodeSchema, scrambleDecodeSteps, type ScrambleDecodeProps } from './scramble-decode';

const Demo: React.FC<ScrambleDecodeProps> = (props) => (
  <TextStage>
    <ScrambleDecode {...props} />
  </TextStage>
);

const end = (props: ScrambleDecodeProps) => Math.round(props.delay + scrambleDecodeSteps(props) * Math.max(1, props.speed));

export const demo: VideoDemo<typeof scrambleDecodeSchema> = {
  component: Demo,
  schema: scrambleDecodeSchema,
  props: scrambleDecodeDefaults,
  durationInFrames: (props) => end(props) + (props.loop ? Math.round(props.loopDelay) : 36),
  lanes: (props) => [
    { label: 'Scrambled', from: 0, to: props.delay },
    { label: 'Decode', from: props.delay, to: end(props) },
  ],
};
