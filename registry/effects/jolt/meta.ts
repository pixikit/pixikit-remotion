import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-jolt',
  title: 'Jolt',
  description: 'A shake that hits hard and dies away. Wrap anything in it to land an impact, an error or a beat.',
  kind: 'effect',
  category: 'motion',
  access: 'free',
  order: 1,
  frames: 45,
  poster: 11,
  component: 'Jolt',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'jolt.tsx', target: 'src/pixikit/jolt.tsx' }],
  props: [
    { name: 'startAt', type: 'number', default: 0, description: 'Frame the shake starts on.', group: 'Timing', control: { type: 'slider', min: 0, max: 300, step: 1, unit: 'f' } },
    { name: 'frames', type: 'number', default: 18, description: 'How long the shake lasts.', group: 'Timing', control: { type: 'slider', min: 2, max: 120, step: 1, unit: 'f' } },
    { name: 'repeatEvery', type: 'number', default: 0, description: 'Shake again every this many frames. 0 shakes once.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 1, unit: 'f' } },
    { name: 'axis', type: "'both' | 'x' | 'y'", default: 'both', description: 'Direction of the shake.', group: 'Look', control: { type: 'select', options: ['both', 'x', 'y'], labels: ['Both', 'Side to side', 'Up and down'] } },
    { name: 'intensity', type: 'number', default: 16, description: 'How far the content moves at the start.', group: 'Look', control: { type: 'slider', min: 0, max: 120, step: 1, unit: 'px' } },
    { name: 'rotation', type: 'number', default: 1.6, description: 'How far the content turns at the start.', group: 'Look', control: { type: 'slider', min: 0, max: 20, step: 0.1, unit: 'deg' } },
    { name: 'punch', type: 'number', default: 0.05, description: 'How much the content grows on the hit.', group: 'Look', control: { type: 'slider', min: 0, max: 0.5, step: 0.01 } },
    { name: 'frequency', type: 'number', default: 22, description: 'How many shakes per second.', group: 'Look', control: { type: 'slider', min: 1, max: 60, step: 1 } },
    { name: 'decay', type: 'number', default: 2.2, description: 'How fast the shake dies away.', group: 'Look', control: { type: 'slider', min: 0.2, max: 8, step: 0.1 } },
    { name: 'seed', type: 'number', default: 2, description: 'Seed of the shake pattern. The same seed always renders the same frames.', group: 'Look', control: { type: 'slider', min: 0, max: 999, step: 1 } },
  ],
  prompt:
    'Wrap the content in the PixiKit video effect "video-jolt": <Jolt {...joltDefaults} startAt={hitFrame}>content</Jolt>. Time startAt to the moment something lands. Keep intensity under 30 for text.',
};
