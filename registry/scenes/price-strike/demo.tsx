import { staticFile } from 'remotion';
import type { VideoDemo } from '../../types';
import { PriceStrike, priceStrikeDefaults, priceStrikeSchema } from './price-strike';

export const demo: VideoDemo<typeof priceStrikeSchema> = {
  component: PriceStrike,
  schema: priceStrikeSchema,
  props: { ...priceStrikeDefaults, screen: staticFile('pixikit/fopost-banner.jpg'), speaker: staticFile('pixikit/speaker.jpg') },
  durationInFrames: (props) => props.duration,
  lanes: (props) => {
    const countEnd = props.countStart + props.countFrames;
    const strikeAt = countEnd + props.strikeDelay;
    return [
      { label: 'Panel', from: 0, to: 12 },
      { label: 'Card', from: 4, to: 14 },
      { label: 'Count', from: props.countStart, to: countEnd },
      { label: 'Plus sign', from: countEnd, to: countEnd + 6, off: !props.plus },
      { label: 'Strike', from: strikeAt, to: strikeAt + props.strikeFrames, off: !props.strike },
      { label: 'Caption', from: 6, to: 14, off: !props.showCaption },
    ];
  },
};
