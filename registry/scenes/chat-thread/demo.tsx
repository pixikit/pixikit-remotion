import type { VideoDemo } from '../../types';
import { ChatThread, chatThreadDefaults, chatThreadSchema } from './chat-thread';

export const demo: VideoDemo<typeof chatThreadSchema> = {
  component: ChatThread,
  schema: chatThreadSchema,
  props: chatThreadDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Typing', from: 2, to: 14 + (props.messages.length - 1) * props.stagger, off: !props.showTyping },
    { label: 'Bubbles', from: 14, to: 24 + (props.messages.length - 1) * props.stagger },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
