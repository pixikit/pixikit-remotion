import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-chat-thread',
  title: 'Chat thread',
  description: 'A chat fills in bubble by bubble, with typing dots before each incoming message and the thread moving up.',
  kind: 'scene',
  category: 'explainers',
  access: 'free',
  order: 8,
  frames: 162,
  poster: 130,
  component: 'ChatThread',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'chat-thread.tsx', target: 'src/pixikit/chat-thread.tsx' }],
  props: [
    { name: 'messages', type: 'string[]', default: ['Hi! Can I schedule one post to Instagram and LinkedIn together?', 'Yes. Write it once, then pick both accounts.', 'And the image sizes?', 'FoPost fits the image to each platform for you.', 'Perfect, thank you!'], description: 'Text of each bubble.', group: 'Content', control: { type: 'list' } },
    { name: 'sides', type: 'string[]', default: ['in', 'out', 'in', 'out', 'in'], description: 'in or out for each bubble. Incoming sits left, outgoing right.', group: 'Content', control: { type: 'list' } },
    { name: 'names', type: 'string[]', default: ['You', 'FoPost', 'You', 'FoPost', 'You'], description: 'Sender of each bubble.', group: 'Content', control: { type: 'list' } },
    { name: 'showNames', type: 'boolean', default: false, description: 'Shows the sender over each bubble.', group: 'Look', control: { type: 'switch' } },
    { name: 'showTyping', type: 'boolean', default: true, description: 'Shows three dots before each incoming bubble.', group: 'Look', control: { type: 'switch' } },
    { name: 'duration', type: 'number', default: 162, description: 'Length of the scene in frames.', group: 'Timing', control: { type: 'slider', min: 60, max: 600, step: 5, unit: 'f' } },
    { name: 'stagger', type: 'number', default: 24, description: 'Frames between one bubble and the next.', group: 'Timing', control: { type: 'slider', min: 6, max: 90, step: 1, unit: 'f' } },
    { name: 'theme', type: "'paper' | 'navy' | 'ink' | 'mint' | 'white'", default: 'paper', description: 'Background, text and line colors of the scene.', group: 'Look', control: { type: 'theme' } },
    { name: 'accent', type: 'string', default: '#1e88ff', description: 'Color of the outgoing bubbles.', group: 'Look', control: { type: 'color' } },
    { name: 'bubbleRadius', type: 'number', default: 44, description: 'Corner radius of the bubbles.', group: 'Look', control: { type: 'slider', min: 0, max: 60, step: 1, unit: 'px' } },
  ],
  prompt:
    'Add the PixiKit video scene "video-chat-thread" to this Remotion project, 162 frames at 30 fps. Give each message in messages and its side in sides, in or out, in the same order.',
  free: true,
};
