import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { Canvas2D } from '../../lib/canvas';
import { clamp01, useSeconds, useUnit } from '../../lib/motion';
import { cssColor } from '../../lib/shader';

export const waveLinesSchema = z.object({
  lineColor: z.string(),
  backgroundColor: z.string(),
  lineStyle: z.enum(['solid', 'dashed']),
  spacing: z.number().min(3).max(60),
  lineWidth: z.number().min(0.25).max(6),
  rotation: z.number().min(-180).max(180),
  amplitude: z.number().min(0).max(120),
  scale: z.number().min(0.2).max(4),
  twist: z.number().min(0).max(3),
  speed: z.number().min(0).max(6),
  variation: z.number().min(0).max(100),
  intro: z.boolean(),
  fade: z.number().min(0).max(1),
  opacity: z.number().min(0).max(1),
  lightMode: z.boolean(),
});

export type WaveLinesProps = z.infer<typeof waveLinesSchema> & { children?: React.ReactNode };

export const waveLinesDefaults: z.infer<typeof waveLinesSchema> = {
  lineColor: '#ffffff',
  backgroundColor: '#0a0a12',
  lineStyle: 'solid',
  spacing: 10,
  lineWidth: 1,
  rotation: 0,
  amplitude: 32,
  scale: 1,
  twist: 1,
  speed: 1,
  variation: 0,
  intro: true,
  fade: 0,
  opacity: 1,
  lightMode: false,
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const PERM = (() => {
  const p = new Uint8Array(512);
  for (let i = 0; i < 256; i++) p[i] = Math.floor(hash(i + 11) * 256);
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  return p;
})();
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
const grad = (h: number, x: number, y: number, z: number) => {
  const u = h < 8 ? x : y;
  const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
  return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
};
const noise3 = (x: number, y: number, z: number) => {
  const X = Math.floor(x) & 255;
  const Y = Math.floor(y) & 255;
  const Z = Math.floor(z) & 255;
  x -= Math.floor(x);
  y -= Math.floor(y);
  z -= Math.floor(z);
  const u = ease(x);
  const v = ease(y);
  const w = ease(z);
  const a = PERM[X] + Y;
  const aa = PERM[a] + Z;
  const ab = PERM[a + 1] + Z;
  const b = PERM[X + 1] + Y;
  const ba = PERM[b] + Z;
  const bb = PERM[b + 1] + Z;
  return lerp(
    lerp(lerp(grad(PERM[aa] & 15, x, y, z), grad(PERM[ba] & 15, x - 1, y, z), u), lerp(grad(PERM[ab] & 15, x, y - 1, z), grad(PERM[bb] & 15, x - 1, y - 1, z), u), v),
    lerp(lerp(grad(PERM[aa + 1] & 15, x, y, z - 1), grad(PERM[ba + 1] & 15, x - 1, y, z - 1), u), lerp(grad(PERM[ab + 1] & 15, x, y - 1, z - 1), grad(PERM[bb + 1] & 15, x - 1, y - 1, z - 1), u), v),
    w,
  );
};

const STEP = 12;
const SIZE = 2.5;

export const WaveLines: React.FC<WaveLinesProps> = (p) => {
  const t = useSeconds();
  const u = useUnit();
  const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const k = SIZE * u;
    const w = width / k;
    const h = height / k;
    const rgb = cssColor(p.lineColor).map((c) => Math.round(c * 255));
    const line = p.lightMode && rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11 > 150 ? [24, 24, 27] : rgb;
    const spacing = Math.max(3, p.spacing);
    const full = Math.hypot(w, h);
    const spanX = p.rotation % 180 === 0 ? w + 240 : full + 240;
    const spanY = p.rotation % 180 === 0 ? h + 80 : full + 80;
    const cols = Math.ceil(spanX / spacing) + 1;
    const rows = Math.ceil(spanY / STEP) + 1;
    const o = p.intro ? clamp01(t / 1.6) : 1;
    const open = o * o * (3 - 2 * o);
    const twist = Math.min(Math.max(p.twist, 0), 1);
    const zoom = Math.max(p.scale, 0.05);
    const time = t * 0.11 * p.speed + p.variation * 17.3;
    ctx.save();
    ctx.scale(k, k);
    ctx.globalAlpha = clamp01(p.opacity);
    ctx.translate(w / 2, h / 2);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = p.lineWidth;
    if (p.lineStyle === 'dashed') {
      ctx.setLineDash([7, 9]);
      ctx.lineDashOffset = -t * 36 * p.speed;
    } else ctx.setLineDash([]);
    ctx.strokeStyle = `rgba(${line[0]},${line[1]},${line[2]},0.5)`;
    ctx.beginPath();
    for (let col = 0; col < cols; col++) {
      const hx = col * spacing - spanX / 2;
      let lastX = 0;
      let lastY = 0;
      for (let row = 0; row < rows; row++) {
        const hy = row * STEP - spanY / 2;
        const n = noise3((hx * 0.0017) / zoom, (hy * 0.001) / zoom, time);
        const angle = n * 5 * Math.max(p.twist, 0);
        const x = hx * open + p.amplitude * 2.4 * open * (n * 1.6 * (1 - twist) + Math.cos(angle) * twist);
        const y = hy + p.amplitude * open * 0.5 * Math.sin(angle) * twist;
        if (row === 0) ctx.moveTo(x, y);
        else ctx.quadraticCurveTo(lastX, lastY, (lastX + x) / 2, (lastY + y) / 2);
        lastX = x;
        lastY = y;
      }
    }
    ctx.stroke();
    ctx.restore();
  };
  const edge = p.fade * 40;
  const mask = p.fade > 0 ? `linear-gradient(to right, transparent, #000 ${edge}%, #000 ${100 - edge}%, transparent), linear-gradient(to bottom, transparent, #000 ${edge}%, #000 ${100 - edge}%, transparent)` : undefined;
  return (
    <AbsoluteFill style={{ background: p.backgroundColor }}>
      <Canvas2D draw={draw} style={mask ? { WebkitMaskImage: mask, WebkitMaskComposite: 'source-in', maskImage: mask, maskComposite: 'intersect' } : undefined} />
      {p.children}
    </AbsoluteFill>
  );
};
