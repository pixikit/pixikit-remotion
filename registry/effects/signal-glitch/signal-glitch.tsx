import React from 'react';
import { random } from 'remotion';
import { z } from 'zod';
import { clamp01, useFrame30, useUnit } from '../../lib/motion';
import { graphemes } from '../../lib/split-text';
import { TextBlock } from '../../lib/text-block';

export const signalGlitchSchema = z.object({
  text: z.string(),
  mode: z.enum(['slices', 'rgb', 'scan', 'noise']),
  delay: z.number().min(0).max(300),
  burstDuration: z.number().min(0).max(600),
  speed: z.number().min(0.05).max(3),
  intensity: z.number().min(0).max(1),
  flicker: z.boolean(),
  offset: z.number().min(0).max(120),
  skew: z.number().min(0).max(30),
  enableShadows: z.boolean(),
  shadowColors: z.array(z.string()),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  seed: z.number().min(0).max(9999),
});

export type SignalGlitchProps = z.infer<typeof signalGlitchSchema>;

export const signalGlitchDefaults: SignalGlitchProps = {
  text: 'Publish\neverywhere',
  mode: 'slices',
  delay: 0,
  burstDuration: 0,
  speed: 0.5,
  intensity: 0.5,
  flicker: false,
  offset: 16,
  skew: 0,
  enableShadows: true,
  shadowColors: ['#ff0000', '#00ffff'],
  y: 44,
  fontSize: 150,
  fontWeight: 800,
  color: '#ffffff',
  seed: 1,
};

const GLYPHS = '!<>-_\\/[]{}=+*^?#%&$@';

type Band = [number, number];
type Layer = { ranges?: Band[]; x: number; y?: number; shade: string; behind?: boolean };

const gradient = (ranges: Band[], keep: boolean) => {
  const on = keep ? '#000' : 'transparent';
  const off = keep ? 'transparent' : '#000';
  const stops = [`${off} 0%`];
  [...ranges].sort((x, y) => x[0] - y[0]).forEach(([top, bottom]) => stops.push(`${off} ${top}%`, `${on} ${top}%`, `${on} ${bottom}%`, `${off} ${bottom}%`));
  return `linear-gradient(to bottom, ${stops.join(', ')}, ${off} 100%)`;
};

const masked = (value?: string): React.CSSProperties => (value ? { maskImage: value, WebkitMaskImage: value } : {});

export const SignalGlitch: React.FC<SignalGlitchProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const chars = graphemes(p.text);
  const first = p.shadowColors[0] ?? '#ff0000';
  const second = p.shadowColors[1] ?? first;
  const level = clamp01(p.intensity);
  const reach = p.offset * u * (0.5 + level);
  const local = frame - p.delay;
  const active = local >= 0 && (p.burstDuration <= 0 || local < p.burstDuration);
  const step = Math.floor(Math.max(0, local) / (0.9 + 2.7 * Math.max(0.05, p.speed)));
  let draw = 0;
  const r = () => random(`${p.seed}-${step}-${draw++}`);

  let opacity: number | undefined;
  let tilt: string | undefined;
  let hidden: Band[] | undefined;
  const layers: Layer[] = [];
  const swapped = new Map<number, { glyph: string; shade: string }>();

  if (active) {
    const jolt = r() < 0.4 + 0.6 * level;
    const flick = r();
    const dim = r();
    const lean = r();
    if (jolt && p.flicker && flick < 0.35) opacity = 0.55 + dim * 0.35;
    if (jolt && p.skew) tilt = `skewX(${(lean - 0.5) * 2 * p.skew}deg)`;
    if (p.mode === 'slices') {
      if (jolt) {
        const size = () => 14 + r() * (24 + 44 * level);
        const h1 = size();
        const t1 = r() * (100 - h1);
        const h2 = size();
        const t2 = r() * (100 - h2);
        const upper: Band[] = [];
        if (t1 < t2) upper.push([t1, Math.min(t1 + h1, t2)]);
        if (t1 + h1 > t2 + h2) upper.push([Math.max(t1, t2 + h2), t1 + h1]);
        const apart = t1 + h1 < t2 || t2 + h2 < t1;
        hidden = apart
          ? [
              [t1, t1 + h1],
              [t2, t2 + h2],
            ]
          : [[Math.min(t1, t2), Math.max(t1 + h1, t2 + h2)]];
        const push = reach * (0.6 + r() * 0.4);
        const pull = -reach * (0.6 + r() * 0.4);
        if (upper.length) layers.push({ ranges: upper, x: push, shade: first });
        layers.push({ ranges: [[t2, t2 + h2]], x: pull, shade: second });
      }
    } else if (p.mode === 'rgb') {
      const pull = jolt ? reach * (0.6 + r() * 0.6) : reach * 0.6;
      layers.push({ x: -pull * 0.6, y: (r() - 0.5) * pull * 0.25, shade: first, behind: true });
      layers.push({ x: pull * 0.6, y: (r() - 0.5) * pull * 0.25, shade: second, behind: true });
    } else if (p.mode === 'scan') {
      const sweep = ((step + 1) * (4 + 8 * level)) % 130;
      const top = sweep - 15;
      const lo = Math.max(0, top);
      const hi = Math.min(100, top + 14 + 10 * level);
      if (hi > lo) {
        hidden = [[lo, hi]];
        layers.push({ ranges: [[lo, hi]], x: (r() < 0.5 ? -1 : 1) * reach * (0.5 + r() * 0.5), shade: jolt ? first : second });
      }
    } else if (jolt) {
      const letters = chars.map((_, i) => i).filter((i) => chars[i].trim() !== '');
      const count = Math.max(1, Math.round(letters.length * (0.1 + 0.4 * level) * r()));
      for (let n = 0; n < count; n++) {
        const i = letters[Math.floor(r() * letters.length)];
        const glyph = GLYPHS[Math.floor(r() * GLYPHS.length)];
        const shade = r() < 0.5 ? first : second;
        if (i !== undefined && !swapped.has(i)) swapped.set(i, { glyph, shade });
      }
    }
  }

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color} lineHeight={1.02}>
      <span style={{ position: 'relative', isolation: 'isolate', display: 'inline-block', whiteSpace: 'pre', opacity, transform: tilt }}>
        <span style={{ position: 'relative', display: 'block', ...masked(hidden ? gradient(hidden, false) : undefined) }}>
          {chars.map((char, i) => {
            const swap = swapped.get(i);
            return (
              <span key={i} style={{ color: swap && p.enableShadows ? swap.shade : undefined }}>
                {swap ? swap.glyph : char}
              </span>
            );
          })}
        </span>
        {layers.map((layer, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'block',
              zIndex: layer.behind ? -1 : undefined,
              color: layer.behind && p.enableShadows ? layer.shade : undefined,
              transform: `translate(${layer.x}px, ${layer.y ?? 0}px)`,
              textShadow: !layer.behind && p.enableShadows ? `${-Math.sign(layer.x) * Math.max(1, Math.abs(layer.x) * 0.5)}px 0 ${layer.shade}` : undefined,
              ...masked(layer.ranges ? gradient(layer.ranges, true) : undefined),
            }}
          >
            {p.text}
          </span>
        ))}
      </span>
    </TextBlock>
  );
};
