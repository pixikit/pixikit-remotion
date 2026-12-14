import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-name-strap',
  title: 'Name strap',
  description: 'A lower third: a name bar over a role bar, wiped in from the side and wiped out again at the end.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 6,
  frames: 120,
  poster: 50,
  component: 'NameStrap',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'name-strap.tsx', target: 'src/pixikit/name-strap.tsx' }],
  props: [
    { name: 'name', type: 'string', default: 'FoPost Studio', description: 'The name on the top bar.', group: 'Content', control: { type: 'text' } },
    { name: 'role', type: 'string', default: 'Weekly planning tips', description: 'The line on the bar below. Empty leaves the name bar alone.', group: 'Content', control: { type: 'text' } },
    { name: 'badge', type: 'string', default: '', description: 'A short tag beside the name. Empty leaves it out.', group: 'Content', control: { type: 'text' } },
    { name: 'align', type: "'left' | 'right'", default: 'left', description: 'Side of the frame the strap sits on.', group: 'Look', control: { type: 'select', options: ['left', 'right'], labels: ['Left', 'Right'] } },
    { name: 'durationInFrames', type: 'number', default: 120, description: 'Length of the strap, from the first wipe to the last.', group: 'Timing', control: { type: 'slider', min: 40, max: 600, step: 1, unit: 'f' } },
    { name: 'holdFrames', type: 'number', default: 0, description: 'How long the strap holds before it leaves. 0 holds until the end.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 1, unit: 'f' } },
    { name: 'wipeFrames', type: 'number', default: 12, description: 'How many frames each bar takes to wipe in.', group: 'Timing', control: { type: 'slider', min: 4, max: 40, step: 1, unit: 'f' } },
    { name: 'y', type: 'number', default: 1480, description: 'Top of the strap, measured on a 1920 tall frame.', group: 'Look', control: { type: 'slider', min: 200, max: 1800, step: 10, unit: 'px' } },
    { name: 'nameColor', type: 'string', default: '#1e88ff', description: 'Color of the name bar.', group: 'Look', control: { type: 'color' } },
    { name: 'roleColor', type: 'string', default: '#0b1220', description: 'Color of the role bar.', group: 'Look', control: { type: 'color' } },
    { name: 'nameTextColor', type: 'string', default: '#ffffff', description: 'Color of the name.', group: 'Look', control: { type: 'color' } },
    { name: 'roleTextColor', type: 'string', default: '#ffffff', description: 'Color of the role.', group: 'Look', control: { type: 'color' } },
    { name: 'fontSize', type: 'number', default: 72, description: 'Size of the name for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 40, max: 120, step: 2, unit: 'px' } },
  ],
  prompt:
    'Add the PixiKit video overlay "video-name-strap" over a speaker: <NameStrap {...nameStrapDefaults} name={name} role={role} />. Give its sequence durationInFrames frames. Keep the name to a few words so the bar stays inside the frame.',
};
