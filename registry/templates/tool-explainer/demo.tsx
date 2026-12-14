import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { ToolExplainer, toolExplainerDefaults, toolExplainerDuration, toolExplainerSchema } from './tool-explainer';

export const demo: VideoDemo<typeof toolExplainerSchema> = {
  component: ToolExplainer,
  schema: toolExplainerSchema,
  props: { ...toolExplainerDefaults, screen: staticFile('pixikit/fopost-banner.jpg'), speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: toolExplainerDuration,
  lanes: (props) => {
    const t = props.transitionFrames;
    let at = 0;
    return [
      ['Typed headline', props.hookFrames],
      ['Price strike', props.priceFrames],
      ['Badge list', props.listFrames],
      ['Panel zoom', props.screenFrames],
      ['Closing call', props.callFrames],
    ].map(([label, length]) => {
      const lane = { label: label as string, from: at, to: at + (length as number) };
      at += (length as number) - t;
      return lane;
    });
  },
};
