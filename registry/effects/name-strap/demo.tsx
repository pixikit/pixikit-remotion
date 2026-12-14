import React from 'react';
import type { VideoDemo } from '../../types';
import { SpeakerShot } from '../../_demo/effect-stage';
import { NameStrap, nameStrapDefaults, nameStrapSchema, type NameStrapProps } from './name-strap';

const Demo: React.FC<NameStrapProps> = (props) => (
  <SpeakerShot>
    <NameStrap {...props} />
  </SpeakerShot>
);

export const demo: VideoDemo<typeof nameStrapSchema> = {
  component: Demo,
  schema: nameStrapSchema,
  props: nameStrapDefaults,
  durationInFrames: (props) => props.durationInFrames,
  lanes: (props) => {
    const inEnd = props.wipeFrames + 7;
    const out = props.holdFrames > 0 ? inEnd + props.holdFrames : props.durationInFrames - inEnd;
    return [
      { label: 'Name bar', from: 0, to: props.wipeFrames },
      { label: 'Role bar', from: 4, to: 4 + props.wipeFrames },
      { label: 'Hold', from: inEnd, to: out },
      { label: 'Exit', from: out, to: Math.min(props.durationInFrames, out + inEnd) },
    ];
  },
};
