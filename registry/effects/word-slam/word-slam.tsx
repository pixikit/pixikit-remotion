import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { mix, useFrame30, useUnit } from '../../lib/motion';
import { snappy } from '../../lib/springs';

export const wordSlamSchema = z.object({
  words: z.array(z.string()),
  framesPerWord: z.number().min(2).max(60),
  accentEvery: z.number().min(0).max(12),
  uppercase: z.boolean(),
  popInFrames: z.number().min(1).max(20),
  popScale: z.number().min(1).max(2),
  tilt: z.number().min(0).max(15),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(60).max(360),
  color: z.string(),
  accentColor: z.string(),
  strokeWidth: z.number().min(0).max(24),
  strokeColor: z.string(),
});

export type WordSlamProps = z.infer<typeof wordSlamSchema>;

export const wordSlamDefaults: WordSlamProps = {
  words: ['Plan', 'the', 'whole', 'week', 'in', 'one', 'calendar'],
  framesPerWord: 10,
  accentEvery: 3,
  uppercase: true,
  popInFrames: 6,
  popScale: 1.16,
  tilt: 2.5,
  y: 62,
  fontSize: 220,
  color: '#ffffff',
  accentColor: '#ffd43b',
  strokeWidth: 0,
  strokeColor: '#0b1220',
};

export const WordSlam: React.FC<WordSlamProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const per = Math.max(1, p.framesPerWord);
  if (!p.words.length) return null;
  const index = Math.max(0, Math.min(p.words.length - 1, Math.floor(frame / per)));
  const local = frame - index * per;
  const word = p.uppercase ? p.words[index].toUpperCase() : p.words[index];
  const land = snappy((local * 6) / Math.max(1, p.popInFrames));
  const accent = p.accentEvery > 0 && (index + 1) % p.accentEvery === 0;
  const sign = index % 2 ? 1 : -1;
  const size = Math.min(p.fontSize, (1000 / Math.max(1, word.length)) * 1.55) * u;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: `${p.y}%`,
          textAlign: 'center',
          font: `800 ${size}px/1 ${FONT}`,
          letterSpacing: '-0.04em',
          whiteSpace: 'pre',
          color: accent ? p.accentColor : p.color,
          opacity: Math.min(1, land * 3),
          transform: `translateY(-50%) scale(${mix(p.popScale, 1, land)}) rotate(${sign * p.tilt * (1 - land * 0.6)}deg)`,
          textShadow: `0 ${6 * u}px ${28 * u}px rgba(0,0,0,0.55)`,
          WebkitTextStroke: p.strokeWidth > 0 ? `${p.strokeWidth * u}px ${p.strokeColor}` : undefined,
          paintOrder: 'stroke fill',
        }}
      >
        {word}
      </div>
    </AbsoluteFill>
  );
};
