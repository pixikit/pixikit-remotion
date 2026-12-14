import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-terminal-run',
  title: 'Terminal run',
  description: 'A terminal types a command, prints each step with a spinner that turns into a check, then a summary.',
  kind: 'scene',
  category: 'screens',
  access: 'free',
  order: 9,
  frames: 150,
  poster: 130,
  component: 'TerminalRun',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'terminal-run.tsx', target: 'src/pixikit/terminal-run.tsx' }],
  props: [
    { name: 'title', type: 'string', default: 'Terminal', description: 'Title in the window bar.', group: 'Content', control: { type: 'text' } },
    { name: 'shell', type: 'string', default: 'zsh', description: 'Shell name at the right of the bar.', group: 'Content', control: { type: 'text' } },
    { name: 'prompt', type: 'string', default: '$', description: 'Sign before the command.', group: 'Content', control: { type: 'text' } },
    { name: 'command', type: 'string', default: 'fopost posts create --text-file post.md --schedule queue', description: 'The command that gets typed.', group: 'Content', control: { type: 'text' } },
    { name: 'steps', type: 'string[]', default: ['Reading post.md', 'Fitting text to each platform', 'Adding to the queue'], description: 'Lines printed after the command.', group: 'Content', control: { type: 'list' } },
    { name: 'statuses', type: 'string[]', default: ['done', 'done', 'done'], description: 'done, fail or skip for each step.', group: 'Content', control: { type: 'list' } },
    { name: 'summary', type: 'string', default: 'Scheduled for the next free slot', description: 'Closing line.', group: 'Content', control: { type: 'text' } },
    { name: 'duration', type: 'number', default: 150, description: 'Length of the scene in frames.', group: 'Timing', control: { type: 'slider', min: 60, max: 600, step: 5, unit: 'f' } },
    { name: 'charsPerSecond', type: 'number', default: 30, description: 'Typing speed.', group: 'Timing', control: { type: 'slider', min: 5, max: 120, step: 1 } },
    { name: 'theme', type: "'paper' | 'navy' | 'ink' | 'mint' | 'white'", default: 'paper', description: 'Background, text and line colors of the scene.', group: 'Look', control: { type: 'theme' } },
    { name: 'zoom', type: 'number', default: 1, description: 'Size of the window.', group: 'Look', control: { type: 'slider', min: 0.6, max: 1.6, step: 0.05 } },
  ],
  prompt:
    'Add the PixiKit video scene "video-terminal-run" to this Remotion project, 150 frames at 30 fps. Give the steps in order and a status for each: done, fail or skip.',
  free: true,
};
