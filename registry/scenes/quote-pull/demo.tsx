import type { VideoDemo } from '../../types';
import { QuotePull, quotePullDefaults, quotePullSchema } from './quote-pull';

export const demo: VideoDemo<typeof quotePullSchema> = {
  component: QuotePull,
  schema: quotePullSchema,
  props: quotePullDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Mark', from: 0, to: 10 },
    { label: 'Lines', from: 8, to: 54 },
    { label: 'Emphasis', from: 34, to: 70, off: !props.emphasis },
    { label: 'Author', from: 58, to: 76 },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
