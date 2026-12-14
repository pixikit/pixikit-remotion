import type { VideoDemo } from '../../types';
import { StepRail, stepRailDefaults, stepRailSchema } from './step-rail';

export const demo: VideoDemo<typeof stepRailSchema> = {
  component: StepRail,
  schema: stepRailSchema,
  props: stepRailDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Title', from: 0, to: 14 },
    { label: 'Steps', from: 14, to: 30 + (props.steps.length - 1) * props.stagger },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
