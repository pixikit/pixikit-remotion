import type { VideoDemo } from '../../types';
import { BarLadder, barLadderDefaults, barLadderSchema } from './bar-ladder';

export const demo: VideoDemo<typeof barLadderSchema> = {
  component: BarLadder,
  schema: barLadderSchema,
  props: barLadderDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Title', from: 0, to: 12 },
    { label: 'Bars', from: 12, to: 12 + (props.labels.length - 1) * props.stagger + props.growFrames },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
