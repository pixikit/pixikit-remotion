import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-jump-streaks',
  title: 'Jump streaks',
  description: 'A hyperspace jump: glowing streaks of stars rush out from the centre in three colours.',
  kind: 'effect',
  category: 'backgrounds',
  access: 'free',
  order: 7,
  frames: 120,
  poster: 70,
  component: 'JumpStreaks',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'jump-streaks.tsx', target: 'src/pixikit/jump-streaks.tsx' }],
  props: [
    { name: 'speed', type: 'number', default: 0.5, description: 'How fast the streaks rush out.', group: 'Timing', control: { type: 'slider', min: 0.1, max: 3, step: 0.05 } },
    { name: 'primaryColor', type: 'string', default: '#5227FF', description: 'The main streak colour.', group: 'Look', control: { type: 'color' } },
    { name: 'secondaryColor', type: 'string', default: '#FF9FFC', description: 'The second streak colour.', group: 'Look', control: { type: 'color' } },
    { name: 'tertiaryColor', type: 'string', default: '#B19EEF', description: 'The third streak colour.', group: 'Look', control: { type: 'color' } },
    { name: 'streakCount', type: 'number', default: 128, description: 'Number of streaks around the centre.', group: 'Look', control: { type: 'slider', min: 32, max: 256, step: 1 } },
    { name: 'stretchFactor', type: 'number', default: 0.05, description: 'How long each streak is stretched.', group: 'Look', control: { type: 'slider', min: 0.01, max: 0.2, step: 0.005 } },
    { name: 'intensity', type: 'number', default: 1, description: 'Brightness of the streaks.', group: 'Look', control: { type: 'slider', min: 0, max: 3, step: 0.05 } },
    { name: 'rotation', type: 'number', default: 0, description: 'Rotates the whole tunnel, in radians.', group: 'Look', control: { type: 'slider', min: -3.14, max: 3.14, step: 0.01 } },
    { name: 'fadePower', type: 'number', default: 2, description: 'How sharply streaks fade in near the centre. Higher values keep the centre darker.', group: 'Look', control: { type: 'slider', min: 0.5, max: 4, step: 0.05 } },
    { name: 'opacity', type: 'number', default: 1, description: 'Opacity of the whole effect.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'backgroundColor', type: 'string', default: '#05030f', description: 'Colour behind the streaks.', group: 'Look', control: { type: 'color' } },
    { name: 'seed', type: 'number', default: 0, description: 'Starts the motion from another moment.', group: 'Look', control: { type: 'slider', min: 0, max: 20, step: 0.5 } },
    { name: 'loopFrames', type: 'number', default: 0, description: 'Makes the motion repeat exactly every this many frames. 0 leaves it free.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 30, unit: 'f' } },
  ],
  prompt:
    'Put the PixiKit video background "video-jump-streaks" behind the scene content: <JumpStreaks {...jumpStreaksDefaults}> with the content as children. primaryColor, secondaryColor and tertiaryColor tint the streaks; speed, streakCount, stretchFactor and fadePower shape the tunnel. Render with --gl=angle.',
};
