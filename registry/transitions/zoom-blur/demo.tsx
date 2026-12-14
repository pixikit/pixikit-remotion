import React from 'react';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import type { VideoDemo } from '../../types';
import { SampleScreenShot, SampleSpeakerShot } from '../../_demo/scenes';
import { zoomBlur, zoomBlurDefaults, zoomBlurSchema, type ZoomBlurProps } from './zoom-blur';

const SHOT = 34;

const Demo: React.FC<ZoomBlurProps> = (props) => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={SHOT}>
      <SampleScreenShot />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={zoomBlur(props)} timing={linearTiming({ durationInFrames: props.durationInFrames })} />
    <TransitionSeries.Sequence durationInFrames={SHOT}>
      <SampleSpeakerShot />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

export const demo: VideoDemo<typeof zoomBlurSchema> = {
  component: Demo,
  schema: zoomBlurSchema,
  props: zoomBlurDefaults,
  durationInFrames: (props) => SHOT * 2 - props.durationInFrames,
  lanes: (props) => [
    { label: 'First shot', from: 0, to: SHOT },
    { label: 'Transition', from: SHOT - props.durationInFrames, to: SHOT },
    { label: 'Next shot', from: SHOT - props.durationInFrames, to: SHOT * 2 - props.durationInFrames },
  ],
};
