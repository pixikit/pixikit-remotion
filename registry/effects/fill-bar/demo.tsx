import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { FillBar, fillBarDefaults, fillBarSchema, type FillBarProps } from './fill-bar';

const Demo: React.FC<FillBarProps> = (props) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 70% at 50% 42%, #14284d 0%, #0b1220 48%, #07090f 100%)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '15%', textAlign: 'center', color: '#ffffff', fontFamily: FONT, fontSize: 60 * u, fontWeight: 700, letterSpacing: '-0.03em' }}>FoPost</div>
      <FillBar {...props} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '74%', textAlign: 'center', color: '#9aa6bd', fontFamily: FONT, fontSize: 40 * u, fontWeight: 500 }}>your FoPost calendar (sample)</div>
    </AbsoluteFill>
  );
};

export const demo: VideoDemo<typeof fillBarSchema> = {
  component: Demo,
  schema: fillBarSchema,
  props: fillBarDefaults,
  durationInFrames: 90,
  lanes: (props) => [{ label: 'Fill', from: props.delay, to: props.delay + props.frames }],
};
