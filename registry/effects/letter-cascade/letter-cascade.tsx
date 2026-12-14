import React from 'react';
import { Easing, interpolateColors } from 'remotion';
import { z } from 'zod';
import { clamp01, useFrame30 } from '../../lib/motion';
import { countPieces, staggerRanks } from '../../lib/split-text';
import { Pieces, TextBlock } from '../../lib/text-block';

export const letterCascadeSchema = z.object({
  text: z.string(),
  effect: z.enum(['rise', 'fade', 'blur', 'flip', 'pop', 'skew', 'wave']),
  splitType: z.enum(['chars', 'words', 'lines']),
  staggerFrom: z.enum(['start', 'center', 'end', 'edges', 'random']),
  delay: z.number().min(0).max(300),
  stagger: z.number().min(0).max(30),
  duration: z.number().min(1).max(180),
  loop: z.boolean(),
  loopDelay: z.number().min(0).max(300),
  mask: z.boolean(),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  accentColor: z.string(),
  seed: z.number().min(0).max(9999),
});

export type LetterCascadeProps = z.infer<typeof letterCascadeSchema>;

export const letterCascadeDefaults: LetterCascadeProps = {
  text: 'Plan every post\nin one calendar',
  effect: 'rise',
  splitType: 'chars',
  staggerFrom: 'start',
  delay: 6,
  stagger: 1.5,
  duration: 36,
  loop: false,
  loopDelay: 45,
  mask: false,
  y: 44,
  fontSize: 118,
  fontWeight: 800,
  color: '#ffffff',
  accentColor: '',
  seed: 1,
};

const OUT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT = Easing.bezier(0, 0, 0.58, 1);
const POP = Easing.bezier(0.34, 1.56, 0.64, 1);

type Effect = LetterCascadeProps['effect'];

const pieceStyle = (effect: Effect, t: number): React.CSSProperties => {
  if (effect === 'fade') return { opacity: EASE_OUT(t) };
  if (effect === 'wave') {
    const e = EASE_OUT(t);
    const lift = e < 0.55 ? 0.7 - (0.98 * e) / 0.55 : -0.28 * (1 - (e - 0.55) / 0.45);
    return { opacity: clamp01(e / 0.55), transform: `translateY(${lift}em)` };
  }
  if (effect === 'pop') {
    const e = POP(t);
    return { opacity: clamp01(e), transform: `scale(${0.3 + 0.7 * e})` };
  }
  const e = OUT(t);
  const left = 1 - e;
  if (effect === 'blur') return { opacity: e, filter: left > 0.002 ? `blur(${0.17 * left}em)` : undefined, transform: `translateY(${0.11 * left}em)` };
  if (effect === 'flip') return { opacity: e, transform: `perspective(5.5em) rotateX(${-90 * left}deg)`, transformOrigin: '50% 100%' };
  if (effect === 'skew') return { opacity: e, transform: `translateX(${-0.6 * left}em) skewX(${-24 * left}deg)` };
  return { opacity: e, transform: `translateY(${0.55 * left}em)` };
};

export const LetterCascade: React.FC<LetterCascadeProps> = (p) => {
  const frame = useFrame30();
  const count = countPieces(p.text, p.splitType);
  const ranks = staggerRanks(count, p.staggerFrom, p.seed);
  const span = Math.max(0, ...ranks) * p.stagger + p.duration;
  const local = frame - p.delay;
  const cycle = span * 2 + p.loopDelay;
  const at = p.loop ? ((local % cycle) + cycle) % cycle : local;
  const leaving = p.loop && local >= 0 && at > span + p.loopDelay;
  const clock = leaving ? cycle - at : at;

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color}>
      <Pieces
        text={p.text}
        by={p.splitType}
        render={(content, i) => {
          const t = local < 0 ? 0 : clamp01((clock - ranks[i] * p.stagger) / p.duration);
          const tint = p.accentColor && t < 1 ? interpolateColors(OUT(t), [0, 1], [p.accentColor, p.color]) : undefined;
          const piece = (
            <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', color: tint, ...pieceStyle(p.effect, t) }}>
              {content}
            </span>
          );
          return p.mask ? (
            <span key={i} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.12em 0', margin: '-0.12em 0', verticalAlign: 'bottom' }}>
              {piece}
            </span>
          ) : (
            piece
          );
        }}
      />
    </TextBlock>
  );
};
