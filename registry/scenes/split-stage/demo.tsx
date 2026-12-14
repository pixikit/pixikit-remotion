import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { SplitStage, splitStageDefaults, splitStageSchema } from './split-stage';

export const demo: VideoDemo<typeof splitStageSchema> = {
  component: SplitStage,
  schema: splitStageSchema,
  props: { ...splitStageDefaults, broll: staticFile('pixikit/fopost-banner.jpg'), speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Zoom in', from: 0, to: props.introFrames, off: !props.intro },
    ...props.phrases.map((phrase, i) => ({ label: phrase, from: i * props.framesPerPhrase, to: i === props.phrases.length - 1 ? props.duration : (i + 1) * props.framesPerPhrase })),
  ],
};
