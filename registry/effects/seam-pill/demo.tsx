import React from 'react';
import type { VideoDemo } from '../../types';
import { SplitShot } from '../../_demo/stage';
import { SeamPill, seamPillDefaults, seamPillSchema, type SeamPillProps } from './seam-pill';

const Demo: React.FC<SeamPillProps> = (props) => (
  <SplitShot>
    <SeamPill {...props} />
  </SplitShot>
);

export const demo: VideoDemo<typeof seamPillSchema> = {
  component: Demo,
  schema: seamPillSchema,
  props: seamPillDefaults,
  durationInFrames: (props) => Math.max(1, props.phrases.length) * props.framesPerPhrase + 8,
  lanes: (props) => props.phrases.map((phrase, i) => ({ label: phrase, from: i * props.framesPerPhrase, to: (i + 1) * props.framesPerPhrase })),
};
