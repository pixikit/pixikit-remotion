import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-seam-pill',
  title: 'Seam pill',
  description: 'A phrase by phrase caption in a grey pill, with the keyword in its own blue pill.',
  kind: 'effect',
  category: 'captions',
  access: 'free',
  order: 1,
  frames: 56,
  poster: 44,
  component: 'SeamPill',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'seam-pill.tsx', target: 'src/pixikit/seam-pill.tsx' }],
  props: [
    { name: 'phrases', type: 'string[]', default: ['Plan a month', 'of posts in', 'one calendar'], description: 'The caption, one phrase per cut.', group: 'Content', control: { type: 'list' } },
    { name: 'keyword', type: 'string', default: 'calendar', description: 'Word that gets the highlight pill wherever it appears.', group: 'Content', control: { type: 'text' } },
    { name: 'framesPerPhrase', type: 'number', default: 16, description: 'How long each phrase stays.', group: 'Timing', control: { type: 'slider', min: 6, max: 60, step: 1, unit: 'f' } },
    { name: 'entrance', type: "'cut' | 'pop' | 'fade' | 'rise'", default: 'pop', description: 'How each phrase comes in.', group: 'Timing', control: { type: 'select', options: ['cut', 'pop', 'fade', 'rise'], labels: ['Cut', 'Pop', 'Fade', 'Rise'] } },
    { name: 'entranceFrames', type: 'number', default: 4, description: 'How many frames the entrance takes.', group: 'Timing', control: { type: 'slider', min: 1, max: 12, step: 1, unit: 'f' } },
    { name: 'y', type: 'number', default: 50, description: 'Where the pill sits, as a percent of the frame height.', group: 'Look', control: { type: 'slider', min: 5, max: 95, step: 1, unit: '%' } },
    { name: 'fontSize', type: 'number', default: 68, description: 'Text size for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 36, max: 120, step: 1, unit: 'px' } },
    { name: 'textColor', type: 'string', default: '#ffffff', description: 'Color of the words.', group: 'Look', control: { type: 'color' } },
    { name: 'pillColor', type: 'string', default: '#3a3a3a', description: 'Color of the pill behind the phrase.', group: 'Look', control: { type: 'color' } },
    { name: 'pillOpacity', type: 'number', default: 0.61, description: 'How solid the pill is, from 0 to 1.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.01 } },
    { name: 'highlightColor', type: 'string', default: '#1d7cf2', description: 'Color of the keyword pill.', group: 'Look', control: { type: 'color' } },
    { name: 'highlightTextColor', type: 'string', default: '#ffffff', description: 'Color of the keyword.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video caption "video-seam-pill" over the footage. Pass the spoken line as phrases, two or three words each, set framesPerPhrase to the pace of the voice and keyword to the word to highlight. On a split screen keep y at the seam.',
};
