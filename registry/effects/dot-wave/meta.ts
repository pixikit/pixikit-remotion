import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-dot-wave',
  title: 'Dot wave',
  description: 'A field of dots with a wave travelling through it: each dot lifts, grows and brightens as the wave passes.',
  kind: 'effect',
  category: 'backgrounds',
  access: 'free',
  order: 12,
  frames: 108,
  poster: 40,
  component: 'DotWave',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'dot-wave.tsx', target: 'src/pixikit/dot-wave.tsx' }],
  props: [
    { name: 'columns', type: 'number', default: 0, description: 'Dots across. 0 fills the frame.', group: 'Look', control: { type: 'slider', min: 0, max: 60, step: 1 } },
    { name: 'rows', type: 'number', default: 0, description: 'Dots down. 0 fills the frame.', group: 'Look', control: { type: 'slider', min: 0, max: 100, step: 1 } },
    { name: 'dotSize', type: 'number', default: 16, description: 'Diameter of a dot at rest.', group: 'Look', control: { type: 'slider', min: 4, max: 48, step: 1, unit: 'px' } },
    { name: 'gap', type: 'number', default: 28, description: 'Space between dots.', group: 'Look', control: { type: 'slider', min: 4, max: 80, step: 1, unit: 'px' } },
    { name: 'color', type: 'string', default: '#7c3aed', description: 'Colour of the dots.', group: 'Look', control: { type: 'color' } },
    { name: 'amplitude', type: 'number', default: 22, description: 'How far a dot lifts on the crest.', group: 'Look', control: { type: 'slider', min: 0, max: 60, step: 1, unit: 'px' } },
    { name: 'cycleFrames', type: 'number', default: 54, description: 'Frames from one crest to the trough. The wave repeats exactly every twice this.', group: 'Timing', control: { type: 'slider', min: 12, max: 180, step: 1, unit: 'f' } },
    { name: 'direction', type: "'right' | 'left' | 'down' | 'up'", default: 'right', description: 'Which way the wave travels.', group: 'Look', control: { type: 'select', options: ['right', 'left', 'down', 'up'], labels: ['Right', 'Left', 'Down', 'Up'] } },
    { name: 'opacity', type: 'number', default: 1, description: 'Opacity of the dots.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'backgroundColor', type: 'string', default: '#0a0a12', description: 'Colour behind the dots.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Put the PixiKit video background "video-dot-wave" behind the scene content: <DotWave {...dotWaveDefaults}> with the content as children. dotSize and gap set the grid, amplitude and cycleFrames the wave, direction where it travels. It loops exactly every cycleFrames times two.',
};
