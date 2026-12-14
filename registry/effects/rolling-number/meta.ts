import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-rolling-number',
  title: 'Rolling number',
  description: 'A number that rolls like an odometer: only the digits that change move, up or down, in any language.',
  kind: 'effect',
  category: 'numbers',
  access: 'free',
  order: 1,
  frames: 75,
  poster: 27,
  component: 'RollingNumber',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'rolling-number.tsx', target: 'src/pixikit/rolling-number.tsx' }],
  props: [
    { name: 'from', type: 'number', default: 11906, description: 'The number shown before the roll.', group: 'Content', control: { type: 'slider', min: 0, max: 99999, step: 1 } },
    { name: 'value', type: 'number', default: 12480, description: 'The number it rolls to. Only the digits that differ move.', group: 'Content', control: { type: 'slider', min: 0, max: 99999, step: 1 } },
    { name: 'locale', type: 'string', default: 'en-US', description: 'The language the number is written in. Its own digits and separators are used.', group: 'Content', control: { type: 'select', options: ['en-US', 'de-DE', 'fr-FR', 'ja-JP', 'ar-EG', 'hi-IN', 'fa-IR'] } },
    { name: 'decimals', type: 'number', default: 0, description: 'Decimal places shown.', group: 'Content', control: { type: 'slider', min: 0, max: 3, step: 1 } },
    { name: 'startFrame', type: 'number', default: 20, description: 'Frame the roll starts on.', group: 'Timing', control: { type: 'slider', min: 0, max: 300, step: 1, unit: 'f' } },
    { name: 'rollFrames', type: 'number', default: 14, description: 'How long one roll takes.', group: 'Timing', control: { type: 'slider', min: 4, max: 90, step: 1, unit: 'f' } },
    { name: 'easing', type: 'EasingName', default: 'easeOutQuart', description: 'The pace of a roll.', group: 'Timing', control: { type: 'select', options: ['linear', 'easeInCubic', 'easeOutCubic', 'easeInOutCubic', 'easeOutQuart', 'easeOutExpo', 'easeInOutSine', 'easeOutBack', 'easeOutBackSoft'] } },
    { name: 'fontSize', type: 'number', default: 96, description: 'Size of the digits. It shrinks to fit a narrow frame.', group: 'Look', control: { type: 'slider', min: 16, max: 240, step: 2, unit: 'px' } },
    { name: 'color', type: 'string', default: '#ffffff', description: 'Colour of the digits.', group: 'Look', control: { type: 'color' } },
    { name: 'settle', type: 'number', default: 0, description: 'How far the digits run past the number and spring back when the roll ends.', group: 'Timing', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
  ],
  prompt:
    'Use the PixiKit video effect "video-rolling-number" for a number that rolls like an odometer: <RollingNumber {...rollingNumberDefaults} from={11906} value={12480} />. startFrame and rollFrames time the roll, locale picks the digits and separators.',
};
