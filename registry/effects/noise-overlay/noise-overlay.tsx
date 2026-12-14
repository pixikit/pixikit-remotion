import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { Canvas2D } from '../../lib/canvas';
import { useSeconds, useUnit } from '../../lib/motion';

export const noiseOverlaySchema = z.object({
  opacity: z.number().min(0).max(1),
  size: z.number().min(0.5).max(4),
  fps: z.number().min(0).max(60),
  blendMode: z.enum(['normal', 'overlay', 'soft-light', 'multiply', 'screen', 'difference']),
  contrast: z.number().min(0).max(1),
  dust: z.number().min(0).max(1),
  scratches: z.number().min(0).max(1),
  colored: z.boolean(),
  scanlines: z.number().min(0).max(1),
  flicker: z.number().min(0).max(1),
  seed: z.number().min(0).max(100),
  vignette: z.number().min(0).max(1),
});

export type NoiseOverlayProps = z.infer<typeof noiseOverlaySchema> & { children?: React.ReactNode };

export const noiseOverlayDefaults: z.infer<typeof noiseOverlaySchema> = {
  opacity: 0.2,
  size: 1,
  fps: 24,
  blendMode: 'overlay',
  contrast: 0.6,
  dust: 0,
  scratches: 0,
  colored: false,
  scanlines: 0,
  flicker: 0,
  seed: 0,
  vignette: 0,
};

const TILE = 192;

const dice = (seed: number) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const NoiseOverlay: React.FC<NoiseOverlayProps> = ({ children, ...p }) => {
  const seconds = useSeconds();
  const u = useUnit();
  const step = p.fps > 0 ? Math.floor(seconds * p.fps) : 0;
  const base = Math.round(p.seed * 1000) + 1;
  const jump = p.flicker > 0 ? 1 - p.flicker * 0.6 * dice(base + step * 7 + 3)() : 1;

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const roll = dice(base + step * 13);
    const ratio = 2.5 * u;
    const tile = document.createElement('canvas');
    tile.width = tile.height = TILE;
    const tctx = tile.getContext('2d');
    if (!tctx) return;
    const image = tctx.createImageData(TILE, TILE);
    const data = image.data;
    const neutral = p.blendMode === 'overlay' || p.blendMode === 'soft-light';
    const swing = 0.3 + 0.7 * Math.min(1, Math.max(0, p.contrast));
    for (let i = 0; i < data.length; i += 4) {
      const v = roll() - 0.5;
      if (p.colored) {
        data[i] = 128 + (roll() - 0.5) * 255 * swing;
        data[i + 1] = 128 + (roll() - 0.5) * 255 * swing;
        data[i + 2] = 128 + (roll() - 0.5) * 255 * swing;
      } else data[i] = data[i + 1] = data[i + 2] = neutral ? 128 + v * 255 * swing : v > 0 ? 255 : 0;
      data[i + 3] = neutral || p.colored ? 255 : Math.abs(v) * 2 * 255 * swing;
    }
    tctx.putImageData(image, 0, 0);

    const cell = Math.max(0.5, p.size) * ratio;
    const pattern = ctx.createPattern(tile, 'repeat');
    if (pattern) {
      ctx.imageSmoothingEnabled = false;
      ctx.setTransform(cell, 0, 0, cell, -roll() * TILE * cell, -roll() * TILE * cell);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w / cell + TILE, h / cell + TILE);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    if (p.scanlines > 0) {
      const shift = (seconds * 28 * ratio) % (4 * ratio);
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.55 * p.scanlines).toFixed(3)})`;
      for (let y = -4 * ratio + shift; y < h; y += 4 * ratio) ctx.fillRect(0, y, w, 1.5 * ratio);
    }
    if (p.dust > 0) {
      const specks = Math.round(p.dust * 14 * roll());
      for (let i = 0; i < specks; i++) {
        const x = roll() * w;
        const y = roll() * h;
        ctx.strokeStyle = ctx.fillStyle = roll() < 0.6 ? 'rgba(0, 0, 0, 0.75)' : 'rgba(255, 255, 255, 0.75)';
        if (roll() < 0.7) {
          ctx.beginPath();
          ctx.arc(x, y, (0.6 + roll() * 1.8) * ratio, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const len = (8 + roll() * 26) * ratio;
          const a = roll() * Math.PI * 2;
          ctx.lineWidth = 0.8 * ratio;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + (roll() - 0.5) * len, y + Math.sin(a) * len * 0.5 + (roll() - 0.5) * len, x + Math.cos(a) * len, y + Math.sin(a) * len);
          ctx.stroke();
        }
      }
    }
    if (p.scratches > 0) {
      for (let slot = 0; slot < 4; slot++) {
        const span = 1.6 + slot * 0.7;
        const turn = Math.floor(seconds / span + slot * 0.37);
        const line = dice(base + slot * 101 + turn * 977);
        if (line() > p.scratches) continue;
        const life = Math.min(span, 0.4 + line() * 2.6);
        const age = seconds + slot * 0.37 * span - turn * span;
        if (age > life) continue;
        const x = line() * w + (line() - 0.5) * 14 * ratio * age + (roll() - 0.5) * 1.5 * ratio;
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.35 + roll() * 0.4).toFixed(3)})`;
        ctx.fillRect(x, 0, Math.max(1, 0.8 * ratio), h);
      }
    }
  };

  return (
    <AbsoluteFill>
      {children}
      <Canvas2D draw={draw} style={{ mixBlendMode: p.blendMode, opacity: Math.min(1, Math.max(0, p.opacity)) * jump }} />
      {p.vignette > 0 ? <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 42%, rgba(0, 0, 0, ${(0.85 * p.vignette).toFixed(3)}) 118%)` }} /> : null}
    </AbsoluteFill>
  );
};
