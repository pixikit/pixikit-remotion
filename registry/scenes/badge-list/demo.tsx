import type { VideoDemo } from '../../types';
import { BadgeList, badgeListDefaults, badgeListSchema } from './badge-list';

export const demo: VideoDemo<typeof badgeListSchema> = {
  component: BadgeList,
  schema: badgeListSchema,
  props: badgeListDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const last = Math.max(0, props.names.length - 1);
    return [
      { label: 'Card', from: 0, to: 6 },
      { label: 'Rows', from: props.firstAt, to: props.firstAt + last * props.stagger + props.rowFrames },
      { label: 'Badges', from: props.badgesAt, to: props.badgesAt + last * props.badgeStagger + 5, off: !props.badge },
      { label: 'Caption', from: 8, to: 16, off: !props.showCaption },
    ];
  },
};
