import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-scanline',
  title: 'Scanline',
  description: 'Sweeps a glowing band of light across a shot, like a scanner passing over it.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 2,
  frames: 78,
  poster: 30,
  component: 'Scanline',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'scanline.tsx', target: 'src/pixikit/scanline.tsx' }],
  props: [
    { name: 'color', type: 'string', default: '#7c3aed', description: 'Colour of the band.', group: 'Look', control: { type: 'color' } },
    { name: 'sweepFrames', type: 'number', default: 54, description: 'Frames for one sweep.', group: 'Timing', control: { type: 'slider', min: 6, max: 240, step: 1, unit: 'f' } },
    { name: 'restFrames', type: 'number', default: 24, description: 'Frames the band rests between two sweeps.', group: 'Timing', control: { type: 'slider', min: 0, max: 180, step: 1, unit: 'f' } },
    { name: 'bandSize', type: 'number', default: 40, description: 'Size of the band, in % of the frame height, or width when it sweeps sideways.', group: 'Look', control: { type: 'slider', min: 2, max: 100, step: 1, unit: '%' } },
    { name: 'opacity', type: 'number', default: 0.9, description: 'How strong the band is, from 0 to 1.', group: 'Look', control: { type: 'slider', min: 0.05, max: 1, step: 0.05 } },
    { name: 'blur', type: 'number', default: 12, description: 'How soft the glow of the band is.', group: 'Look', control: { type: 'slider', min: 0, max: 60, step: 1, unit: 'px' } },
    { name: 'direction', type: "'down' | 'up' | 'left' | 'right'", default: 'down', description: 'The way the band sweeps.', group: 'Look', control: { type: 'select', options: ['down', 'up', 'left', 'right'], labels: ['Down', 'Up', 'Left', 'Right'] } },
    { name: 'easing', type: "'linear' | 'ease-in-out'", default: 'ease-in-out', description: 'An even pace, or slow at both ends.', group: 'Timing', control: { type: 'select', options: ['linear', 'ease-in-out'], labels: ['Linear', 'Ease in out'] } },
  ],
  prompt:
    'Lay the PixiKit video overlay "video-scanline" over a shot: <Scanline {...scanlineDefaults}> with the shot as children. sweepFrames and restFrames set the rhythm, bandSize, blur and color the band, direction where it travels.',
};
