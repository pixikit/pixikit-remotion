import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-aurora',
  title: 'Aurora',
  description: 'Soft, blurred colour that drifts behind a title, a logo or a whole scene.',
  kind: 'effect',
  category: 'backgrounds',
  access: 'free',
  order: 1,
  frames: 120,
  poster: 60,
  component: 'Aurora',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'aurora.tsx', target: 'src/pixikit/aurora.tsx' }],
  props: [
    { name: 'colors', type: 'string[]', default: ['#2563eb', '#7c3aed', '#f0abfc'], description: 'One drifting blob per colour.', group: 'Look', control: { type: 'colors' } },
    { name: 'blur', type: 'number', default: 120, description: 'How soft the blobs are, in pixels for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 0, max: 300, step: 5, unit: 'px' } },
    { name: 'speed', type: 'number', default: 1, description: 'How fast the blobs drift; 1 is the normal pace, 2 twice as fast.', group: 'Timing', control: { type: 'slider', min: 0, max: 4, step: 0.1, unit: 'x' } },
    { name: 'opacity', type: 'number', default: 0.55, description: 'How strong the colour is, from 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'backgroundColor', type: 'string', default: '#0a0a12', description: 'Colour behind the blobs.', group: 'Look', control: { type: 'color' } },
    { name: 'seed', type: 'number', default: 0, description: 'Shifts where each blob starts its drift.', group: 'Look', control: { type: 'slider', min: 0, max: 20, step: 0.5 } },
    { name: 'loopFrames', type: 'number', default: 0, description: 'Makes the drift repeat exactly every this many frames. 0 leaves it free.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 30, unit: 'f' } },
  ],
  prompt:
    'Put the PixiKit video background "video-aurora" behind the scene content: <Aurora {...auroraDefaults}> with the content as children. Pass two to five colours from the brand palette, keep opacity around 0.4 to 0.6 so text stays readable, and set loopFrames to the scene length when the clip has to loop.',
};
