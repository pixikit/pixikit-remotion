import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { FitCheck, fitCheckDefaults, fitCheckSchema } from './fit-check';

export const demo: VideoDemo<typeof fitCheckSchema> = {
  component: FitCheck,
  schema: fitCheckSchema,
  props: { ...fitCheckDefaults, speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const end = props.growAt + props.growFrames;
    return [
      { label: 'Title', from: 0, to: 5 },
      { label: 'Limit box', from: 1, to: 6 },
      { label: 'Bar', from: props.growAt, to: end },
      { label: 'Over label', from: end, to: end + 6, off: props.ratio <= 1 || !props.overLabel },
      { label: 'Caption', from: 8, to: 16, off: !props.showCaption },
    ];
  },
};
