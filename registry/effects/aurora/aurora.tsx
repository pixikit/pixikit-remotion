import React from 'react';
import { AbsoluteFill, Easing, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { useSeconds, useUnit } from '../../lib/motion';

export const auroraSchema = z.object({
  colors: z.array(z.string()),
  blur: z.number().min(0).max(400),
  speed: z.number().min(0).max(8),
  opacity: z.number().min(0).max(1),
  backgroundColor: z.string(),
  seed: z.number().min(0).max(100),
  loopFrames: z.number().int().min(0).max(1800),
});

export type AuroraProps = z.infer<typeof auroraSchema> & { children?: React.ReactNode };

export const auroraDefaults: z.infer<typeof auroraSchema> = {
  colors: ['#2563eb', '#7c3aed', '#f0abfc'],
  blur: 120,
  speed: 1,
  opacity: 0.55,
  backgroundColor: '#0a0a12',
  seed: 0,
  loopFrames: 0,
};

const SPOTS: React.CSSProperties[] = [
  { left: '-5%', top: '-20%' },
  { right: '-5%', top: '15%' },
  { left: '25%', bottom: '-30%' },
  { right: '25%', top: '-35%' },
  { left: '-10%', bottom: '-25%' },
];
const PACE = [6, 4.5, 5.5, 7, 5];
const ease = Easing.bezier(0.42, 0, 0.58, 1);

export const Aurora: React.FC<AuroraProps> = ({ colors, blur, speed, opacity, backgroundColor, seed, loopFrames, children }) => {
  const seconds = useSeconds();
  const { fps } = useVideoConfig();
  const u = useUnit();
  const loop = loopFrames > 0 ? loopFrames / fps : 0;
  return (
    <AbsoluteFill style={{ background: backgroundColor, overflow: 'hidden' }}>
      {colors.map((color, i) => {
        const natural = (PACE[i % PACE.length] * 2) / Math.max(speed, 0.05);
        const period = loop ? loop / Math.max(1, Math.round(loop / natural)) : natural;
        const turn = (speed > 0 ? seconds / period : 0) + (i * 1.7 + seed) / (PACE[i % PACE.length] * 2);
        const phase = (((turn % 1) + 1) % 1) * 2;
        const forward = phase < 1 ? phase : 2 - phase;
        const p = ease(i % 2 === 1 ? 1 - forward : forward);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '55%',
              height: '70%',
              borderRadius: '50%',
              background: color,
              opacity,
              filter: `blur(${blur * u}px)`,
              transform: `translate(${28 * p}%, ${18 * p}%) scale(${1 + 0.3 * p})`,
              ...SPOTS[i % SPOTS.length],
            }}
          />
        );
      })}
      {children}
    </AbsoluteFill>
  );
};
