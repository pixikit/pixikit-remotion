import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Media } from '../lib/media';
import { FONT } from '../lib/fonts';
import { useUnit } from '../lib/motion';

export const DEMO = {
  banner: staticFile('pixikit/fopost-banner.jpg'),
  screen: staticFile('pixikit/fopost-screen-tall.jpg'),
  mark: staticFile('pixikit/fopost-mark.png'),
  speaker: staticFile('pixikit/speaker.jpg'),
};

/** FoPost on top, the speaker below, children over both. For captions. */
export const SplitShot: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: '#000000' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '50%', overflow: 'hidden', background: '#ffffff' }}>
      <Media src={DEMO.banner} position="100% 50%" style={{ transform: 'scale(1.32)', transformOrigin: '100% 42%' }} />
    </div>
    <div style={{ position: 'absolute', left: 0, top: '50%', width: '100%', height: '50%', overflow: 'hidden' }}>
      <Media src={DEMO.speaker} position="48% 28%" />
    </div>
    {children}
  </AbsoluteFill>
);

/** The FoPost mark, name and one line, centred. For backgrounds and overlays. */
export const BrandLockup: React.FC<{ line?: string; color?: string }> = ({ line = 'Plan every post in one calendar', color = '#ffffff' }) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 36 * u, color, fontFamily: FONT, textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 * u }}>
        <div style={{ width: 132 * u, height: 132 * u, borderRadius: 33 * u, overflow: 'hidden', boxShadow: `0 ${18 * u}px ${54 * u}px rgba(0,0,0,0.3)` }}>
          <Media src={DEMO.mark} />
        </div>
        <span style={{ fontSize: 120 * u, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>FoPost</span>
      </div>
      <span style={{ fontSize: 48 * u, fontWeight: 500, lineHeight: 1.25, opacity: 0.85, maxWidth: 780 * u }}>{line}</span>
    </AbsoluteFill>
  );
};
