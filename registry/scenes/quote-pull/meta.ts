import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-quote-pull',
  title: 'Quote pull',
  description: 'A large quote rises line by line, a marker sweeps over the key phrase and the author row follows.',
  kind: 'scene',
  category: 'hooks',
  access: 'free',
  order: 6,
  frames: 120,
  poster: 90,
  component: 'QuotePull',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'quote-pull.tsx', target: 'src/pixikit/quote-pull.tsx' }],
  props: [
    { name: 'quote', type: 'string', default: 'We plan a whole week of posts in one sitting, and it goes out everywhere.', description: 'The quote, without quote marks.', group: 'Content', control: { type: 'text' } },
    { name: 'emphasis', type: 'string', default: 'one sitting', description: 'Phrase inside the quote to mark.', group: 'Content', control: { type: 'text' } },
    { name: 'author', type: 'string', default: 'A FoPost customer', description: 'Who said it.', group: 'Content', control: { type: 'text' } },
    { name: 'role', type: 'string', default: 'Social lead at a small studio', description: 'Line under the name.', group: 'Content', control: { type: 'text' } },
    { name: 'initials', type: 'string', default: 'FP', description: 'Shown in the circle when there is no avatar.', group: 'Content', control: { type: 'text' } },
    { name: 'avatar', type: 'string', default: '', description: 'Photo for the circle.', group: 'Content', control: { type: 'file' } },
    { name: 'duration', type: 'number', default: 120, description: 'Length of the scene in frames.', group: 'Timing', control: { type: 'slider', min: 60, max: 300, step: 5, unit: 'f' } },
    { name: 'theme', type: "'paper' | 'navy' | 'ink' | 'mint' | 'white'", default: 'paper', description: 'Background, text and line colors of the scene.', group: 'Look', control: { type: 'theme' } },
    { name: 'accent', type: 'string', default: '#1e88ff', description: 'Color of the quote mark, the marker and the circle.', group: 'Look', control: { type: 'color' } },
    { name: 'charsPerLine', type: 'number', default: 22, description: 'Characters on one line. Fewer makes the text larger.', group: 'Look', control: { type: 'slider', min: 12, max: 40, step: 1 } },
    { name: 'emphasisStyle', type: "'marker' | 'accent'", default: 'marker', description: 'How the phrase is marked.', group: 'Look', control: { type: 'select', options: ['marker', 'accent'], labels: ['Marker', 'Accent text'] } },
  ],
  prompt:
    'Add the PixiKit video scene "video-quote-pull" to this Remotion project, 120 frames at 30 fps. Put the words to mark in emphasis, written as they appear in quote. Leave avatar empty to show initials.',
  free: true,
};
