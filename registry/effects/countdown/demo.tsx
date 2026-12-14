import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { VideoDemo } from '../../types';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { themes } from '../../lib/theme';
import { Countdown, countdownDefaults, countdownSchema, type CountdownProps } from './countdown';

const Demo: React.FC<CountdownProps> = (props) => {
  const u = useUnit();
  const t = themes[props.theme];
  return (
    <AbsoluteFill style={{ background: t.bg }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '36%', textAlign: 'center', color: t.ink, fontFamily: FONT, fontSize: 66 * u, fontWeight: 700, letterSpacing: '-0.02em' }}>FoPost launch week starts in</div>
      <Countdown {...props} />
    </AbsoluteFill>
  );
};

export const demo: VideoDemo<typeof countdownSchema> = {
  component: Demo,
  schema: countdownSchema,
  props: { ...countdownDefaults, from: 302402 },
  durationInFrames: 120,
  lanes: () => [{ label: 'Count', from: 0, to: 120 }],
};
