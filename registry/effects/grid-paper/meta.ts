import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-grid-paper',
  title: 'Grid paper',
  description: 'A sheet of ruled paper with grain that shifts every few frames, like stop motion.',
  kind: 'effect',
  category: 'backgrounds',
  access: 'free',
  order: 15,
  frames: 120,
  poster: 30,
  component: 'GridPaper',
  free: true,
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'grid-paper.tsx', target: 'src/pixikit/grid-paper.tsx' }],
  props: [
    { name: 'rule', type: '\'grid\' | \'lines\' | \'dots\' | \'none\'', default: 'grid', description: 'The ruling on the paper.', group: 'Look', control: { type: 'select', options: ['grid', 'lines', 'dots', 'none'], labels: ['Grid', 'Lines', 'Dots', 'None'] } },
    { name: 'ruleColor', type: 'string', default: '#9db7e8', description: 'Color of the ruling.', group: 'Look', control: { type: 'color' } },
    { name: 'ruleSize', type: 'number', default: 64, description: 'Distance between rules, for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 16, max: 240, step: 2, unit: 'px' } },
    { name: 'paperColor', type: 'string', default: '#fbfaf6', description: 'Color of the paper.', group: 'Look', control: { type: 'color' } },
    { name: 'grain', type: 'number', default: 0.5, description: 'How strong the paper grain is.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'holdInFrames', type: 'number', default: 4, description: 'Frames the grain holds before it shifts.', group: 'Timing', control: { type: 'slider', min: 1, max: 30, step: 1, unit: 'f' } },
    { name: 'margin', type: 'boolean', default: false, description: 'A red margin line down the left side.', group: 'Look', control: { type: 'switch' } },
  ],
  prompt:
    'Put the PixiKit video background "video-grid-paper" behind a scene for a notebook look: <GridPaper {...gridPaperDefaults}>content</GridPaper>. rule picks grid, lines, dots or plain paper, holdInFrames how often the grain shifts. Use dark text on it.',
};
