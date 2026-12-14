import React from 'react';
import { Easing, interpolateColors, random } from 'remotion';
import { z } from 'zod';
import { clamp01, mix, useFrame30 } from '../../lib/motion';
import { countPieces, graphemes } from '../../lib/split-text';
import { Pieces, TextBlock } from '../../lib/text-block';

export const scrambleDecodeSchema = z.object({
  text: z.string(),
  effect: z.enum(['scramble', 'flip', 'fade']),
  sequential: z.boolean(),
  revealDirection: z.enum(['start', 'end', 'center', 'random']),
  delay: z.number().min(0).max(300),
  speed: z.number().min(1).max(30),
  maxIterations: z.number().min(1).max(120),
  loop: z.boolean(),
  loopDelay: z.number().min(0).max(300),
  useOriginalCharsOnly: z.boolean(),
  characters: z.string(),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  scrambleColor: z.string(),
  seed: z.number().min(0).max(9999),
});

export type ScrambleDecodeProps = z.infer<typeof scrambleDecodeSchema>;

export const scrambleDecodeDefaults: ScrambleDecodeProps = {
  text: 'Every network.\nOne queue.',
  effect: 'scramble',
  sequential: true,
  revealDirection: 'start',
  delay: 8,
  speed: 2,
  maxIterations: 10,
  loop: false,
  loopDelay: 60,
  useOriginalCharsOnly: false,
  characters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
  y: 44,
  fontSize: 104,
  fontWeight: 800,
  color: '#ffffff',
  scrambleColor: '#4da3ff',
  seed: 1,
};

const SETTLE = 9;
const LAND = 10;
const EASE_OUT = Easing.bezier(0, 0, 0.58, 1);

const revealOrder = (count: number, from: ScrambleDecodeProps['revealDirection'], seed: number) => {
  const list = Array.from({ length: count }, (_, i) => i);
  const mid = (count - 1) / 2;
  if (from === 'end') list.reverse();
  if (from === 'center') list.sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid));
  if (from === 'random') list.sort((a, b) => random(`${seed}-order-${a}`) - random(`${seed}-order-${b}`));
  const place = list.map(() => 0);
  list.forEach((letter, n) => (place[letter] = n));
  return place;
};

export const scrambleDecodeSteps = (p: ScrambleDecodeProps) => (p.sequential ? countPieces(p.text, 'chars') : Math.max(1, Math.round(p.maxIterations)));

export const ScrambleDecode: React.FC<ScrambleDecodeProps> = (p) => {
  const frame = useFrame30();
  const letters = countPieces(p.text, 'chars');
  const place = revealOrder(letters, p.revealDirection, p.seed);
  const pool = p.useOriginalCharsOnly ? Array.from(new Set(graphemes(p.text.replace(/\s/g, '')))) : graphemes(p.characters || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  const speed = Math.max(1, p.speed);
  const steps = scrambleDecodeSteps(p);
  const cycle = steps * speed + p.loopDelay;
  const local = Math.max(0, frame - p.delay);
  const turn = p.loop ? Math.floor(local / cycle) : 0;
  const at = local - turn * cycle;
  const step = Math.floor(at / speed);
  const sinceStep = at - step * speed;

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color} style={{ whiteSpace: 'nowrap' }}>
      <Pieces
        text={p.text}
        by="chars"
        render={(content, i) => {
          const openAt = (p.sequential ? place[i] + 1 : steps) * speed;
          const open = at >= openAt;
          const since = at - openAt;
          const settle = open ? clamp01(since / SETTLE) : 0;
          const glyph = pool[Math.floor(random(`${p.seed}-${turn}-${i}-${step}`) * pool.length)] ?? content;
          let shift = 0;
          let alpha = p.effect === 'fade' ? mix(0.35, 1, settle) : 1;
          if (p.effect === 'flip') {
            if (open) {
              const e = EASE_OUT(clamp01(since / LAND));
              shift = e < 0.65 ? mix(-70, 14, e / 0.65) : mix(14, 0, (e - 0.65) / 0.35);
              alpha = mix(0.3, 1, clamp01(e / 0.65));
            } else {
              const e = EASE_OUT(clamp01(sinceStep / Math.max(2.4, speed * 1.4)));
              shift = mix(-60, 0, e);
              alpha = mix(0.2, 1, e);
            }
          }
          const tint = p.scrambleColor && settle < 1 ? interpolateColors(settle, [0, 1], [p.scrambleColor, p.color]) : undefined;
          return (
            <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', color: tint, opacity: alpha, transform: shift ? `translateY(${shift}%)` : undefined }}>
              {open ? content : glyph}
            </span>
          );
        }}
      />
    </TextBlock>
  );
};
