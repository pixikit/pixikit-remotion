import React from 'react';
import type { VideoDemo } from '../../types';
import { SpeakerShot } from '../../_demo/effect-stage';
import { FONT } from '../../lib/fonts';
import { useUnit } from '../../lib/motion';
import { SafeGuides, safeGuidesDefaults, safeGuidesSchema, type SafeGuidesProps } from './safe-guides';

const Demo: React.FC<SafeGuidesProps> = (props) => {
  const u = useUnit();
  return (
    <SpeakerShot>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '66%', textAlign: 'center', font: `800 ${72 * u}px/1.1 ${FONT}`, letterSpacing: '-0.02em', color: '#ffffff', textShadow: `0 ${4 * u}px ${20 * u}px rgba(0,0,0,0.6)` }}>Keep the words inside</div>
      <SafeGuides {...props} />
    </SpeakerShot>
  );
};

export const demo: VideoDemo<typeof safeGuidesSchema> = {
  component: Demo,
  schema: safeGuidesSchema,
  props: { ...safeGuidesDefaults, includeInRender: true },
  durationInFrames: 60,
  lanes: () => [{ label: 'Guides', from: 0, to: 60 }],
};
