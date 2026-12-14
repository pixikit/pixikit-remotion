import React from 'react';
import { AbsoluteFill, Easing } from 'remotion';
import { z } from 'zod';
import { useFrame30, useUnit } from '../../lib/motion';

export const scanlineSchema = z.object({
  color: z.string(),
  sweepFrames: z.number().int().min(6).max(240),
  restFrames: z.number().int().min(0).max(180),
  bandSize: z.number().min(2).max(100),
  opacity: z.number().min(0.05).max(1),
  blur: z.number().min(0).max(60),
  direction: z.enum(['down', 'up', 'left', 'right']),
  easing: z.enum(['linear', 'ease-in-out']),
});

export type ScanlineProps = z.infer<typeof scanlineSchema> & { children?: React.ReactNode };

export const scanlineDefaults: z.infer<typeof scanlineSchema> = {
  color: '#7c3aed',
  sweepFrames: 54,
  restFrames: 24,
  bandSize: 40,
  opacity: 0.9,
  blur: 12,
  direction: 'down',
  easing: 'ease-in-out',
};

const FADE = { down: 'to bottom', up: 'to top', right: 'to right', left: 'to left' } as const;
const inOut = Easing.bezier(0.42, 0, 0.58, 1);

export const Scanline: React.FC<ScanlineProps> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const size = Math.min(100, Math.max(1, p.bandSize));
  const sideways = p.direction === 'left' || p.direction === 'right';
  const back = p.direction === 'up' || p.direction === 'left';
  const sweep = Math.max(1, p.sweepFrames);
  const at = frame % (sweep + Math.max(0, p.restFrames));
  const linear = Math.min(1, at / sweep);
  const eased = p.easing === 'linear' ? linear : inOut(linear);
  const t = back ? 1 - eased : eased;
  const shift = -100 + t * (100 + (100 / size) * 100);
  const blur = p.blur * 2.5 * u;
  const line = 5 * u;
  const edge: React.CSSProperties = sideways
    ? { top: 0, bottom: 0, width: line, [p.direction === 'right' ? 'right' : 'left']: 0 }
    : { left: 0, right: 0, height: line, [p.direction === 'down' ? 'bottom' : 'top']: 0 };

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {children}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          ...(sideways ? { bottom: 0, width: `${size}%` } : { right: 0, height: `${size}%` }),
          transform: sideways ? `translateX(${shift}%)` : `translateY(${shift}%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: p.opacity,
            filter: blur > 0 ? `blur(${blur}px)` : undefined,
            background: `linear-gradient(${FADE[p.direction]}, transparent, color-mix(in oklab, ${p.color} 60%, transparent))`,
          }}
        />
        <div style={{ position: 'absolute', ...edge, opacity: p.opacity, background: p.color, boxShadow: `0 0 ${Math.max(4 * 2.5 * u, blur)}px ${p.color}` }} />
      </div>
    </AbsoluteFill>
  );
};
