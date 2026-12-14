import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-zoom-blur',
  title: 'Zoom blur',
  description: 'The last shot pushes in, and the next one lands from a larger scale through a blur that peaks at the cut.',
  kind: 'transition',
  category: 'transitions',
  access: 'free',
  order: 1,
  frames: 60,
  poster: 30,
  component: 'zoomBlur',
  dependencies: ['remotion', 'zod', '@remotion/transitions'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'zoom-blur.tsx', target: 'src/pixikit/zoom-blur.tsx' }],
  props: [
    { name: 'durationInFrames', type: 'number', default: 8, description: 'How long the transition runs. Pass it to the timing.', group: 'Timing', control: { type: 'slider', min: 4, max: 30, step: 1, unit: 'f' } },
    { name: 'startScale', type: 'number', default: 1.38, description: 'How far the next shot is pushed in when it lands.', group: 'Look', control: { type: 'slider', min: 1, max: 2, step: 0.01, unit: 'x' } },
    { name: 'exitScale', type: 'number', default: 1.12, description: 'How far the last shot pushes in before the cut.', group: 'Look', control: { type: 'slider', min: 1, max: 1.6, step: 0.01, unit: 'x' } },
    { name: 'blurPeak', type: 'number', default: 16, description: 'Blur at the cut, in pixels for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 0, max: 60, step: 1, unit: 'px' } },
    { name: 'direction', type: "'vertical' | 'horizontal' | 'both'", default: 'vertical', description: 'Which way the blur smears.', group: 'Look', control: { type: 'select', options: ['vertical', 'horizontal', 'both'], labels: ['Vertical', 'Horizontal', 'Both'] } },
    { name: 'cutAt', type: 'number', default: 0.3, description: 'Where in the transition the cut falls, from 0 to 0.9.', group: 'Timing', control: { type: 'slider', min: 0, max: 0.9, step: 0.05 } },
  ],
  prompt:
    'Use the PixiKit video transition "video-zoom-blur" between two shots in a <TransitionSeries>: presentation={zoomBlur()} with timing={linearTiming({ durationInFrames: zoomBlurDefaults.durationInFrames })}. Keep it between 6 and 10 frames so it reads as a cut with energy.',
};
