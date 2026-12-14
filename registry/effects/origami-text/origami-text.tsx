import React from 'react';
import { z } from 'zod';
import { clamp01, easings, useFrame30, useUnit, zEasing } from '../../lib/motion';
import { countPieces, staggerRanks, textLines } from '../../lib/split-text';
import { Pieces, TextBlock } from '../../lib/text-block';

export const origamiTextSchema = z.object({
  text: z.string(),
  foldStyle: z.enum(['paper', 'blinds', 'flip']),
  splitBy: z.enum(['char', 'word', 'line']),
  hinge: z.enum(['top', 'bottom', 'left', 'right']),
  foldAngle: z.number().min(0).max(180),
  delay: z.number().min(0).max(300),
  duration: z.number().min(1).max(120),
  stagger: z.number().min(0).max(30),
  staggerFrom: z.enum(['start', 'center', 'end', 'edges', 'random']),
  ease: zEasing,
  loop: z.boolean(),
  loopDelay: z.number().min(0).max(300),
  perspective: z.number().min(100).max(4000),
  creaseShading: z.number().min(0).max(1),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  seed: z.number().min(0).max(9999),
});

export type OrigamiTextProps = z.infer<typeof origamiTextSchema>;

export const origamiTextDefaults: OrigamiTextProps = {
  text: 'One calendar\nfor every post',
  foldStyle: 'paper',
  splitBy: 'char',
  hinge: 'top',
  foldAngle: 92,
  delay: 6,
  duration: 20,
  stagger: 1.5,
  staggerFrom: 'start',
  ease: 'easeOutQuart',
  loop: false,
  loopDelay: 42,
  perspective: 1000,
  creaseShading: 0.55,
  y: 44,
  fontSize: 120,
  fontWeight: 800,
  color: '#ffffff',
  seed: 1,
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export const OrigamiText: React.FC<OrigamiTextProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const byLine = p.splitBy === 'line';
  const by = p.splitBy === 'char' ? 'chars' : 'words';
  const groups = byLine ? textLines(p.text).flatMap((line, l) => line.map(() => l)) : Array.from({ length: countPieces(p.text, by) }, (_, i) => i);
  const ranks = staggerRanks(byLine ? textLines(p.text).length : groups.length, p.staggerFrom, p.seed);
  const span = Math.max(0, ...ranks) * p.stagger + p.duration;
  const out = span * 0.6 + 7.5;
  const cycle = span + p.loopDelay + out;
  const local = frame - p.delay;
  const at = p.loop ? ((local % cycle) + cycle) % cycle : local;
  const leaving = p.loop && at >= span + p.loopDelay;
  const vertical = p.hinge === 'top' || p.hinge === 'bottom';
  const sign = p.hinge === 'top' || p.hinge === 'right' ? -1 : 1;
  const axis = vertical ? 'X' : 'Y';
  const lens = `perspective(${p.perspective * u}px)`;
  const shade = (angle: number) => (angle >= 90 ? 0 : 1 - p.creaseShading * (angle / 90));
  const blinds = p.foldStyle === 'blinds';
  const clips = vertical ? ['inset(0 0 50% 0)', 'inset(50% 0 0 0)'] : ['inset(0 50% 0 0)', 'inset(0 0 0 50%)'];
  const origins = vertical ? ['50% 25%', '50% 75%'] : ['25% 50%', '75% 50%'];

  const openOf = (rank: number) => {
    if (local < 0) return 0;
    if (leaving) return 1 - easeInOut(clamp01((at - span - p.loopDelay - rank * p.stagger * 0.6) / Math.max(p.duration * 0.6, 0.01)));
    return easings[p.ease](clamp01((at - rank * p.stagger) / Math.max(p.duration, 0.01)));
  };

  const half = (open: number, h: number): React.CSSProperties => {
    if (blinds) {
      const part = clamp01(h === 0 ? open / 0.6 : (open - 0.4) / 0.6);
      const angle = Math.min(90, (1 - part) * 90);
      return { transform: `${lens} rotate${axis}(${sign * angle}deg)`, opacity: shade(angle), clipPath: clips[h], transformOrigin: origins[h] };
    }
    if (p.foldStyle === 'flip') {
      const angle = (1 - open) * 180;
      const lift = Math.sin(Math.PI * clamp01(open)) * 0.35;
      return { transform: `${lens} translateZ(${lift}em) rotate${axis}(${sign * angle}deg)`, opacity: shade(Math.abs(angle)), transformOrigin: 'center' };
    }
    const angle = (1 - open) * p.foldAngle;
    return { transform: `${lens} rotate${axis}(${sign * angle}deg)`, opacity: shade(Math.abs(angle)), transformOrigin: p.hinge };
  };

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color} lineHeight={1.1}>
      <Pieces
        text={p.text}
        by={by}
        render={(content, i) => {
          const open = openOf(ranks[groups[i]]);
          return (
            <span key={i} style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre' }}>
              <span style={{ display: 'inline-block', ...half(open, 0) }}>{content}</span>
              {blinds ? <span style={{ position: 'absolute', inset: 0, display: 'inline-block', ...half(open, 1) }}>{content}</span> : null}
            </span>
          );
        }}
      />
    </TextBlock>
  );
};
