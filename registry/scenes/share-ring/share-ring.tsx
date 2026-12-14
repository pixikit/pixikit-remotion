import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { font } from '../../lib/fonts';
import { clamp01, useFrame30 } from '../../lib/motion';
import { formatNumber } from '../../lib/number';
import { ease, exitOf, rise, skinOf } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const shareRingSchema = z.object({
  labels: z.array(z.string()),
  values: z.array(z.string()),
  colors: z.array(z.string()),
  totalLabel: z.string(),
  showTotal: z.boolean(),
  showLegend: z.boolean(),
  showLabels: z.boolean(),
  hole: z.boolean(),
  duration: z.number().int().min(45).max(300),
  growFrames: z.number().min(4).max(60),
  stagger: z.number().min(0).max(30),
  theme: zTheme,
  size: z.number().min(300).max(820),
  thickness: z.number().min(30).max(200),
  explode: z.number().min(0).max(0.2),
  gap: z.number().min(0).max(8),
  startAngle: z.number().min(-180).max(180),
});

export type ShareRingProps = z.infer<typeof shareRingSchema>;

export const shareRingDefaults: ShareRingProps = {
  labels: ['Instagram', 'TikTok', 'LinkedIn', 'X'],
  values: ['4820', '3910', '2140', '1260'],
  colors: ['#1e88ff', '#30a46c', '#f5a524', '#8e4ec6'],
  totalLabel: 'Total reach',
  showTotal: true,
  showLegend: true,
  showLabels: false,
  hole: true,
  duration: 120,
  growFrames: 26,
  stagger: 9,
  theme: 'paper',
  size: 620,
  thickness: 92,
  explode: 0.04,
  gap: 1.4,
  startAngle: -90,
};

const point = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

const slice = (r: number, inner: number, from: number, to: number) => {
  const large = to - from > 180 ? 1 : 0;
  const [x0, y0] = point(0, 0, r, from);
  const [x1, y1] = point(0, 0, r, to);
  if (inner <= 0) return `M0 0L${x0} ${y0}A${r} ${r} 0 ${large} 1 ${x1} ${y1}Z`;
  const [x2, y2] = point(0, 0, inner, to);
  const [x3, y3] = point(0, 0, inner, from);
  return `M${x0} ${y0}A${r} ${r} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${inner} ${inner} 0 ${large} 0 ${x3} ${y3}Z`;
};

export const ShareRing: React.FC<ShareRingProps> = (p) => {
  const frame = useFrame30();
  const s = skinOf(p.theme);
  const parts = p.labels.map((label, i) => ({ label, value: Math.max(0, parseFloat(p.values[i] ?? '0') || 0), color: p.colors[i % Math.max(1, p.colors.length)] ?? s.line }));
  const total = parts.reduce((sum, x) => sum + x.value, 0) || 1;
  const r = p.size / 2;
  const inner = p.hole ? Math.max(0, r - p.thickness) : 0;
  const out = exitOf(frame, p.duration);
  const sweepEnd = (parts.length - 1) * p.stagger + p.growFrames;
  const counted = ease(frame, 4, sweepEnd);
  let angle = p.startAngle;
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', left: 540, top: 760, width: 0, height: 0, opacity: out, transform: `scale(${0.92 + 0.08 * out})` }}>
        <svg width={p.size + 160} height={p.size + 160} viewBox={`${-r - 80} ${-r - 80} ${p.size + 160} ${p.size + 160}`} style={{ position: 'absolute', left: -r - 80, top: -r - 80, overflow: 'visible' }}>
          {parts.map((part, i) => {
            const span = (part.value / total) * 360;
            const from = angle + p.gap / 2;
            angle += span;
            const grow = ease(frame, 4 + i * p.stagger, p.growFrames);
            const to = from + Math.max(0, span - p.gap) * grow;
            const mid = from + (span - p.gap) / 2;
            const push = p.explode * r * Math.sin(Math.PI * clamp01(grow)) * 2.2;
            const [dx, dy] = point(0, 0, push, mid);
            const [lx, ly] = point(0, 0, inner > 0 ? (r + inner) / 2 : r * 0.62, mid);
            return (
              <g key={i} transform={`translate(${dx} ${dy})`} opacity={grow > 0 ? 1 : 0}>
                <path d={slice(r, inner, from, Math.max(from + 0.01, to))} fill={part.color} />
                {p.showLabels && span > 24 ? (
                  <text x={lx} y={ly + 14} textAnchor="middle" fill="#ffffff" opacity={clamp01(grow * 2 - 1)} style={{ font: font(39, 700) }}>
                    {Math.round((part.value / total) * 100)}%
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        {p.showTotal && p.hole ? (
          <div style={{ position: 'absolute', left: -inner, top: -inner, width: inner * 2, height: inner * 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 15 }}>
            <span style={{ font: font(96, 800), letterSpacing: '-0.04em', color: s.ink, fontVariantNumeric: 'tabular-nums' }}>{formatNumber(total * counted)}</span>
            <span style={{ font: font(36, 500), color: s.dim }}>{p.totalLabel}</span>
          </div>
        ) : null}
      </div>
      {p.showLegend ? (
        <div style={{ position: 'absolute', left: 150, top: 760 + r + 130, width: 780, opacity: out }}>
          {parts.map((part, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 27, height: 96, borderTop: i ? `2px solid ${s.rule}` : 'none', ...rise(ease(frame, 10 + i * p.stagger, 12), 24) }}>
              <span style={{ width: 33, height: 33, borderRadius: 11, background: part.color, flex: 'none' }} />
              <span style={{ font: font(45, 600), color: s.ink, flex: 1 }}>{part.label}</span>
              <span style={{ font: font(45, 700), color: s.dim, fontVariantNumeric: 'tabular-nums' }}>{Math.round((part.value / total) * 100)}%</span>
            </div>
          ))}
        </div>
      ) : null}
    </Stage>
  );
};
