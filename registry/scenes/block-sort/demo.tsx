import type { VideoDemo } from '../../types';
import { BlockSort, blockSortDefaults, blockSortSchema } from './block-sort';

export const demo: VideoDemo<typeof blockSortSchema> = {
  component: BlockSort,
  schema: blockSortSchema,
  props: blockSortDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const total = props.labels.reduce((sum, _, i) => sum + Math.max(0, Math.round(Number(props.counts[i]) || 0)), 0);
    const landed = props.sortAt + Math.max(0, total - 1) * props.stagger + props.flyFrames;
    return [
      { label: 'Pile', from: 0, to: 12 },
      { label: 'Rows', from: props.rowsAt, to: props.rowsAt + (props.labels.length - 1) * 2 + 4 },
      { label: 'Sort', from: props.sortAt, to: landed },
      { label: 'Badge', from: landed + 2, to: landed + 6, off: !props.badge },
      { label: 'Caption', from: 10, to: 18, off: !props.showCaption },
    ];
  },
};
