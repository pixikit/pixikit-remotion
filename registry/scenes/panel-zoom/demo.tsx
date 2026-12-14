import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { PanelZoom, panelZoomDefaults, panelZoomSchema } from './panel-zoom';

export const demo: VideoDemo<typeof panelZoomSchema> = {
  component: PanelZoom,
  schema: panelZoomSchema,
  props: { ...panelZoomDefaults, screen: staticFile('pixikit/fopost-banner.jpg'), speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const end = props.enterAt + props.enterFrames;
    return [
      { label: 'Panel', from: props.enterAt, to: end },
      { label: 'Push', from: end, to: props.duration, off: props.push <= 1 },
      { label: 'Caption', from: props.enterAt + 4, to: props.enterAt + 12, off: !props.showCaption },
    ];
  },
};
