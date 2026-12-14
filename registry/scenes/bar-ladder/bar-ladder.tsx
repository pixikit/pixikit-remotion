import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { font } from '../../lib/fonts';
import { useFrame30 } from '../../lib/motion';
import { formatNumber } from '../../lib/number';
import { ease, exitOf, rise, skinOf, spr } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const barLadderSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  labels: z.array(z.string()),
  values: z.array(z.string()),
  highlightLabel: z.string(),
  maxValue: z.number().min(0),
  maxBars: z.number().int().min(2).max(8),
  valuePrefix: z.string(),
  valueSuffix: z.string(),
  showAxis: z.boolean(),
  duration: z.number().int().min(45).max(300),
  stagger: z.number().min(0).max(30),
  growFrames: z.number().min(4).max(60),
  theme: zTheme,
  barColor: z.string(),
  highlightColor: z.string(),
});

export type BarLadderProps = z.infer<typeof barLadderSchema>;

export const barLadderDefaults: BarLadderProps = {
  title: 'Reach by platform',
  subtitle: 'Last 30 days',
  labels: ['Instagram', 'TikTok', 'LinkedIn', 'X'],
  values: ['4820', '3910', '2140', '1260'],
  highlightLabel: 'Instagram',
  maxValue: 0,
  maxBars: 6,
  valuePrefix: '',
  valueSuffix: '',
  showAxis: false,
  duration: 105,
  stagger: 5,
  growFrames: 24,
  theme: 'paper',
  barColor: '#8d99a8',
  highlightColor: '#1e88ff',
};

const LEFT = 96;
const WIDTH = 888;

export const BarLadder: React.FC<BarLadderProps> = (p) => {
  const frame = useFrame30();
  const s = skinOf(p.theme);
  const rows = p.labels.slice(0, p.maxBars).map((label, i) => ({ label, value: parseFloat(p.values[i] ?? '0') || 0 }));
  const max = p.maxValue > 0 ? p.maxValue : Math.max(1, ...rows.map((r) => r.value));
  const head = ease(frame, 0, 12);
  const out = exitOf(frame, p.duration);
  const rowH = Math.min(190, 1080 / Math.max(1, rows.length));
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `translateY(${(1 - out) * 30}px)` }}>
        <div style={{ position: 'absolute', left: LEFT, top: 240, width: WIDTH, ...rise(head, 40) }}>
          <div style={{ font: font(84, 700, 1.05), letterSpacing: '-0.03em', color: s.ink }}>{p.title}</div>
          {p.subtitle ? <div style={{ font: font(42, 500), color: s.dim, marginTop: 24 }}>{p.subtitle}</div> : null}
        </div>
        {p.showAxis ? <div style={{ position: 'absolute', left: LEFT - 3, top: 540, width: 3, height: rows.length * rowH - 30, background: s.soft, borderRadius: 3 }} /> : null}
        {rows.map((r, i) => {
          const at = 12 + i * p.stagger;
          const grow = ease(frame, at, p.growFrames);
          const hot = r.label === p.highlightLabel;
          const bump = hot ? 1 + 0.03 * Math.sin(Math.PI * Math.min(1, spr(frame, at + p.growFrames + 8, 'snappy'))) : 1;
          const share = r.value / max;
          return (
            <div key={i} style={{ position: 'absolute', left: LEFT, top: 560 + i * rowH, width: WIDTH, opacity: Math.min(1, grow * 3), transform: `scale(${bump})`, transformOrigin: '0 50%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
                <span style={{ font: font(45, 600), color: s.ink, letterSpacing: '-0.01em' }}>{r.label}</span>
                <span style={{ font: font(45, 700), color: hot ? p.highlightColor : s.ink, fontVariantNumeric: 'tabular-nums' }}>
                  {p.valuePrefix}
                  {formatNumber(r.value * grow)}
                  {p.valueSuffix}
                </span>
              </div>
              <div style={{ height: 54, borderRadius: 18, background: s.well, overflow: 'hidden' }}>
                <div style={{ width: `${share * grow * 100}%`, height: '100%', borderRadius: 18, background: hot ? p.highlightColor : p.barColor, boxShadow: hot ? `0 0 36px ${p.highlightColor}66` : 'none' }} />
              </div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};
