import type { VideoDemo } from '../../types';
import { MilestoneCounter, milestoneCounterDefaults, milestoneCounterSchema } from './milestone-counter';

export const demo: VideoDemo<typeof milestoneCounterSchema> = {
  component: MilestoneCounter,
  schema: milestoneCounterSchema,
  props: milestoneCounterDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const span = props.to - props.from;
    const share = span === 0 ? 1 : Math.max(0, Math.min(1, (props.milestone - props.from) / span));
    const cross = Math.round(props.countStart + (1 - Math.cbrt(1 - share)) * props.countFrames);
    return [
      { label: 'Card', from: 0, to: 6 },
      { label: 'Count', from: props.countStart, to: props.countStart + props.countFrames },
      { label: 'Badge', from: cross, to: cross + props.badgeFrames, off: !props.badge },
      { label: 'Caption', from: 8, to: 16, off: !props.showCaption },
    ];
  },
};
