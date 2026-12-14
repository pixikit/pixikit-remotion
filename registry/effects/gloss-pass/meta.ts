import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-gloss-pass',
  title: 'Gloss pass',
  description: 'A diagonal shine that sweeps across whatever it wraps, pauses, then sweeps again.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 12,
  frames: 45,
  poster: 14,
  component: 'GlossPass',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'gloss-pass.tsx', target: 'src/pixikit/gloss-pass.tsx' }],
  props: [
    { name: 'frames', type: 'number', default: 30, description: 'How long one sweep takes.', group: 'Timing', control: { type: 'slider', min: 6, max: 120, step: 1, unit: 'f' } },
    { name: 'pause', type: 'number', default: 15, description: 'Rest between two sweeps.', group: 'Timing', control: { type: 'slider', min: 0, max: 240, step: 1, unit: 'f' } },
    { name: 'delay', type: 'number', default: 0, description: 'Frame the first sweep starts on.', group: 'Timing', control: { type: 'slider', min: 0, max: 300, step: 1, unit: 'f' } },
    { name: 'angle', type: 'number', default: 20, description: 'Lean of the shine.', group: 'Look', control: { type: 'slider', min: -60, max: 60, step: 1, unit: 'deg' } },
    { name: 'width', type: 'number', default: 0.25, description: 'Width of the shine, as a share of the content.', group: 'Look', control: { type: 'slider', min: 0.05, max: 1, step: 0.01 } },
    { name: 'opacity', type: 'number', default: 0.6, description: 'How bright the shine is.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'color', type: 'string', default: '#ffffff', description: 'Color of the shine.', group: 'Look', control: { type: 'color' } },
    { name: 'blendMode', type: "'screen' | 'overlay'", default: 'screen', description: 'How the shine mixes with the content.', group: 'Look', control: { type: 'select', options: ['screen', 'overlay'], labels: ['Screen', 'Overlay'] } },
  ],
  prompt:
    'Wrap a card, logo or button in the PixiKit video overlay "video-gloss-pass": <div style={{ position: "relative", borderRadius: 36, overflow: "hidden" }}><GlossPass {...glossPassDefaults}>content</GlossPass></div>. It fills its parent and repeats every frames + pause frames.',
};
