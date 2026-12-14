import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-color-swells',
  title: 'Color swells',
  description: 'Smooth, flowing swells of colour: two hues folded into liquid bands that drift and curl.',
  kind: 'effect',
  category: 'backgrounds',
  access: 'free',
  order: 2,
  frames: 120,
  poster: 60,
  component: 'ColorSwells',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'color-swells.tsx', target: 'src/pixikit/color-swells.tsx' }],
  props: [
    { name: 'speed', type: 'number', default: 1, description: 'Time scale of the motion.', group: 'Timing', control: { type: 'slider', min: 0, max: 3, step: 0.05, unit: 'x' } },
    { name: 'color1', type: 'string', default: '#00ff88', description: 'Colour of the bands.', group: 'Look', control: { type: 'color' } },
    { name: 'color2', type: 'string', default: '#0088ff', description: 'Colour of the highlights between the bands.', group: 'Look', control: { type: 'color' } },
    { name: 'frequency', type: 'number', default: 1, description: 'How many swells fit across the frame.', group: 'Look', control: { type: 'slider', min: 0.5, max: 3, step: 0.05 } },
    { name: 'intensity', type: 'number', default: 1, description: 'How sharply the bands stand out.', group: 'Look', control: { type: 'slider', min: 0.1, max: 3, step: 0.05 } },
    { name: 'complexity', type: 'number', default: 1, description: 'How many times the swells fold over themselves.', group: 'Look', control: { type: 'slider', min: 0, max: 2, step: 0.05 } },
    { name: 'opacity', type: 'number', default: 1, description: 'Opacity of the whole effect.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'transparent', type: 'boolean', default: false, description: 'Leaves the area between the bands transparent.', group: 'Look', control: { type: 'switch' } },
    { name: 'backgroundColor', type: 'string', default: '#0a0a12', description: 'Colour behind the bands when transparent is off.', group: 'Look', control: { type: 'color' } },
    { name: 'seed', type: 'number', default: 0, description: 'Starts the swells from another moment of their motion.', group: 'Look', control: { type: 'slider', min: 0, max: 20, step: 0.5 } },
    { name: 'loopFrames', type: 'number', default: 0, description: 'Makes the motion repeat exactly every this many frames. 0 leaves it free.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 30, unit: 'f' } },
    { name: 'steps', type: 'number', default: 0, description: 'Cuts the blend into this many flat colour bands. 0 keeps it smooth.', group: 'Look', control: { type: 'slider', min: 0, max: 12, step: 1 } },
  ],
  prompt:
    'Put the PixiKit video background "video-color-swells" behind the scene content: <ColorSwells {...colorSwellsDefaults}> with the content as children. color1 is the band colour and color2 the highlight between bands; frequency, complexity and intensity shape the swells and speed sets the drift. Render with --gl=angle.',
};
