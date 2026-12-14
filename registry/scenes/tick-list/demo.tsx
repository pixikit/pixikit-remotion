import type { VideoDemo } from '../../types';
import { TickList, tickListDefaults, tickListSchema } from './tick-list';

export const demo: VideoDemo<typeof tickListSchema> = {
  component: TickList,
  schema: tickListSchema,
  props: tickListDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const last = Math.max(0, props.items.length - 1);
    return [
      { label: 'Card', from: 0, to: 6 },
      { label: 'Rows', from: props.rowStart, to: props.rowStart + last * props.rowStagger + 6 },
      { label: 'Ticks', from: props.ticksAt, to: props.ticksAt + last * props.tickStagger + props.tickFrames },
      { label: 'Caption', from: 10, to: 18, off: !props.showCaption },
    ];
  },
};
