import React from 'react';
import { z } from 'zod';
import { EntranceBox, entranceIn, useEntranceExit } from '../../lib/entrance';
import { mix, progress, useFrame30, useUnit, zEasing } from '../../lib/motion';

export const blurInSchema = z.object({
  delay: z.number().min(0).max(300),
  duration: z.number().min(1).max(60),
  blurFrom: z.number().min(0).max(120),
  scaleFrom: z.number().min(0.5).max(1.5),
  easing: zEasing,
  spring: z.enum(['smooth', 'snappy', 'bouncy']),
  exit: z.boolean(),
  exitInFrames: z.number().min(0).max(120),
  exitAtInFrames: z.number().min(0).max(1800),
  exitTravel: z.number().min(0).max(2),
  exitDirection: z.enum(['reverse', 'continue']),
  block: z.boolean(),
});

export type BlurInProps = z.infer<typeof blurInSchema>;

export const blurInDefaults: BlurInProps = {
  delay: 6,
  duration: 4,
  blurFrom: 24,
  scaleFrom: 0.94,
  easing: 'easeOutCubic',
  spring: 'smooth',
  exit: false,
  exitInFrames: 0,
  exitAtInFrames: 0,
  exitTravel: 0.6,
  exitDirection: 'reverse',
  block: false,
};

export const BlurIn: React.FC<BlurInProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const { out, travel, side } = useEntranceExit(p, p.duration);
  const t = entranceIn(p.spring, frame, p.delay, p.duration, progress(frame, p.delay, p.duration, p.easing));
  const blur = Math.max(0, 1 - t + travel) * p.blurFrom * u;
  return (
    <EntranceBox block={p.block} style={{ opacity: Math.min(1, t) * (1 - out), filter: blur > 0.01 ? `blur(${blur}px)` : undefined, transform: `scale(${mix(p.scaleFrom, 1, t) - (1 - p.scaleFrom) * travel * side})` }}>
      {children}
    </EntranceBox>
  );
};
