import React from 'react';
import type { VideoDemo } from '../../types';
import { TextStage } from '../../_demo/effect-stage';
import { SignalGlitch, signalGlitchDefaults, signalGlitchSchema, type SignalGlitchProps } from './signal-glitch';

const Demo: React.FC<SignalGlitchProps> = (props) => (
  <TextStage>
    <SignalGlitch {...props} />
  </TextStage>
);

export const demo: VideoDemo<typeof signalGlitchSchema> = {
  component: Demo,
  schema: signalGlitchSchema,
  props: signalGlitchDefaults,
  durationInFrames: 75,
  lanes: (props) => [{ label: 'Glitch', from: props.delay, to: props.burstDuration > 0 ? Math.min(75, Math.round(props.delay + props.burstDuration)) : 75 }],
};
