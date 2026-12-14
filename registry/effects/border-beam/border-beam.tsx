import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { useFrame30, useUnit } from '../../lib/motion';

export const borderBeamSchema = z.object({
  title: z.string(),
  text: z.string(),
  colors: z.array(z.string()).min(1),
  lapFrames: z.number().int().min(15).max(300),
  borderWidth: z.number().min(1).max(6),
  radius: z.number().min(0).max(32),
  beamSize: z.number().min(5).max(60),
  width: z.number().min(20).max(100),
  height: z.number().min(5).max(100),
  cardColor: z.string(),
  borderColor: z.string(),
  textColor: z.string(),
});

export type BorderBeamProps = z.infer<typeof borderBeamSchema> & { children?: React.ReactNode };

export const borderBeamDefaults: z.infer<typeof borderBeamSchema> = {
  title: 'Plan every post in one calendar',
  text: 'A light runs around the border to draw the eye.',
  colors: ['#a78bfa', '#7c3aed', '#2563eb'],
  lapFrames: 90,
  borderWidth: 1.5,
  radius: 12,
  beamSize: 20,
  width: 78,
  height: 24,
  cardColor: '#111118',
  borderColor: '#2a2a36',
  textColor: '#ffffff',
};

const beamOf = (colors: string[], beamSize: number, angle: number) => {
  const size = Math.min(100, Math.max(1, beamSize));
  const tail = 100 - size;
  const stops = colors.map((c, i) => `${c} ${(tail + (size * (i + 1)) / (colors.length + 1)).toFixed(2)}%`);
  return `conic-gradient(from ${angle.toFixed(2)}deg, transparent ${tail}%, ${stops.join(', ')}, transparent 100%)`;
};

const RING: React.CSSProperties = {
  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
  WebkitMaskComposite: 'xor',
  mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
  maskComposite: 'exclude',
};

export const BorderBeam: React.FC<BorderBeamProps> = ({ children, ...p }) => {
  const frame = useFrame30();
  const u = useUnit();
  const k = 2.5 * u;
  const border = p.borderWidth * k;
  const angle = ((frame / Math.max(1, p.lapFrames)) * 360) % 360;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          position: 'relative',
          boxSizing: 'border-box',
          width: `${p.width}%`,
          height: `${p.height}%`,
          border: `${border}px solid ${p.borderColor}`,
          borderRadius: p.radius * k,
          background: p.cardColor,
          color: p.textColor,
          fontFamily: FONT,
        }}
      >
        <div style={{ position: 'absolute', inset: -border, padding: border, borderRadius: 'inherit', background: beamOf(p.colors, p.beamSize, angle), ...RING }} />
        {children ?? (
          <div style={{ height: '100%', boxSizing: 'border-box', display: 'grid', alignContent: 'center', gap: 20 * u, padding: 80 * u }}>
            <div style={{ fontSize: 50 * u, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.2 }}>{p.title}</div>
            {p.text ? <div style={{ fontSize: 35 * u, lineHeight: 1.4, opacity: 0.6 }}>{p.text}</div> : null}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
