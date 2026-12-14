import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-step-rail',
  title: 'Step rail',
  description: 'A rail draws from one numbered node to the next while each step slides in beside it.',
  kind: 'scene',
  category: 'lists',
  access: 'free',
  order: 8,
  frames: 135,
  poster: 100,
  component: 'StepRail',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'step-rail.tsx', target: 'src/pixikit/step-rail.tsx' }],
  props: [
    { name: 'eyebrow', type: 'string', default: 'How it works', description: 'Chip over the title.', group: 'Content', control: { type: 'text' } },
    { name: 'title', type: 'string', default: 'Four steps to a full week', description: 'Heading over the steps.', group: 'Content', control: { type: 'text' } },
    { name: 'steps', type: 'string[]', default: ['Connect accounts', 'Write once', 'Schedule', 'Read the replies'], description: 'Name of each step.', group: 'Content', control: { type: 'list' } },
    { name: 'texts', type: 'string[]', default: ['Add every profile you post to.', 'One draft, fitted to each platform.', 'Pick the times or let the queue fill.', 'Every comment lands in one inbox.'], description: 'One line under each step.', group: 'Content', control: { type: 'list' } },
    { name: 'duration', type: 'number', default: 135, description: 'Length of the scene in frames.', group: 'Timing', control: { type: 'slider', min: 60, max: 300, step: 5, unit: 'f' } },
    { name: 'stagger', type: 'number', default: 16, description: 'Frames between one step and the next.', group: 'Timing', control: { type: 'slider', min: 2, max: 60, step: 1, unit: 'f' } },
    { name: 'lineFrames', type: 'number', default: 12, description: 'How long the rail takes to reach the next node.', group: 'Timing', control: { type: 'slider', min: 2, max: 40, step: 1, unit: 'f' } },
    { name: 'theme', type: "'paper' | 'navy' | 'ink' | 'mint' | 'white'", default: 'paper', description: 'Background, text and line colors of the scene.', group: 'Look', control: { type: 'theme' } },
    { name: 'activeColor', type: 'string', default: '#1e88ff', description: 'Color of the rail, the nodes and the chip.', group: 'Look', control: { type: 'color' } },
  ],
  prompt:
    'Add the PixiKit video scene "video-step-rail" to this Remotion project, 135 frames at 30 fps. Give the step names in steps and one line for each in texts, in the same order.',
  free: true,
};
