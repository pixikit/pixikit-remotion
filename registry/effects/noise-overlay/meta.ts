import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-noise-overlay',
  title: 'Noise overlay',
  description: 'Animated film grain laid over a shot, with optional dust, scratches, scanlines and projector flicker.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 1,
  frames: 90,
  poster: 45,
  component: 'NoiseOverlay',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'noise-overlay.tsx', target: 'src/pixikit/noise-overlay.tsx' }],
  props: [
    { name: 'opacity', type: 'number', default: 0.2, description: 'Strength of the grain, 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'size', type: 'number', default: 1, description: 'Size of each grain.', group: 'Look', control: { type: 'slider', min: 0.5, max: 4, step: 0.5 } },
    { name: 'fps', type: 'number', default: 24, description: 'How many times per second the grain changes. 0 keeps it still, like a paper texture.', group: 'Timing', control: { type: 'slider', min: 0, max: 60, step: 1 } },
    { name: 'blendMode', type: "'normal' | 'overlay' | 'soft-light' | 'multiply' | 'screen' | 'difference'", default: 'overlay', description: 'How the grain mixes with the shot under it.', group: 'Look', control: { type: 'select', options: ['normal', 'overlay', 'soft-light', 'multiply', 'screen', 'difference'], labels: ['Normal', 'Overlay', 'Soft light', 'Multiply', 'Screen', 'Difference'] } },
    { name: 'contrast', type: 'number', default: 0.6, description: 'From soft, fine grain at 0 to harsh, punchy grain at 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'dust', type: 'number', default: 0, description: 'Specks, hairs and fibres that flicker over the frame like dust on a film print, 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'scratches', type: 'number', default: 0, description: 'How often thin vertical scratches run down the frame, 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'colored', type: 'boolean', default: false, description: 'Uses coloured grain instead of gray.', group: 'Look', control: { type: 'switch' } },
    { name: 'scanlines', type: 'number', default: 0, description: 'Adds rolling horizontal lines, like an old screen, 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'flicker', type: 'number', default: 0, description: 'Makes the grain strength jump a little every step, like a film projector.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'seed', type: 'number', default: 0, description: 'Picks another grain pattern.', group: 'Look', control: { type: 'slider', min: 0, max: 20, step: 0.5 } },
    { name: 'vignette', type: 'number', default: 0, description: 'Darkens the corners of the frame, like an old lens.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
  ],
  prompt:
    'Lay the PixiKit video overlay "video-noise-overlay" over a shot: <NoiseOverlay {...noiseOverlayDefaults}> with the shot as children. opacity and contrast set the grain; dust, scratches, scanlines and flicker add an old film finish.',
};
