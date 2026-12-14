import React from 'react';
import { Easing, interpolateColors } from 'remotion';
import { z } from 'zod';
import { clamp01, mix, useFrame30, useUnit } from '../../lib/motion';
import { countPieces, staggerRanks } from '../../lib/split-text';
import { Pieces, TextBlock } from '../../lib/text-block';

export const focusInTextSchema = z.object({
  text: z.string(),
  effect: z.enum(['blur', 'zoom', 'tilt', 'focus', 'drift']),
  animateBy: z.enum(['words', 'letters']),
  direction: z.enum(['top', 'bottom', 'left', 'right']),
  staggerFrom: z.enum(['start', 'center', 'end', 'random']),
  delay: z.number().min(0).max(300),
  stagger: z.number().min(0).max(60),
  stepDuration: z.number().min(1).max(90),
  loop: z.boolean(),
  loopDelay: z.number().min(0).max(300),
  blur: z.number().min(0).max(80),
  distance: z.number().min(0).max(400),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  fromColor: z.string(),
  seed: z.number().min(0).max(9999),
});

export type FocusInTextProps = z.infer<typeof focusInTextSchema>;

export const focusInTextDefaults: FocusInTextProps = {
  text: 'Plan the week\nin one sitting',
  effect: 'blur',
  animateBy: 'words',
  direction: 'top',
  staggerFrom: 'start',
  delay: 6,
  stagger: 6,
  stepDuration: 10,
  loop: false,
  loopDelay: 60,
  blur: 22,
  distance: 110,
  y: 44,
  fontSize: 112,
  fontWeight: 800,
  color: '#ffffff',
  fromColor: '',
  seed: 1,
};

type Key = { blur: number; opacity: number; x: number; y: number; scale: number; rx: number; ry: number; skew: number };

const REST: Key = { blur: 0, opacity: 1, x: 0, y: 0, scale: 1, rx: 0, ry: 0, skew: 0 };
const SOFT = Easing.bezier(0.25, 0.6, 0.3, 1);
const EASE_OUT = Easing.bezier(0, 0, 0.58, 1);

const keysOf = (p: FocusInTextProps): Key[] => {
  const across = p.direction === 'left' || p.direction === 'right';
  const side = p.direction === 'top' || p.direction === 'left' ? -1 : 1;
  const d = p.distance;
  const move = (amount: number) => (across ? { x: amount, y: 0 } : { x: 0, y: amount });
  if (p.effect === 'zoom') return [{ ...REST, blur: p.blur, opacity: 0, scale: 1.9 }, { ...REST, blur: p.blur / 2, opacity: 0.6, scale: 0.97 }, REST];
  if (p.effect === 'focus') return [{ ...REST, blur: p.blur * 1.6, opacity: 0 }, { ...REST, blur: p.blur * 0.5, opacity: 0.7 }, REST];
  if (p.effect === 'tilt') {
    const turn = across ? { rx: 0, ry: -side * 60 } : { rx: side * 60, ry: 0 };
    const back = across ? { rx: 0, ry: side * 8 } : { rx: -side * 8, ry: 0 };
    return [{ ...REST, blur: p.blur, opacity: 0, ...move(side * d), ...turn }, { ...REST, blur: p.blur / 2, opacity: 0.6, ...move(-side * d * 0.08), ...back }, REST];
  }
  if (p.effect === 'drift') {
    const way = p.direction === 'right' ? 1 : -1;
    return [{ ...REST, blur: p.blur, opacity: 0, x: way * d, skew: -way * 16 }, { ...REST, blur: p.blur / 2, opacity: 0.6, x: -way * d * 0.08, skew: way * 3 }, REST];
  }
  return [{ ...REST, blur: p.blur, opacity: 0, ...move(side * d) }, { ...REST, blur: p.blur / 2, opacity: 0.5, ...move(-side * d * 0.1) }, REST];
};

export const FocusInText: React.FC<FocusInTextProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const by = p.animateBy === 'letters' ? 'chars' : 'words';
  const ranks = staggerRanks(countPieces(p.text, by), p.staggerFrom, p.seed);
  const keys = keysOf(p);
  const span = p.stepDuration * (keys.length - 1);
  const longest = Math.max(0, ...ranks) * p.stagger + span;
  const local = frame - p.delay;
  const cycle = longest * 2 + p.loopDelay;
  const at = p.loop ? ((local % cycle) + cycle) % cycle : local;
  const clock = p.loop && local >= 0 && at > longest + p.loopDelay ? cycle - at : at;
  const curve = p.effect === 'focus' ? EASE_OUT : SOFT;
  const tilt = p.effect === 'tilt' ? `perspective(${p.fontSize * u * 9}px) ` : '';

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color}>
      <Pieces
        text={p.text}
        by={by}
        render={(content, i) => {
          const t = local < 0 ? 0 : clamp01((clock - ranks[i] * p.stagger) / span);
          const e = curve(t) * (keys.length - 1);
          const step = Math.min(keys.length - 2, Math.floor(e));
          const a = keys[step];
          const b = keys[step + 1];
          const k = e - step;
          const v = (name: keyof Key) => mix(a[name], b[name], k);
          const blur = v('blur') * u;
          const moved = t < 1;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                whiteSpace: 'pre',
                opacity: v('opacity'),
                filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
                transform: moved ? `${tilt}translate(${v('x') * u}px, ${v('y') * u}px) scale(${v('scale')}) rotateX(${v('rx')}deg) rotateY(${v('ry')}deg) skewX(${v('skew')}deg)` : undefined,
                color: p.fromColor && moved ? interpolateColors(curve(t), [0, 1], [p.fromColor, p.color]) : undefined,
              }}
            >
              {content}
            </span>
          );
        }}
      />
    </TextBlock>
  );
};
