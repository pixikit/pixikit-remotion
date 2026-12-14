import React, { useId } from 'react';
import { AbsoluteFill, Easing, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { clamp01, mix, useFrame30, useUnit } from '../../lib/motion';

export const trendLineSchema = z.object({
  data: z.array(z.object({ label: z.string(), value: z.number() })),
  lineColor: z.string(),
  dotColor: z.string(),
  gridColor: z.string(),
  width: z.number().min(30).max(100),
  height: z.number().min(200).max(500),
  drawFrames: z.number().int().min(6).max(180),
  showGrid: z.boolean(),
  gridStyle: z.enum(['solid', 'dashed', 'dotted']),
  gridLines: z.enum(['vertical', 'horizontal', 'both']),
  gridLineThickness: z.number().min(0.5).max(3),
  showDots: z.boolean(),
  dotSize: z.number().min(3).max(12),
  curved: z.boolean(),
  gradientFade: z.boolean(),
  graphLineThickness: z.number().min(1).max(6),
  endLabel: z.string(),
  xLabels: z.boolean(),
  showHead: z.boolean(),
  includeZero: z.boolean(),
});

export type TrendLineProps = z.infer<typeof trendLineSchema>;

export const trendLineDefaults: TrendLineProps = {
  data: [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 96 },
    { label: 'Wed', value: 188 },
    { label: 'Thu', value: 164 },
    { label: 'Fri', value: 236 },
    { label: 'Sat', value: 214 },
    { label: 'Sun', value: 292 },
  ],
  lineColor: '#1e88ff',
  dotColor: '#1e88ff',
  gridColor: 'rgba(255,255,255,0.12)',
  width: 90,
  height: 300,
  drawFrames: 60,
  showGrid: true,
  gridStyle: 'solid',
  gridLines: 'both',
  gridLineThickness: 1,
  showDots: true,
  dotSize: 6,
  curved: true,
  gradientFade: false,
  graphLineThickness: 3,
  endLabel: '',
  xLabels: false,
  showHead: false,
  includeZero: false,
};

const PAD = 28;
const ROWS = 5;
const inOut = Easing.bezier(0.42, 0, 0.58, 1);

