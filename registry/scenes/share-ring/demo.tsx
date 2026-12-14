import type { VideoDemo } from '../../types';
import { ShareRing, shareRingDefaults, shareRingSchema } from './share-ring';

export const demo: VideoDemo<typeof shareRingSchema> = {
  component: ShareRing,
  schema: shareRingSchema,
  props: shareRingDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Slices', from: 4, to: 4 + (props.labels.length - 1) * props.stagger + props.growFrames },
    { label: 'Legend', from: 10, to: 22 + (props.labels.length - 1) * props.stagger, off: !props.showLegend },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
