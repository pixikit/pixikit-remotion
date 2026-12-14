import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { TrendLine, trendLineDefaults, trendLineSchema, type TrendLineProps } from './trend-line';

const Demo: React.FC<TrendLineProps> = (props) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ background: '#0c0c0e', color: '#ffffff', fontFamily: FONT, textAlign: 'center' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '24%', fontSize: 66 * u, fontWeight: 700, letterSpacing: '-0.02em' }}>Posts published with FoPost</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '29.5%', fontSize: 39 * u, fontWeight: 500, color: '#9a9aa3' }}>One week, sample data</div>
      <TrendLine {...props} />
    </AbsoluteFill>
  );
};

export const demo: VideoDemo<typeof trendLineSchema> = {
  component: Demo,
  schema: trendLineSchema,
  props: { ...trendLineDefaults, gridLines: 'horizontal', gridStyle: 'dashed', gradientFade: true },
  durationInFrames: 90,
  lanes: (props) => [{ label: 'Draw', from: 0, to: Math.min(90, props.drawFrames) }],
};
