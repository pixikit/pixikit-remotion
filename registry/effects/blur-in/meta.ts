import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-blur-in',
  title: 'Blur in',
  description: 'Whatever it wraps comes into focus from a blur while it fades up and settles to full size.',
  kind: 'effect',
  category: 'entrances',
  access: 'free',
  order: 2,
  frames: 45,
  poster: 8,
  component: 'BlurIn',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'blur-in.tsx', target: 'src/pixikit/blur-in.tsx' }],
  props: [
    { name: 'delay', type: 'number', default: 6, description: 'Frame the focus starts on.', group: 'Timing', control: { type: 'slider', min: 0, max: 120, step: 1, unit: 'f' } },
    { name: 'duration', type: 'number', default: 4, description: 'How many frames the focus takes.', group: 'Timing', control: { type: 'slider', min: 1, max: 40, step: 1, unit: 'f' } },
    { name: 'blurFrom', type: 'number', default: 24, description: 'How blurred the content starts, for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 0, max: 80, step: 1, unit: 'px' } },
    { name: 'scaleFrom', type: 'number', default: 0.94, description: 'Size the content starts at.', group: 'Look', control: { type: 'slider', min: 0.7, max: 1.3, step: 0.01, unit: 'x' } },
    { name: 'easing', type: "'linear' | 'easeInCubic' | 'easeOutCubic' | 'easeInOutCubic' | 'easeOutQuart' | 'easeOutExpo' | 'easeInOutSine' | 'easeOutBack' | 'easeOutBackSoft'", default: 'easeOutCubic', description: 'The curve of the focus.', group: 'Timing', control: { type: 'select', options: ['linear', 'easeInCubic', 'easeOutCubic', 'easeInOutCubic', 'easeOutQuart', 'easeOutExpo', 'easeInOutSine', 'easeOutBack', 'easeOutBackSoft'], labels: ['Linear', 'Cubic in', 'Cubic out', 'Cubic in and out', 'Quart out', 'Expo out', 'Sine in and out', 'Back out', 'Soft back out'] } },
  ],
  prompt:
    'Wrap the content in the PixiKit video entrance "video-blur-in": <BlurIn {...blurInDefaults} delay={start}>content</BlurIn>. It suits a cut to a new shot: keep duration between 3 and 8 frames.',
};
