import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-soft-wipe',
  title: 'Soft wipe',
  description: 'A wipe with a feathered edge, and a little depth as the next shot settles in.',
  kind: 'transition',
  category: 'transitions',
  access: 'free',
  order: 18,
  frames: 46,
  poster: 23,
  component: 'softWipe',
  free: true,
  dependencies: ['remotion', 'zod', '@remotion/transitions'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'soft-wipe.tsx', target: 'src/pixikit/soft-wipe.tsx' }],
  props: [
    { name: 'durationInFrames', type: 'number', default: 22, description: 'How long the transition runs. Pass it to the timing.', group: 'Timing', control: { type: 'slider', min: 4, max: 60, step: 1, unit: 'f' } },
    { name: 'direction', type: '\'left\' | \'right\' | \'up\' | \'down\'', default: 'right', description: 'The way the edge travels.', group: 'Look', control: { type: 'select', options: ['left', 'right', 'up', 'down'], labels: ['Left', 'Right', 'Up', 'Down'] } },
    { name: 'edgeSoftness', type: 'number', default: 0.12, description: 'Width of the feathered edge, as a share of the frame.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'depth', type: 'number', default: 0.08, description: 'How far the next shot settles back in size. 0 keeps both shots flat.', group: 'Look', control: { type: 'slider', min: 0, max: 0.4, step: 0.01 } },
  ],
  prompt:
    'Use the PixiKit video transition "video-soft-wipe" between two shots in a <TransitionSeries>: presentation={softWipe()} with timing={linearTiming({ durationInFrames: softWipeDefaults.durationInFrames })}. direction sets the way the edge travels, edgeSoftness the feather, depth the settle of the next shot.',
};
