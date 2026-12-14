import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-safe-guides',
  title: 'Safe guides',
  description: 'Guides for the parts of a vertical frame that app buttons and captions cover. A preview aid: it stays out of the render unless you turn it on.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 9,
  frames: 60,
  poster: 30,
  component: 'SafeGuides',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'safe-guides.tsx', target: 'src/pixikit/safe-guides.tsx' }],
  props: [
    { name: 'preset', type: "'all' | 'tiktok' | 'reels' | 'shorts'", default: 'all', description: 'Which app the margins are for. All shows the widest margin of the three.', group: 'Look', control: { type: 'select', options: ['all', 'tiktok', 'reels', 'shorts'], labels: ['All', 'TikTok', 'Reels', 'Shorts'] } },
    { name: 'mode', type: "'zones' | 'outline'", default: 'zones', description: 'Shade the covered zones, or outline the safe area.', group: 'Look', control: { type: 'select', options: ['zones', 'outline'], labels: ['Zones', 'Outline'] } },
    { name: 'showLabels', type: 'boolean', default: true, description: 'Name each zone.', group: 'Look', control: { type: 'switch' } },
    { name: 'includeInRender', type: 'boolean', default: false, description: 'Draw the guides in the rendered video too. Off keeps them in the preview only.', group: 'Look', control: { type: 'switch' } },
    { name: 'opacity', type: 'number', default: 0.5, description: 'How strong the guides are.', group: 'Look', control: { type: 'slider', min: 0.1, max: 1, step: 0.05 } },
    { name: 'color', type: 'string', default: '#ff4d7d', description: 'Color of the guides.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video overlay "video-safe-guides" as the last layer of a vertical composition while you lay it out: <SafeGuides {...safeGuidesDefaults} />. It shows in the preview and is left out of the render. Keep captions and buttons out of the shaded zones.',
};
