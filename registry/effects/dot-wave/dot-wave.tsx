import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { Canvas2D } from '../../lib/canvas';
import { useFrame30, useUnit } from '../../lib/motion';

export const dotWaveSchema = z.object({
  columns: z.number().int().min(0).max(120),
  rows: z.number().int().min(0).max(200),
  dotSize: z.number().min(2).max(80),
  gap: z.number().min(0).max(120),
  color: z.string(),
  amplitude: z.number().min(0).max(120),
  cycleFrames: z.number().min(6).max(300),
  direction: z.enum(['right', 'left', 'down', 'up']),
  opacity: z.number().min(0).max(1),
  backgroundColor: z.string(),
});

export type DotWaveProps = z.infer<typeof dotWaveSchema> & { children?: React.ReactNode };

export const dotWaveDefaults: z.infer<typeof dotWaveSchema> = {
  columns: 0,
  rows: 0,
  dotSize: 16,
  gap: 28,
  color: '#7c3aed',
  amplitude: 22,
  cycleFrames: 54,
  direction: 'right',
  opacity: 1,
  backgroundColor: '#0a0a12',
};

export const DotWave: React.FC<DotWaveProps> = ({ columns, rows, dotSize, gap, color, amplitude, cycleFrames, direction, opacity, backgroundColor, children }) => {
  const frame = useFrame30();
  const u = useUnit();
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const size = dotSize * u;
    const pitch = (dotSize + gap) * u;
    const lift = amplitude * u;
    const fitCols = Math.max(1, Math.floor((w + gap * u) / pitch));
    const fitRows = Math.max(1, Math.floor((h - lift * 2 + gap * u) / pitch));
    const cols = columns > 0 ? Math.min(columns, fitCols) : fitCols;
    const count = rows > 0 ? Math.min(rows, fitRows) : fitRows;
    const x0 = (w - (cols * pitch - gap * u)) / 2 + size / 2;
    const y0 = (h - (count * pitch - gap * u)) / 2 + size / 2;
    const across = direction === 'right' || direction === 'left';
    const turn = (frame / Math.max(cycleFrames, 1)) * Math.PI;
    ctx.fillStyle = color;
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < cols; c++) {
        const along = direction === 'right' ? c : direction === 'left' ? cols - 1 - c : direction === 'down' ? r : count - 1 - r;
        const s = Math.sin(turn - along * 0.22 - (across ? r : c) * 0.12);
        ctx.globalAlpha = (0.55 + 0.45 * s) * opacity;
        ctx.beginPath();
        ctx.arc(x0 + c * pitch, y0 + r * pitch - lift * s, (size / 2) * (0.9 + 0.4 * s), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
  return (
    <AbsoluteFill style={{ background: backgroundColor }}>
      <Canvas2D draw={draw} />
      {children}
    </AbsoluteFill>
  );
};
