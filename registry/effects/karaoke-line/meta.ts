import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-karaoke-line',
  title: 'Karaoke line',
  description: 'A caption line whose words light up one by one as they are spoken, with the keyword in its own pill.',
  kind: 'effect',
  category: 'captions',
  access: 'free',
  order: 2,
  frames: 72,
  poster: 62,
  component: 'KaraokeLine',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'karaoke-line.tsx', target: 'src/pixikit/karaoke-line.tsx' }],
  props: [
    { name: 'phrases', type: 'string[]', default: ['Plan a month of posts', 'in one calendar'], description: 'The caption, one line per screen.', group: 'Content', control: { type: 'list' } },
    { name: 'keyword', type: 'string', default: 'calendar', description: 'Word that gets the highlight pill.', group: 'Content', control: { type: 'text' } },
    { name: 'framesPerWord', type: 'number', default: 6, description: 'How long each word takes to be spoken.', group: 'Timing', control: { type: 'slider', min: 1, max: 30, step: 1, unit: 'f' } },
    { name: 'holdFrames', type: 'number', default: 12, description: 'How long a finished line stays before the next one.', group: 'Timing', control: { type: 'slider', min: 0, max: 60, step: 1, unit: 'f' } },
    { name: 'wordFadeFrames', type: 'number', default: 3, description: 'How many frames a word takes to light up.', group: 'Timing', control: { type: 'slider', min: 1, max: 12, step: 1, unit: 'f' } },
    { name: 'dimOpacity', type: 'number', default: 0.35, description: 'How visible a word is before it is spoken. 0 hides it until its turn.', group: 'Look', control: { type: 'slider', min: 0, max: 1, step: 0.05 } },
    { name: 'y', type: 'number', default: 74, description: 'Where the line sits, as a percent of the frame height.', group: 'Look', control: { type: 'slider', min: 5, max: 95, step: 1, unit: '%' } },
    { name: 'fontSize', type: 'number', default: 84, description: 'Text size for a 1080 wide frame.', group: 'Look', control: { type: 'slider', min: 36, max: 140, step: 1, unit: 'px' } },
    { name: 'textColor', type: 'string', default: '#ffffff', description: 'Color of the words.', group: 'Look', control: { type: 'color' } },
    { name: 'highlightColor', type: 'string', default: '#1d7cf2', description: 'Color of the keyword pill.', group: 'Look', control: { type: 'color' } },
    { name: 'highlightTextColor', type: 'string', default: '#ffffff', description: 'Color of the keyword.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video caption "video-karaoke-line" over the footage. Pass each spoken line as one entry of phrases, set framesPerWord to the pace of the voice and keyword to the word to highlight. Keep dimOpacity above 0 so the viewer can read ahead.',
};
