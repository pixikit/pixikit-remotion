import React from 'react';
import { AbsoluteFill, random } from 'remotion';
import { z } from 'zod';
import { useFrame30, useUnit } from '../../lib/motion';

export const gridPaperSchema = z.object({
  rule: z.enum(['grid', 'lines', 'dots', 'none']),
  ruleColor: z.string(),
  ruleSize: z.number().min(8).max(400),
  paperColor: z.string(),
  grain: z.number().min(0).max(1),
  holdInFrames: z.number().int().min(1).max(60),
  margin: z.boolean(),
});

export type GridPaperProps = z.infer<typeof gridPaperSchema> & { children?: React.ReactNode };

export const gridPaperDefaults: z.infer<typeof gridPaperSchema> = {
  rule: 'grid',
  ruleColor: '#9db7e8',
  ruleSize: 64,
  paperColor: '#fbfaf6',
  grain: 0.5,
  holdInFrames: 4,
  margin: false,
};

export const GridPaper: React.FC<GridPaperProps> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const id = React.useId().replace(/:/g, '');
  const beat = Math.floor(frame / p.holdInFrames) % Math.max(1, Math.round(120 / p.holdInFrames));
  const size = p.ruleSize * u;
  const thin = Math.max(1, 2 * u);
  const across = `linear-gradient(to bottom, ${p.ruleColor} ${thin}px, transparent ${thin}px)`;
  const down = `linear-gradient(to right, ${p.ruleColor} ${thin}px, transparent ${thin}px)`;
  const ruling = p.rule === 'grid' ? `${across}, ${down}` : p.rule === 'lines' ? across : p.rule === 'dots' ? `radial-gradient(circle at ${size / 2}px ${size / 2}px, ${p.ruleColor} ${3.2 * u}px, transparent ${4.2 * u}px)` : undefined;
  const nudge = (axis: string) => (random(`${beat}-${axis}`) - 0.5) * 3 * u * p.grain;
  return (
    <AbsoluteFill style={{ background: p.paperColor }}>
      <AbsoluteFill style={{ backgroundImage: ruling, backgroundSize: `${size}px ${size}px`, backgroundPosition: `${size / 2 + nudge('x')}px ${size / 2 + nudge('y')}px`, opacity: 0.85 }} />
      {p.margin ? <div style={{ position: 'absolute', top: 0, bottom: 0, left: `calc(12% + ${nudge('x')}px)`, width: 3 * u, background: '#f0787a', opacity: 0.8 }} /> : null}
      {p.grain > 0 ? (
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity: p.grain * 0.5 }}>
          <filter id={id} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency={0.75 / u} numOctaves={2} seed={beat + 1} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 1.6 -0.55" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${id})`} />
        </svg>
      ) : null}
      <AbsoluteFill style={{ background: 'radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 55%, rgba(60,40,10,0.14) 100%)' }} />
      {children}
    </AbsoluteFill>
  );
};
