import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { Media } from '../../lib/media';
import { mix, progress, useFrame30 } from '../../lib/motion';

export const facePushInSchema = z.object({
  speaker: z.string(),
  line: z.string(),
  punch: z.string(),
  fromScale: z.number().min(1).max(2),
  toScale: z.number().min(1).max(2),
  focusX: z.number().min(0).max(100),
  focusY: z.number().min(0).max(100),
  jumpEvery: z.number().min(0).max(300),
  jumpScale: z.number().min(1).max(2),
  duration: z.number().int().min(30).max(600),
  lineAt: z.number().min(0).max(300),
  punchAt: z.number().min(0).max(300),
  y: z.number().min(10).max(95),
  lineSize: z.number().min(30).max(200),
  punchSize: z.number().min(40).max(280),
  textColor: z.string(),
  punchColor: z.string(),
  shade: z.number().min(0).max(1),
});

export type FacePushInProps = z.infer<typeof facePushInSchema>;

export const facePushInDefaults: FacePushInProps = {
  speaker: '',
  line: 'Just comment',
  punch: '“FoPost”',
  fromScale: 1,
  toScale: 1.08,
  focusX: 48,
  focusY: 35,
  jumpEvery: 0,
  jumpScale: 1.15,
  duration: 120,
  lineAt: 6,
  punchAt: 36,
  y: 66,
  lineSize: 90,
  punchSize: 138,
  textColor: '#ffffff',
  punchColor: '#ffffff',
  shade: 0.35,
};

export const FacePushIn: React.FC<FacePushInProps> = (p) => {
  const frame = useFrame30();
  const { width, height } = useVideoConfig();
  const u = Math.min(width / 1080, height / 1920);
  const push = mix(p.fromScale, p.toScale, progress(frame, 0, p.duration));
  const jump = p.jumpEvery > 0 && Math.floor(frame / p.jumpEvery) % 2 === 1 ? p.jumpScale : 1;
  const line = progress(frame, p.lineAt, 6, 'easeOutCubic');
  const punch = progress(frame, p.punchAt, 5, 'easeOutBack');
  const shadow = `0 ${6 * u}px ${24 * u}px rgba(0,0,0,0.55)`;
  return (
    <AbsoluteFill style={{ background: '#000000', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${push * jump})`, transformOrigin: `${p.focusX}% ${p.focusY}%` }}>
        <Media src={p.speaker} position={`${p.focusX}% ${p.focusY}%`} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,${p.shade}) 78%, rgba(0,0,0,${p.shade * 0.6}) 100%)` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: `${p.y}%`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 * u, fontFamily: FONT, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.02em', textAlign: 'center', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: p.lineSize * u, color: p.textColor, textShadow: shadow, opacity: line, transform: `translateY(${(1 - line) * 24 * u}px)` }}>{p.line}</span>
        <span style={{ fontSize: p.punchSize * u, color: p.punchColor, textShadow: shadow, opacity: Math.min(1, punch * 2), transform: `scale(${mix(0.8, 1, punch)})` }}>{p.punch}</span>
      </div>
    </AbsoluteFill>
  );
};
