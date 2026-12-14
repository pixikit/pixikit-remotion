import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { mix, progress, useFrame30, useUnit } from '../../lib/motion';

export const karaokeLineSchema = z.object({
  phrases: z.array(z.string()),
  keyword: z.string(),
  framesPerWord: z.number().min(1).max(60),
  holdFrames: z.number().min(0).max(120),
  wordFadeFrames: z.number().min(1).max(20),
  dimOpacity: z.number().min(0).max(1),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(200),
  textColor: z.string(),
  highlightColor: z.string(),
  highlightTextColor: z.string(),
});

export type KaraokeLineProps = z.infer<typeof karaokeLineSchema>;

export const karaokeLineDefaults: KaraokeLineProps = {
  phrases: ['Plan a month of posts', 'in one calendar'],
  keyword: 'calendar',
  framesPerWord: 6,
  holdFrames: 12,
  wordFadeFrames: 3,
  dimOpacity: 0.35,
  y: 74,
  fontSize: 84,
  textColor: '#ffffff',
  highlightColor: '#1d7cf2',
  highlightTextColor: '#ffffff',
};

const wordsOf = (phrase: string) => phrase.split(/\s+/).filter(Boolean);

export const karaokeLineLength = (p: Pick<KaraokeLineProps, 'phrases' | 'framesPerWord' | 'holdFrames'>) =>
  p.phrases.reduce((n, phrase) => n + wordsOf(phrase).length * p.framesPerWord + p.holdFrames, 0);

const phraseClock = (p: KaraokeLineProps, frame: number) => {
  let start = 0;
  for (let i = 0; i < p.phrases.length; i++) {
    const length = wordsOf(p.phrases[i]).length * p.framesPerWord + p.holdFrames;
    if (frame < start + length || i === p.phrases.length - 1) return { words: wordsOf(p.phrases[i]), local: frame - start };
    start += length;
  }
  return { words: [], local: 0 };
};

export const KaraokeLine: React.FC<KaraokeLineProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const { words, local } = phraseClock(p, frame);
  const size = p.fontSize * u;
  const key = p.keyword.trim().toLowerCase();
  if (!words.length) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: '6%',
          right: '6%',
          top: `${p.y}%`,
          transform: 'translateY(-50%)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: size * 0.24,
          rowGap: size * 0.2,
          font: `700 ${size}px/1 ${FONT}`,
          letterSpacing: '-0.02em',
          color: p.textColor,
          textShadow: `0 ${3 * u}px ${10 * u}px rgba(0,0,0,0.5)`,
        }}
      >
        {words.map((word, i) => {
          const at = i * p.framesPerWord;
          const lit = progress(local, at, p.wordFadeFrames);
          const pop = progress(local, at, p.wordFadeFrames + 2, 'easeOutBack');
          const hit = key !== '' && word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === key;
          return hit ? (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: size * 1.28,
                padding: `0 ${size * 0.2}px`,
                borderRadius: size * 0.15,
                background: p.highlightColor,
                color: p.highlightTextColor,
                textShadow: 'none',
                opacity: local >= at ? 1 : p.dimOpacity,
                transform: `scale(${local >= at ? mix(0.8, 1, pop) : 1})`,
              }}
            >
              {word}
            </span>
          ) : (
            <span key={i} style={{ opacity: mix(p.dimOpacity, 1, lit) }}>
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
