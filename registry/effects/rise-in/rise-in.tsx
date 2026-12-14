import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { mix, progress, useFrame30, useUnit, zEasing } from '../../lib/motion';

export const riseInSchema = z.object({
  delay: z.number().min(0).max(300),
  duration: z.number().min(1).max(60),
  distance: z.number().min(-400).max(400),
  easing: zEasing,
  fadeFrom: z.number().min(0).max(1),
});

export type RiseInProps = z.infer<typeof riseInSchema>;

export const riseInDefaults: RiseInProps = {
  delay: 6,
  duration: 8,
  distance: 62,
  easing: 'easeOutQuart',
  fadeFrom: 1,
};

export const RiseIn: React.FC<RiseInProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const t = progress(frame, p.delay, p.duration, p.easing);
  const shown = frame >= p.delay;
  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - t) * p.distance * u}px)`, opacity: shown ? mix(p.fadeFrom, 1, progress(frame, p.delay, p.duration)) : 0 }}>{children}</AbsoluteFill>
  );
};
