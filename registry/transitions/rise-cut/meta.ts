import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-rise-cut',
  title: 'Rise cut',
  description: 'The next shot rises over the last one and settles, a cut with a little lift.',
  kind: 'transition',
  category: 'transitions',
  access: 'free',
  order: 2,
  frames: 60,
  poster: 30,
  component: 'riseCut',
  dependencies: ['remotion', 'zod', '@remotion/transitions'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'rise-cut.tsx', target: 'src/pixikit/rise-cut.tsx' }],
  props: [
    { name: 'durationInFrames', type: 'number', default: 8, description: 'How long the transition runs. Pass it to the timing.', group: 'Timing', control: { type: 'slider', min: 2, max: 30, step: 1, unit: 'f' } },
    { name: 'distance', type: 'number', default: 62, description: 'How far below its place the next shot starts, in pixels for a 1080 wide frame. Negative comes from above.', group: 'Look', control: { type: 'slider', min: -300, max: 300, step: 1, unit: 'px' } },
    { name: 'easing', type: 'EasingName', default: 'easeOutQuart', description: 'The pace of the rise.', group: 'Timing', control: { type: 'select', options: ['linear', 'easeInCubic', 'easeOutCubic', 'easeInOutCubic', 'easeOutQuart', 'easeOutExpo', 'easeInOutSine', 'easeOutBack', 'easeOutBackSoft'] } },
    { name: 'fadeFrom', type: 'number', default: 1, description: 'Opacity the next shot starts at. 1 is a hard cut that rises.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'blackFrames', type: 'number', default: 0, description: 'Black frames before the next shot appears.', group: 'Timing', control: { type: 'slider', min: 0, max: 10, step: 1, unit: 'f' } },
    { name: 'backgroundColor', type: 'string', default: '#000000', description: 'Colour under the rising shot.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Use the PixiKit video transition "video-rise-cut" between two shots in a <TransitionSeries>: presentation={riseCut()} with timing={linearTiming({ durationInFrames: riseCutDefaults.durationInFrames })}. distance sets the lift; fadeFrom 0 with blackFrames 2 gives a softer card entrance.',
};
