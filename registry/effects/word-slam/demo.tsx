import React from 'react';
import type { VideoDemo } from '../../types';
import { SpeakerShot } from '../../_demo/effect-stage';
import { WordSlam, wordSlamDefaults, wordSlamSchema, type WordSlamProps } from './word-slam';

const Demo: React.FC<WordSlamProps> = (props) => (
  <SpeakerShot>
    <WordSlam {...props} />
  </SpeakerShot>
);

export const demo: VideoDemo<typeof wordSlamSchema> = {
  component: Demo,
  schema: wordSlamSchema,
  props: wordSlamDefaults,
  durationInFrames: (props) => Math.max(1, props.words.length) * props.framesPerWord,
  lanes: (props) => props.words.map((word, i) => ({ label: word, from: i * props.framesPerWord, to: (i + 1) * props.framesPerWord })),
};
