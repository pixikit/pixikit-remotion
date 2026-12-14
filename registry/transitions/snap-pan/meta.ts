import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-snap-pan',
  title: 'Snap pan',
  description: 'A fast whip from one shot to the next, with motion blur along the way it moves.',
  kind: 'transition',
  category: 'transitions',
  access: 'free',
  order: 9,
  frames: 54,
  poster: 27,
  component: 'snapPan',
  free: true,
  dependencies: ['remotion', 'zod', '@remotion/transitions'],
  registryDependencies: [],
  files: [{ source: 'snap-pan.tsx', target: 'src/pixikit/snap-pan.tsx' }],
  props: [
    { name: 'durationInFrames', type: 'number', default: 14, description: 'How long the transition runs. Pass it to the timing.', group: 'Timing', control: { type: 'slider', min: 4, max: 60, step: 1, unit: 'f' } },
    { name: 'direction', type: '\'left\' | \'right\' | \'up\' | \'down\'', default: 'left', description: 'The way both shots move.', group: 'Look', control: { type: 'select', options: ['left', 'right', 'up', 'down'], labels: ['Left', 'Right', 'Up', 'Down'] } },
    { name: 'blur', type: 'number', default: 26, description: 'Motion blur at the fastest point, for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 0, max: 80, step: 1, unit: 'px' } },
    { name: 'travel', type: 'number', default: 1, description: 'How far the shots move, as a share of the frame. Under 1 the next shot also fades in.', group: 'Look', control: { type: 'slider', min: 0.2, max: 1, step: 0.05 } },
    { name: 'punch', type: 'number', default: 2.2, description: 'How hard the move speeds up and brakes. 1 is an even pace.', group: 'Timing', control: { type: 'slider', min: 1, max: 5, step: 0.1 } },
  ],
  prompt:
    'Use the PixiKit video transition "video-snap-pan" between two shots in a <TransitionSeries>: presentation={snapPan()} with timing={linearTiming({ durationInFrames: snapPanDefaults.durationInFrames })}. Keep it short (10 to 16 frames). direction picks the way the shots move, blur the smear at the fastest point.',
};
