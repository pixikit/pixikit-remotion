import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-gradient-text',
  title: 'Gradient text',
  description: 'A headline filled with a moving gradient: the colors pan across without a seam, or pass once as a shine.',
  kind: 'effect',
  category: 'text',
  access: 'free',
  order: 3,
  frames: 90,
  poster: 30,
  component: 'GradientText',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'gradient-text.tsx', target: 'src/pixikit/gradient-text.tsx' }],
  props: [
    { name: 'text', type: 'string', default: 'Write once.\nPost anywhere.', description: 'The headline. A line break starts a new line.', group: 'Content', control: { type: 'text' } },
    { name: 'colors', type: 'string[]', default: ['#4da3ff', '#8b5cf6', '#ff7a45'], description: 'Colors of the gradient, in order.', group: 'Look', control: { type: 'colors' } },
    { name: 'variant', type: "'pan' | 'shine'", default: 'pan', description: 'Pan moves the colors through the text. Shine passes them once over solid text.', group: 'Look', control: { type: 'select', options: ['pan', 'shine'], labels: ['Pan', 'Shine'] } },
    { name: 'duration', type: 'number', default: 90, description: 'How many frames one full cycle takes. A video of this length loops cleanly.', group: 'Timing', control: { type: 'slider', min: 20, max: 600, step: 5, unit: 'f' } },
    { name: 'angle', type: 'number', default: 100, description: 'Angle of the gradient.', group: 'Look', control: { type: 'slider', min: 0, max: 360, step: 5, unit: 'deg' } },
    { name: 'y', type: 'number', default: 44, description: 'Where the centre of the text sits, as a percent of the frame height.', group: 'Look', control: { type: 'slider', min: 5, max: 95, step: 1, unit: '%' } },
    { name: 'fontSize', type: 'number', default: 116, description: 'Text size for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 40, max: 260, step: 2, unit: 'px' } },
    { name: 'fontWeight', type: 'number', default: 800, description: 'Weight of the type.', group: 'Look', control: { type: 'slider', min: 400, max: 800, step: 100 } },
    { name: 'color', type: 'string', default: '#ffffff', description: 'Color of the text around the shine. Used by the shine variant.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video text effect "video-gradient-text" for a headline in the brand colors. Pass two to four colors. Make the clip a whole number of durations long so the pan loops without a jump.',
};
