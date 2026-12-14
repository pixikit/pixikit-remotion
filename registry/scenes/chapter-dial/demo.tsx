import type { VideoDemo } from '../../types';
import { ChapterDial, chapterDialDefaults, chapterDialSchema } from './chapter-dial';

export const demo: VideoDemo<typeof chapterDialSchema> = {
  component: ChapterDial,
  schema: chapterDialSchema,
  props: chapterDialDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Title', from: 0, to: 9 },
    { label: 'Wheel turn', from: props.turnStart, to: props.turnStart + props.turnFrames },
    { label: 'Number', from: props.turnStart, to: props.turnStart + Math.round(props.turnFrames * 0.6) },
    { label: 'Label', from: props.turnStart + props.turnFrames - 8, to: props.turnStart + props.turnFrames },
    { label: 'Caption', from: 10, to: 18, off: !props.showCaption },
  ],
};
