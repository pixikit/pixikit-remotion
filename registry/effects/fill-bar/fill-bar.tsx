import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { clamp01, mix, progress, useFrame30, useUnit } from '../../lib/motion';

export const fillBarSchema = z.object({
  progress: z.number().min(0).max(1),
  from: z.number().min(0).max(1),
  frames: z.number().min(1).max(600),
  indeterminate: z.boolean(),
  label: z.string(),
  showValue: z.boolean(),
  segments: z.number().int().min(0).max(40),
  glow: z.boolean(),
  color: z.string(),
  height: z.number().min(4).max(200),
  delay: z.number().min(0).max(300),
  y: z.number().min(0).max(100),
  valueSize: z.number().min(40).max(700),
  textColor: z.string(),
  trackColor: z.string(),
});

export type FillBarProps = z.infer<typeof fillBarSchema>;

export const fillBarDefaults: z.infer<typeof fillBarSchema> = {
  progress: 0.72,
  from: 0,
  frames: 60,
  indeterminate: false,
  label: 'of this week is scheduled',
  showValue: true,
  segments: 0,
  glow: false,
  color: '#1e88ff',
  height: 28,
  delay: 8,
  y: 44,
  valueSize: 380,
  textColor: '#ffffff',
  trackColor: 'rgba(255, 255, 255, 0.14)',
};

export const FillBar: React.FC<FillBarProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const value = mix(p.from, p.progress, progress(frame, p.delay, p.frames, 'easeInOutCubic'));
  const pass = (((frame - p.delay) / Math.max(1, p.frames)) % 1 + 1) % 1;
  const tall = p.height * u;
  const shine = p.glow ? `0 0 ${tall * 1.2}px ${p.color}` : undefined;
  const parts = Math.max(1, p.segments);
  const gap = p.segments > 0 ? tall * 0.4 : 0;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: '8%', width: '84%', top: `${p.y}%`, transform: 'translateY(-50%)', color: p.textColor, fontFamily: FONT, textAlign: 'center' }}>
        {p.showValue && !p.indeterminate ? (
          <div style={{ fontSize: p.valueSize * u, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums' }}>
            {Math.round(value * 100)}
            <span style={{ fontSize: '0.5em', letterSpacing: 0, marginLeft: '0.06em' }}>%</span>
          </div>
        ) : null}
        {p.label ? <div style={{ fontSize: 54 * u, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em', opacity: 0.78, marginTop: 14 * u }}>{p.label}</div> : null}
        <div style={{ display: 'flex', gap, marginTop: 64 * u }}>
          {Array.from({ length: parts }, (_, i) => {
            const fill = clamp01(value * parts - i);
            const width = p.indeterminate ? 34 : fill * 100;
            const left = p.indeterminate ? (pass * (parts + 0.34) - i) * 100 - 34 : 0;
            return (
              <div key={i} style={{ position: 'relative', flex: 1, height: tall, borderRadius: tall / 2, background: p.trackColor, overflow: p.glow ? 'visible' : 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, borderRadius: tall / 2, overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${left}%`, width: `${width}%`, minWidth: width > 0 && !p.indeterminate ? tall : 0, borderRadius: tall / 2, background: p.color }} />
                </div>
                {p.glow && !p.indeterminate && fill > 0 ? <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: `${width}%`, minWidth: tall, borderRadius: tall / 2, boxShadow: shine }} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
