import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { LaptopOpen, laptopOpenDefaults, laptopOpenSchema } from './laptop-open';

export const demo: VideoDemo<typeof laptopOpenSchema> = {
  component: LaptopOpen,
  schema: laptopOpenSchema,
  props: { ...laptopOpenDefaults, screen: staticFile('pixikit/fopost-banner.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const opened = props.openAt + props.openFrames;
    return [
      { label: 'Laptop', from: 0, to: 8 },
      { label: 'Lid', from: props.openAt, to: opened },
      { label: 'Screen on', from: opened - 2, to: opened + 1 },
      { label: 'Stat', from: props.statAt, to: props.statAt + 3 },
      { label: 'Second line', from: props.statAt + props.subDelay, to: props.statAt + props.subDelay + 3, off: !props.statSub },
      { label: 'Caption', from: props.statAt + 6, to: props.statAt + 14, off: !props.showCaption },
    ];
  },
};
