import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-border-beam',
  title: 'Border beam',
  description: 'A card whose border has a light running around it, for a callout, a badge or a quote.',
  kind: 'effect',
  category: 'overlays',
  access: 'free',
  order: 3,
  frames: 90,
  poster: 40,
  component: 'BorderBeam',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'border-beam.tsx', target: 'src/pixikit/border-beam.tsx' }],
  props: [
    { name: 'title', type: 'string', default: 'Plan every post in one calendar', description: 'Heading inside the card, shown when it has no children.', group: 'Content', control: { type: 'text' } },
    { name: 'text', type: 'string', default: 'A light runs around the border to draw the eye.', description: 'Line under the heading.', group: 'Content', control: { type: 'text' } },
    { name: 'colors', type: 'string[]', default: ['#a78bfa', '#7c3aed', '#2563eb'], description: 'Colours of the beam, from its tail to its head.', group: 'Look', control: { type: 'colors' } },
    { name: 'lapFrames', type: 'number', default: 90, description: 'Frames the beam takes for one lap. The motion repeats exactly every lap.', group: 'Timing', control: { type: 'slider', min: 15, max: 300, step: 1, unit: 'f' } },
    { name: 'borderWidth', type: 'number', default: 1.5, description: 'Width of the border.', group: 'Look', control: { type: 'slider', min: 1, max: 6, step: 0.5, unit: 'px' } },
    { name: 'radius', type: 'number', default: 12, description: 'Corner radius of the card.', group: 'Look', control: { type: 'slider', min: 0, max: 32, step: 1, unit: 'px' } },
    { name: 'beamSize', type: 'number', default: 20, description: 'How long the beam is, in % of one lap.', group: 'Look', control: { type: 'slider', min: 5, max: 60, step: 1, unit: '%' } },
    { name: 'width', type: 'number', default: 78, description: 'Width of the card, in % of the frame.', group: 'Look', control: { type: 'slider', min: 20, max: 100, step: 1, unit: '%' } },
    { name: 'height', type: 'number', default: 24, description: 'Height of the card, in % of the frame.', group: 'Look', control: { type: 'slider', min: 5, max: 100, step: 1, unit: '%' } },
    { name: 'cardColor', type: 'string', default: '#111118', description: 'Colour of the card.', group: 'Look', control: { type: 'color' } },
    { name: 'borderColor', type: 'string', default: '#2a2a36', description: 'Colour of the border under the beam.', group: 'Look', control: { type: 'color' } },
    { name: 'textColor', type: 'string', default: '#ffffff', description: 'Colour of the heading and the line.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Use the PixiKit video effect "video-border-beam" for a card with a light running around its border: <BorderBeam {...borderBeamDefaults} title="Your line" />, or pass children to fill the card yourself. colors, beamSize and lapFrames shape the beam.',
};
