import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { TypedHeadline, typedHeadlineDefaults, typedHeadlineSchema } from './typed-headline';

export const demo: VideoDemo<typeof typedHeadlineSchema> = {
  component: TypedHeadline,
  schema: typedHeadlineSchema,
  props: { ...typedHeadlineDefaults, screen: staticFile('pixikit/fopost-banner.jpg'), speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Title', from: 0, to: 4 },
    { label: 'Bar', from: props.barStart, to: props.barStart + props.barFrames },
    { label: 'Typing', from: props.typeStart, to: Math.round(props.typeStart + props.typed.length * props.framesPerChar) },
    { label: 'Panel', from: 6, to: 16 },
    { label: 'Caption', from: 8, to: 16, off: !props.showCaption },
  ],
};
