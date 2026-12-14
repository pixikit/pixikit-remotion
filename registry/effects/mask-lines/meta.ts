import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-mask-lines',
  title: 'Mask lines',
  description: 'Lines of a headline slide up out of nothing, one after another, and leave the same way.',
  kind: 'effect',
  category: 'text',
  access: 'free',
  order: 18,
  frames: 90,
  poster: 40,
  component: 'MaskLines',
  free: true,
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'mask-lines.tsx', target: 'src/pixikit/mask-lines.tsx' }],
  props: [
    { name: 'lines', type: 'string[]', default: ['Plan every post', 'in one calendar', 'with FoPost'], description: 'The headline, one entry per line.', group: 'Content', control: { type: 'list' } },
    { name: 'stagger', type: 'number', default: 6, description: 'Frames between one line and the next.', group: 'Timing', control: { type: 'slider', min: 0, max: 30, step: 1, unit: 'f' } },
    { name: 'lineFrames', type: 'number', default: 16, description: 'How many frames one line takes.', group: 'Timing', control: { type: 'slider', min: 2, max: 60, step: 1, unit: 'f' } },
    { name: 'lineGap', type: 'number', default: 0.18, description: 'Space between the lines.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01, unit: 'em' } },
    { name: 'from', type: '\'below\' | \'above\'', default: 'below', description: 'The side the lines come from.', group: 'Look', control: { type: 'select', options: ['below', 'above'], labels: ['From below', 'From above'] } },
    { name: 'exit', type: 'boolean', default: true, description: 'On, the lines leave again before the end.', group: 'Timing', control: { type: 'switch' } },
    { name: 'durationInFrames', type: 'number', default: 90, description: 'Length of the clip. The exit ends on its last frame.', group: 'Timing', control: { type: 'slider', min: 30, max: 300, step: 1, unit: 'f' } },
    { name: 'y', type: 'number', default: 44, description: 'Where the centre of the text sits, as a percent of the frame height.', group: 'Look', control: { type: 'slider', min: 5, max: 95, step: 1, unit: '%' } },
    { name: 'fontSize', type: 'number', default: 118, description: 'Text size for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 40, max: 260, step: 2, unit: 'px' } },
    { name: 'fontWeight', type: 'number', default: 800, description: 'Weight of the type.', group: 'Look', control: { type: 'slider', min: 400, max: 800, step: 100 } },
    { name: 'color', type: 'string', default: '#ffffff', description: 'Color of the text.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video text effect "video-mask-lines" for a headline of two or three short lines. Set durationInFrames to the length of the clip so the exit ends on its last frame, or turn exit off to keep the headline.',
};
