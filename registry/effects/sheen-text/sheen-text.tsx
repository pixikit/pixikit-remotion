import React from 'react';
import { z } from 'zod';
import { clamp01, useFrame30 } from '../../lib/motion';
import { TextBlock } from '../../lib/text-block';

export const sheenTextSchema = z.object({
  text: z.string(),
  start: z.number().min(0).max(300),
  speed: z.number().min(3).max(300),
  delay: z.number().min(0).max(300),
  loop: z.boolean(),
  yoyo: z.boolean(),
  direction: z.enum(['left', 'right']),
  easing: z.enum(['smooth', 'linear', 'snappy']),
  angle: z.number().min(0).max(360),
  shineWidth: z.number().min(1).max(200),
  softness: z.number().min(0).max(1),
  bands: z.number().min(1).max(6),
  glow: z.number().min(0).max(1),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  shineColor: z.string(),
});

export type SheenTextProps = z.infer<typeof sheenTextSchema>;

export const sheenTextDefaults: SheenTextProps = {
  text: 'Publish to\nevery network',
  start: 6,
  speed: 54,
  delay: 12,
  loop: true,
  yoyo: false,
  direction: 'left',
  easing: 'smooth',
  angle: 120,
  shineWidth: 40,
  softness: 0.8,
  bands: 1,
  glow: 0.5,
  y: 44,
  fontSize: 124,
  fontWeight: 800,
  color: '#5d6f96',
  shineColor: '#ffffff',
};

const EASE = {
  smooth: (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2),
  linear: (u: number) => u,
  snappy: (u: number) => (u < 0.45 ? 1 - (1 - u / 0.45) ** 3 : 1),
};

export const SheenText: React.FC<SheenTextProps> = (p) => {
  const frame = useFrame30();
  const half = Math.max(1, p.shineWidth) / 2;
  const core = half * (1 - clamp01(p.softness));
  const count = Math.max(1, Math.round(p.bands));
  const gap = Math.max(1, p.shineWidth) * 1.5;
  const tail = (count - 1) * gap;
  const sweep = Math.max(1, p.speed);
  const cycle = sweep + p.delay;
  const local = frame - p.start;
  const turn = Math.floor(local / cycle);
  const live = local >= 0 && (p.loop || turn === 0);
  const sign = (p.direction === 'left' ? -1 : 1) * (p.yoyo && turn % 2 === 1 ? -1 : 1);
  const from = sign > 0 ? -half - 30 : 130 + half;
  const to = sign > 0 ? 130 + half + tail : -30 - half - tail;
  const pos = from + (to - from) * EASE[p.easing](Math.min(1, (local - turn * cycle) / sweep));

  const gradient = (base: string) => {
    if (!live) return `linear-gradient(${base}, ${base})`;
    const centres = Array.from({ length: count }, (_, k) => pos - k * gap * sign).sort((a, b) => a - b);
    const stops = centres.map((c) => `${base} ${c - half}%, ${p.shineColor} ${c - core}%, ${p.shineColor} ${c + core}%, ${base} ${c + half}%`).join(', ');
    return `linear-gradient(${p.angle}deg, ${stops})`;
  };
  const face: React.CSSProperties = { display: 'inline-block', padding: '0.12em 0.08em', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' };

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight}>
      <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre-line' }}>
        <span style={{ ...face, backgroundImage: gradient(p.color) }}>{p.text}</span>
        {p.glow > 0 ? <span style={{ ...face, position: 'absolute', inset: 0, backgroundImage: gradient('transparent'), filter: 'blur(0.09em)', opacity: Math.min(1, p.glow) }}>{p.text}</span> : null}
      </span>
    </TextBlock>
  );
};
