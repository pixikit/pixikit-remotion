import React from 'react';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import type { VideoDemo } from '../../types';
import { SampleScreenShot, SampleSpeakerShot } from '../../_demo/scenes';
import { snapPan, snapPanDefaults, snapPanSchema, type SnapPanProps } from './snap-pan';

const SHOT = 34;

const Demo: React.FC<SnapPanProps> = (props) => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={SHOT}>
      <SampleScreenShot />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={snapPan(props)} timing={linearTiming({ durationInFrames: props.durationInFrames })} />
    <TransitionSeries.Sequence durationInFrames={SHOT}>
      <SampleSpeakerShot />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

export const demo: VideoDemo<typeof snapPanSchema> = {
  component: Demo,
  schema: snapPanSchema,
  props: snapPanDefaults,
  durationInFrames: (props) => SHOT * 2 - props.durationInFrames,
  lanes: (props) => [
    { label: 'First shot', from: 0, to: SHOT },
    { label: 'Transition', from: SHOT - props.durationInFrames, to: SHOT },
    { label: 'Next shot', from: SHOT - props.durationInFrames, to: SHOT * 2 - props.durationInFrames },
  ],
};