export const TrendLine: React.FC<TrendLineProps> = (p) => {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const frame = useFrame30();
  const u = useUnit();
  const { width } = useVideoConfig();
  const k = 2.5 * u;
  const w = (width * p.width) / 100 / k;
  const h = p.height;
  const n = p.data.length;
  const innerW = Math.max(1, w - PAD * 2);
  const innerH = Math.max(1, h - PAD * 2);
  const vals = p.data.map((d) => d.value);
  const lo = vals.length ? (p.includeZero ? Math.min(0, ...vals) : Math.min(...vals)) : 0;
  const hi = Math.max(...vals, lo + 1);
  const span = hi - lo || 1;
  const pts = p.data.map((d, i) => ({
    x: PAD + (n > 1 ? (i / (n - 1)) * innerW : innerW / 2),
    y: PAD + innerH - ((d.value - lo) / span) * innerH * 0.86 - innerH * 0.07,
  }));
  let path = '';
  pts.forEach((pt, i) => {
    if (i === 0) path = `M${pt.x},${pt.y}`;
    else if (p.curved) {
      const q = pts[i - 1];
      const mx = (q.x + pt.x) / 2;
      path += ` C${mx},${q.y} ${mx},${pt.y} ${pt.x},${pt.y}`;
    } else path += ` L${pt.x},${pt.y}`;
  });
  const area = pts.length ? `${path} L${pts[pts.length - 1].x},${PAD + innerH} L${pts[0].x},${PAD + innerH} Z` : '';
  const dash = p.gridStyle === 'dashed' ? '6 6' : p.gridStyle === 'dotted' ? '1 5' : undefined;
  const drawn = inOut(clamp01(frame / p.drawFrames));
  const trail: { x: number; y: number }[] = [];
  pts.forEach((pt, i) => {
    if (i === 0) return void trail.push(pt);
    const q = pts[i - 1];
    for (let s = 1; s <= 16; s++) {
      const t = s / 16;
      const mx = (q.x + pt.x) / 2;
      const a = (1 - t) ** 3;
      const b = 3 * (1 - t) ** 2 * t;
      const c = 3 * (1 - t) * t * t;
      const d = t ** 3;
      trail.push(p.curved ? { x: a * q.x + b * mx + c * mx + d * pt.x, y: a * q.y + b * q.y + c * pt.y + d * pt.y } : { x: mix(q.x, pt.x, t), y: mix(q.y, pt.y, t) });
    }
  });
  const steps = trail.map((pt, i) => (i ? Math.hypot(pt.x - trail[i - 1].x, pt.y - trail[i - 1].y) : 0));
  const want = steps.reduce((sum, v) => sum + v, 0) * drawn;
  let tip = trail[0];
  let run = 0;
  for (let i = 1; i < trail.length; i++) {
    if (run + steps[i] >= want) {
      const f = steps[i] ? (want - run) / steps[i] : 0;
      tip = { x: mix(trail[i - 1].x, trail[i].x, f), y: mix(trail[i - 1].y, trail[i].y, f) };
      break;
    }
    run += steps[i];
    tip = trail[i];
  }
  const last = pts[pts.length - 1];
  const tag = clamp01((frame - p.drawFrames) / 8);
  const across = p.showGrid && p.gridLines !== 'vertical';
  const down = p.showGrid && p.gridLines !== 'horizontal';

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <svg width={w * k} height={h * k} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.lineColor} stopOpacity="0.35" />
            <stop offset="100%" stopColor={p.lineColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        {across
          ? Array.from({ length: ROWS }, (_, i) => {
              const y = PAD + (i / (ROWS - 1)) * innerH;
              return <line key={i} x1={PAD} x2={w - PAD} y1={y} y2={y} stroke={p.gridColor} strokeWidth={p.gridLineThickness} strokeDasharray={dash} strokeLinecap="round" />;
            })
          : null}
        {down ? pts.map((pt, i) => <line key={i} x1={pt.x} x2={pt.x} y1={PAD} y2={PAD + innerH} stroke={p.gridColor} strokeWidth={p.gridLineThickness} strokeDasharray={dash} strokeLinecap="round" />) : null}
        {p.gradientFade && area ? <path d={area} fill={`url(#${gid})`} opacity={drawn} /> : null}
        {path ? <path d={path} pathLength={1} fill="none" stroke={p.lineColor} strokeWidth={p.graphLineThickness} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - drawn} /> : null}
        {p.showDots ? pts.map((pt, i) => <circle key={i} cx={pt.x} cy={pt.y} r={p.dotSize / 2} fill={p.dotColor} opacity={clamp01((frame - (n > 1 ? i / (n - 1) : 0) * p.drawFrames * 0.9) / 9)} />) : null}
        {p.showHead && tip && drawn > 0 && drawn < 1 ? (
          <>
            <circle cx={tip.x} cy={tip.y} r={p.graphLineThickness * 3.2} fill={p.lineColor} opacity={0.28} />
            <circle cx={tip.x} cy={tip.y} r={p.graphLineThickness * 1.5} fill="#ffffff" stroke={p.lineColor} strokeWidth={p.graphLineThickness * 0.6} />
          </>
        ) : null}
        {p.xLabels
          ? pts.map((pt, i) => (
              <text key={i} x={pt.x} y={PAD + innerH + 20} textAnchor="middle" fill="#8a94a6" style={{ font: `500 12px ${FONT}` }} opacity={clamp01((frame - (n > 1 ? i / (n - 1) : 0) * p.drawFrames * 0.9) / 9)}>
                {p.data[i].label}
              </text>
            ))
          : null}
        {p.endLabel && last ? (
          <text x={last.x} y={last.y - 14} textAnchor="end" fill={p.lineColor} style={{ font: `700 15px ${FONT}` }} opacity={tag} transform={`translate(0 ${(1 - tag) * 6})`}>
            {p.endLabel}
          </text>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
