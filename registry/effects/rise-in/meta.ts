import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-rise-in',
  title: 'Rise in',
  description: 'Whatever it wraps rises into place from below, with an optional fade.',
  kind: 'effect',
  category: 'entrances',
  access: 'free',
  order: 1,
  frames: 45,
  poster: 10,
  component: 'RiseIn',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'rise-in.tsx', target: 'src/pixikit/rise-in.tsx' }],
  props: [
    { name: 'delay', type: 'number', default: 6, description: 'Frame the rise starts on.', group: 'Timing', control: { type: 'slider', min: 0, max: 120, step: 1, unit: 'f' } },
    { name: 'duration', type: 'number', default: 8, description: 'How many frames the rise takes.', group: 'Timing', control: { type: 'slider', min: 1, max: 40, step: 1, unit: 'f' } },
    { name: 'distance', type: 'number', default: 62, description: 'How far the content travels, for a 1080 wide frame. Negative comes down from above.', group: 'Look', control: { type: 'slider', min: -300, max: 300, step: 2, unit: 'px' } },
    { name: 'easing', type: "'linear' | 'easeInCubic' | 'easeOutCubic' | 'easeInOutCubic' | 'easeOutQuart' | 'easeOutExpo' | 'easeInOutSine' | 'easeOutBack' | 'easeOutBackSoft'", default: 'easeOutQuart', description: 'The curve of the rise.', group: 'Timing', control: { type: 'select', options: ['linear', 'easeInCubic', 'easeOutCubic', 'easeInOutCubic', 'easeOutQuart', 'easeOutExpo', 'easeInOutSine', 'easeOutBack', 'easeOutBackSoft'], labels: ['Linear', 'Cubic in', 'Cubic out', 'Cubic in and out', 'Quart out', 'Expo out', 'Sine in and out', 'Back out', 'Soft back out'] } },
    { name: 'fadeFrom', type: 'number', default: 1, description: 'Opacity at the start of the rise. 1 keeps it solid.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
  ],
  prompt:
    'Wrap the content in the PixiKit video entrance "video-rise-in": <RiseIn {...riseInDefaults} delay={start}>content</RiseIn>. Set delay to the frame the content should arrive on and keep duration under 12 frames for a cut that feels sharp.',
};
