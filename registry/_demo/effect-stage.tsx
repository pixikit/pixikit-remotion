import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Media } from '../lib/media';
import { useUnit } from '../lib/motion';
import { DEMO } from './stage';

type StageProps = { tone?: 'dark' | 'light'; line?: string; children?: React.ReactNode };

/** A FoPost title card: the mark and name on top, room for a headline, one supporting line. For text effects. */
export const TextStage: React.FC<StageProps> = ({ tone = 'dark', line = 'Write once. Schedule the week. Publish to every network.', children }) => {
  const u = useUnit();
  const dark = tone === 'dark';
  return (
    <AbsoluteFill
      style={{
        background: dark
          ? 'radial-gradient(120% 70% at 50% 42%, #14284d 0%, #0b1220 48%, #07090f 100%)'
          : 'radial-gradient(120% 70% at 50% 42%, #ffffff 0%, #eef4ff 55%, #dfe9fb 100%)',
        color: dark ? '#ffffff' : '#0b1220',
        fontFamily: FONT,
      }}
    >
      <div style={{ position: 'absolute', left: 0, right: 0, top: '15%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18 * u }}>
        <div style={{ width: 72 * u, height: 72 * u, borderRadius: 18 * u, overflow: 'hidden', boxShadow: `0 ${8 * u}px ${24 * u}px rgba(0,0,0,0.25)` }}>
          <Media src={DEMO.mark} />
        </div>
        <span style={{ fontSize: 60 * u, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>FoPost</span>
      </div>
      {children}
      <div style={{ position: 'absolute', left: '12%', right: '12%', top: '70%', textAlign: 'center', fontSize: 44 * u, fontWeight: 500, lineHeight: 1.3, opacity: dark ? 0.62 : 0.7 }}>{line}</div>
    </AbsoluteFill>
  );
};

/** The speaker full frame with a soft shade at the bottom third. For captions. */
export const SpeakerShot: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: '#000000' }}>
    <Media src={DEMO.speaker} position="48% 30%" />
    <AbsoluteFill style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)' }} />
    {children}
  </AbsoluteFill>
);

/** The FoPost banner as a rounded card. For entrances. */
export const BannerCard: React.FC = () => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 940 * u, height: 529 * u, borderRadius: 36 * u, overflow: 'hidden', background: '#ffffff', boxShadow: `0 ${30 * u}px ${80 * u}px rgba(15,30,60,0.28), 0 0 0 ${2 * u}px rgba(30,136,255,0.35)` }}>
        <Media src={DEMO.banner} />
      </div>
    </AbsoluteFill>
  );
};

/** A plain FoPost backdrop with the name on top and a line under the card. For entrances. */
export const CardStage: React.FC<{ line?: string; children?: React.ReactNode }> = ({ line = 'Plan every post in one calendar', children }) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 70% at 50% 45%, #ffffff 0%, #eef4ff 55%, #dbe7fb 100%)', color: '#0b1220', fontFamily: FONT }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '17%', textAlign: 'center', fontSize: 84 * u, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>FoPost</div>
      {children}
      <div style={{ position: 'absolute', left: '10%', right: '10%', top: '72%', textAlign: 'center', fontSize: 50 * u, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.25, opacity: 0.8 }}>{line}</div>
    </AbsoluteFill>
  );
};
