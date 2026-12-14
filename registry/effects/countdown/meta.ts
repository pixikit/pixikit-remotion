import type { ItemMeta } from '../../types';

export const meta: ItemMeta = {
  name: 'video-countdown',
  title: 'Countdown',
  description: 'Days, hours, minutes and seconds in tiles, each digit rolling like an odometer as it changes.',
  kind: 'effect',
  category: 'numbers',
  access: 'free',
  order: 3,
  frames: 120,
  poster: 36,
  component: 'Countdown',
  dependencies: ['remotion', 'zod'],
  registryDependencies: ['video-lib'],
  files: [{ source: 'countdown.tsx', target: 'src/pixikit/countdown.tsx' }],
  props: [
    { name: 'from', type: 'number', default: 302400, description: 'Seconds left on the first frame. It counts down one second per second of video.', group: 'Content', control: { type: 'slider', min: 0, max: 864000, step: 1, unit: 's' } },
    { name: 'labels', type: 'string[]', default: ['days', 'hours', 'min', 'sec'], description: 'The words under the tiles, in the order days, hours, minutes, seconds.', group: 'Content', control: { type: 'list' } },
    { name: 'showDays', type: 'boolean', default: true, description: 'A tile for days. Off, the hours run past 24.', group: 'Look', control: { type: 'switch' } },
    { name: 'fontSize', type: 'number', default: 48, description: 'Size of the digits. The tiles grow with them and shrink to fit a narrow frame.', group: 'Look', control: { type: 'slider', min: 16, max: 160, step: 2, unit: 'px' } },
    { name: 'theme', type: 'ThemeName', default: 'ink', description: 'Colours of the tiles and the text.', group: 'Look', control: { type: 'theme' } },
    { name: 'variant', type: 'boxes | ring', default: 'boxes', description: 'Boxes sets each unit in a card, ring sets it inside a ring that empties as the unit runs down.', group: 'Look', control: { type: 'select', options: ['boxes', 'ring'], labels: ['Boxes', 'Rings'] } },
    { name: 'urgentUnder', type: 'number', default: 0, description: 'Seconds left at which the timer turns to the urgent colour. 0 turns it off.', group: 'Timing', control: { type: 'slider', min: 0, max: 600, step: 1, unit: 's' } },
    { name: 'urgentColor', type: 'string', default: '#e5484d', description: 'Colour of the digits and rings once the timer is urgent.', group: 'Look', control: { type: 'color' } },
    { name: 'zeroLabel', type: 'string', default: '', description: 'Text that takes the place of the timer when it reaches zero. Empty keeps the zeros.', group: 'Content', control: { type: 'text' } },
  ],
  prompt:
    'Use the PixiKit video effect "video-countdown" for a launch countdown: <Countdown {...countdownDefaults} from={302400} />. from is the seconds left on the first frame; labels renames the tiles; theme sets the colours.',
};
