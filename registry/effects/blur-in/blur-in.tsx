import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { mix, progress, useFrame30, useUnit, zEasing } from '../../lib/motion';

export const blurInSchema = z.object({
  delay: z.number().min(0).max(300),
  duration: z.number().min(1).max(60),
  blurFrom: z.number().min(0).max(120),
  scaleFrom: z.number().min(0.5).max(1.5),
  easing: zEasing,
});

export type BlurInProps = z.infer<typeof blurInSchema>;

export const blurInDefaults: BlurInProps = {
  delay: 6,
  duration: 4,
  blurFrom: 24,
  scaleFrom: 0.94,
  easing: 'easeOutCubic',
};

export const BlurIn: React.FC<BlurInProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const t = progress(frame, p.delay, p.duration, p.easing);
  const blur = (1 - t) * p.blurFrom * u;
  return (
    <AbsoluteFill style={{ opacity: t, filter: blur > 0.01 ? `blur(${blur}px)` : undefined, transform: `scale(${mix(p.scaleFrom, 1, t)})` }}>{children}</AbsoluteFill>
  );
};
