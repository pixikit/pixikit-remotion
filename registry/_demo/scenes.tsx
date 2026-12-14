import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Panel, SpeakerPanel, Stage } from '../lib/backdrop';
import { SceneCaption } from '../lib/caption';
import { font, FONT } from '../lib/fonts';
import { Media } from '../lib/media';
import { useUnit } from '../lib/motion';
import { DEMO } from './stage';

/** A finished graphic shot: title, FoPost screen, caption and speaker. */
export const SampleScreenShot: React.FC = () => (
  <Stage theme="paper" guides="split">
    <div style={{ position: 'absolute', left: 0, right: 0, top: 132, textAlign: 'center', font: font(75, 700), letterSpacing: '-0.02em' }}>Plan your week</div>
    <Panel theme="paper" top={252} height={612} src={DEMO.banner} />
    <SceneCaption text="every post, planned" keyword="planned" theme="paper" accent="#1e88ff" frame={99} />
    <SpeakerPanel theme="paper" src={DEMO.speaker} />
  </Stage>
);

/** A finished talking shot: the speaker full frame with one caption line. */
export const SampleSpeakerShot: React.FC = () => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ background: '#000000' }}>
      <Media src={DEMO.speaker} position="48% 30%" />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '68%', textAlign: 'center', color: '#ffffff', fontFamily: FONT, fontWeight: 700, fontSize: 96 * u, letterSpacing: '-0.02em', lineHeight: 1, textShadow: `0 ${4 * u}px ${12 * u}px rgba(0,0,0,0.5)` }}>
        then publish it
      </div>
    </AbsoluteFill>
  );
};
