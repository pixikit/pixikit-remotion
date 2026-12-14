import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { phraseAt, splitKeyword } from '../../lib/caption';
import { FONT } from '../../lib/fonts';
import { mix, progress, useFrame30, useUnit } from '../../lib/motion';
import { withAlpha } from '../../lib/number';

export const seamPillSchema = z.object({
  phrases: z.array(z.string()),
  keyword: z.string(),
  framesPerPhrase: z.number().min(1).max(120),
  entrance: z.enum(['cut', 'pop', 'fade', 'rise']),
  entranceFrames: z.number().min(1).max(20),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(200),
  textColor: z.string(),
  pillColor: z.string(),
  pillOpacity: z.number().min(0).max(1),
  highlightColor: z.string(),
  highlightTextColor: z.string(),
});

export type SeamPillProps = z.infer<typeof seamPillSchema>;

export const seamPillDefaults: SeamPillProps = {
  phrases: ['Plan a month', 'of posts in', 'one calendar'],
  keyword: 'calendar',
  framesPerPhrase: 16,
  entrance: 'pop',
  entranceFrames: 4,
  y: 50,
  fontSize: 68,
  textColor: '#ffffff',
  pillColor: '#3a3a3a',
  pillOpacity: 0.61,
  highlightColor: '#1d7cf2',
  highlightTextColor: '#ffffff',
};

export const SeamPill: React.FC<SeamPillProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const per = Math.max(1, p.framesPerPhrase);
  const text = phraseAt(p.phrases, frame, per);
  const last = frame >= per * (p.phrases.length - 1);
  const local = last ? frame - per * (p.phrases.length - 1) : frame % per;
  const e = p.entrance === 'cut' ? 1 : progress(local, 0, p.entranceFrames, p.entrance === 'pop' ? 'easeOutBack' : 'easeOutCubic');
  const size = p.fontSize * u;
  const [before, key, after] = splitKeyword(text, p.keyword);
  if (!text) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: `${p.y}%`,
          transform: `translate(-50%, -50%) translateY(${p.entrance === 'rise' ? (1 - e) * 30 * u : 0}px) scale(${p.entrance === 'pop' ? mix(0.7, 1, e) : 1})`,
          opacity: p.entrance === 'fade' || p.entrance === 'rise' ? e : 1,
          height: size * 1.37,
          padding: `0 ${size * 0.25}px`,
          display: 'flex',
          alignItems: 'center',
          borderRadius: size * 0.2,
          background: withAlpha(p.pillColor, p.pillOpacity),
          color: p.textColor,
          font: `700 ${size}px/1 ${FONT}`,
          letterSpacing: '-0.02em',
          whiteSpace: 'pre',
          textShadow: `0 ${3 * u}px ${7 * u}px rgba(0,0,0,0.42)`,
        }}
      >
        {before}
        {key ? (
          <span style={{ background: p.highlightColor, color: p.highlightTextColor, borderRadius: size * 0.12, padding: `${size * 0.04}px ${size * 0.12}px`, margin: `0 ${size * 0.02}px`, textShadow: 'none' }}>{key}</span>
        ) : null}
        {after}
      </div>
    </AbsoluteFill>
  );
};
