import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { z } from 'zod';
import { useFrame30, useUnit } from '../../lib/motion';

export const joltSchema = z.object({
  startAt: z.number().min(0).max(600),
  frames: z.number().min(2).max(120),
  repeatEvery: z.number().min(0).max(600),
  axis: z.enum(['both', 'x', 'y']),
  intensity: z.number().min(0).max(120),
  rotation: z.number().min(0).max(20),
  punch: z.number().min(0).max(0.5),
  frequency: z.number().min(1).max(60),
  decay: z.number().min(0.2).max(8),
  seed: z.number().min(0).max(999),
});

export type JoltProps = z.infer<typeof joltSchema>;

export const joltDefaults: JoltProps = {
  startAt: 0,
  frames: 18,
  repeatEvery: 0,
  axis: 'both',
  intensity: 16,
  rotation: 1.6,
  punch: 0.05,
  frequency: 22,
  decay: 2.2,
  seed: 2,
};

export const Jolt: React.FC<JoltProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const since = frame - p.startAt;
  const local = p.repeatEvery > 0 && since >= 0 ? since % p.repeatEvery : since;
  const share = local / Math.max(1, p.frames);
  if (local < 0 || share >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const force = Math.exp(-p.decay * 2 * share) * (1 - share);
  const turn = (local / 30) * p.frequency * Math.PI * 2;
  const phase = (name: string) => random(`${p.seed}-${name}`) * Math.PI * 2;
  const x = p.axis === 'y' ? 0 : Math.sin(turn + phase('x')) * p.intensity * force * u;
  const y = p.axis === 'x' ? 0 : Math.sin(turn * 1.13 + phase('y')) * p.intensity * force * u;
  const tilt = Math.sin(turn * 0.87 + phase('r')) * p.rotation * force;
  return <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${1 + p.punch * force})` }}>{children}</AbsoluteFill>;
};
