import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { FacePushIn, facePushInDefaults, facePushInSchema } from './face-push-in';

export const demo: VideoDemo<typeof facePushInSchema> = {
  component: FacePushIn,
  schema: facePushInSchema,
  props: { ...facePushInDefaults, speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => [
    { label: 'Push in', from: 0, to: props.duration },
    { label: 'Line', from: props.lineAt, to: props.lineAt + 6, off: !props.line },
    { label: 'Punch line', from: props.punchAt, to: props.punchAt + 5, off: !props.punch },
  ],
};
