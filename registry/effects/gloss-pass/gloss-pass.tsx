import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { useFrame30 } from '../../lib/motion';
import { withAlpha } from '../../lib/number';

export const glossPassSchema = z.object({
  frames: z.number().min(4).max(240),
  pause: z.number().min(0).max(240),
  delay: z.number().min(0).max(240),
  angle: z.number().min(-60).max(60),
  width: z.number().min(0.05).max(1),
  opacity: z.number().min(0).max(1),
  color: z.string(),
  blendMode: z.enum(['screen', 'overlay']),
});

export type GlossPassProps = z.infer<typeof glossPassSchema>;

export const glossPassDefaults: GlossPassProps = {
  frames: 30,
  pause: 15,
  delay: 0,
  angle: 20,
  width: 0.25,
  opacity: 0.6,
  color: '#ffffff',
  blendMode: 'screen',
};

export const GlossPass: React.FC<GlossPassProps & { children?: React.ReactNode }> = ({ children, ...p }) => {
  const frame = useFrame30() - p.delay;
  const cycle = Math.max(1, p.frames + p.pause);
  const local = ((frame % cycle) + cycle) % cycle;
  const t = frame < 0 ? -1 : local / Math.max(1, p.frames);
  const at = -p.width * 100 + t * (100 + p.width * 200);
  const half = p.width * 50;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {children}
      {t >= 0 && t <= 1 ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            mixBlendMode: p.blendMode,
            background: `linear-gradient(${90 + p.angle}deg, transparent ${at - half}%, ${withAlpha(p.color, p.opacity)} ${at}%, transparent ${at + half}%)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
