import React from 'react';
import type { VideoDemo } from '../../types';
import { SpeakerShot } from '../../_demo/effect-stage';
import { KaraokeLine, karaokeLineDefaults, karaokeLineLength, karaokeLineSchema, type KaraokeLineProps } from './karaoke-line';

const Demo: React.FC<KaraokeLineProps> = (props) => (
  <SpeakerShot>
    <KaraokeLine {...props} />
  </SpeakerShot>
);

export const demo: VideoDemo<typeof karaokeLineSchema> = {
  component: Demo,
  schema: karaokeLineSchema,
  props: karaokeLineDefaults,
  durationInFrames: (props) => Math.max(1, karaokeLineLength(props)),
  lanes: (props) => {
    let start = 0;
    return props.phrases.map((phrase) => {
      const length = phrase.split(/\s+/).filter(Boolean).length * props.framesPerWord + props.holdFrames;
      const lane = { label: phrase, from: start, to: start + length };
      start += length;
      return lane;
    });
  },
};
