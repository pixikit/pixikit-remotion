import type { VideoDemo } from '../../types';
import { TerminalRun, terminalRunDefaults, terminalRunSchema } from './terminal-run';

export const demo: VideoDemo<typeof terminalRunSchema> = {
  component: TerminalRun,
  schema: terminalRunSchema,
  props: terminalRunDefaults,
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Window', from: 0, to: 12 },
    { label: 'Typing', from: 12, to: 12 + Math.ceil((props.command.length * 30) / props.charsPerSecond) },
    { label: 'Steps', from: 20 + Math.ceil((props.command.length * 30) / props.charsPerSecond), to: 20 + Math.ceil((props.command.length * 30) / props.charsPerSecond) + props.steps.length * 16 },
    { label: 'Exit', from: props.duration - 12, to: props.duration },
  ],
};
