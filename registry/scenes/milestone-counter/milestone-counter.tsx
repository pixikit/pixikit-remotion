import React from 'react';
import { z } from 'zod';
import { Panel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { easings, mix, progress, useFrame30 } from '../../lib/motion';
import { formatNumber } from '../../lib/number';
import { zTheme } from '../../lib/theme';

export const milestoneCounterSchema = z.object({
  from: z.number(),
  to: z.number(),
  milestone: z.number(),
  label: z.string(),
  badge: z.string(),
  details: z.array(z.string()),
  star: z.boolean(),
  starColor: z.string(),
  separators: z.boolean(),
  duration: z.number().int().min(30).max(300),
  countStart: z.number().min(0).max(120),
  countFrames: z.number().min(1).max(200),
  badgeFrames: z.number().min(1).max(30),
  theme: zTheme,
  accent: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type MilestoneCounterProps = z.infer<typeof milestoneCounterSchema>;

export const milestoneCounterDefaults: MilestoneCounterProps = {
  from: 0,
  to: 10451,
  milestone: 10000,
  label: 'posts published',
  badge: 'Crossed 10,000',
  details: ['fopost.com', 'Planned in one calendar', 'Sent to every network'],
  star: true,
  starColor: '#f5a524',
  separators: true,
  duration: 60,
  countStart: 2,
  countFrames: 40,
  badgeFrames: 5,
  theme: 'navy',
  accent: '#1e88ff',
  caption: 'from one calendar',
  keyword: 'one calendar',
  showCaption: true,
};

const valueAt = (p: MilestoneCounterProps, frame: number) => mix(p.from, p.to, easings.easeOutCubic(Math.max(0, Math.min(1, (frame - p.countStart) / Math.max(1, p.countFrames)))));

export const MilestoneCounter: React.FC<MilestoneCounterProps> = (p) => {
  const frame = useFrame30();
  const card = progress(frame, 0, 6, 'easeOutCubic');
  const value = valueAt(p, frame);
  const up = p.to >= p.from;
  let crossAt = -1;
  for (let f = 0; f <= frame; f++) {
    const v = valueAt(p, f);
    if (up ? v >= p.milestone : v <= p.milestone) {
      crossAt = f;
      break;
    }
  }
  const pop = crossAt < 0 ? 0 : progress(frame, crossAt, p.badgeFrames, 'easeOutBack');
  const bump = crossAt < 0 ? 0 : Math.sin(progress(frame, crossAt, 8) * Math.PI);
  const height = 510 + p.details.length * 81 + (p.details.length ? 63 : 0);
  return (
    <Stage theme={p.theme}>
      <Panel theme={p.theme} left={78} top={276} width={924} height={height} style={{ opacity: card, transform: `translateY(${(1 - card) * 36}px)`, color: '#111111' }}>
        <div style={{ paddingTop: 90, textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, transform: `scale(${1 + bump * 0.05})` }}>
            {p.star ? (
              <svg width={114} height={114} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', transform: `rotate(${bump * 14}deg) scale(${1 + bump * 0.16})` }}>
                <path fill={p.starColor} d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
              </svg>
            ) : null}
            <span style={{ display: 'grid', font: font(132, 700), letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', textAlign: 'left' }}>
              <span style={{ gridArea: '1 / 1', visibility: 'hidden' }}>{formatNumber(Math.round(p.to), 0, p.separators)}</span>
              <span style={{ gridArea: '1 / 1' }}>{formatNumber(Math.round(value), 0, p.separators)}</span>
            </span>
          </div>
          <div style={{ font: font(45, 500), color: '#666666', marginTop: 24 }}>{p.label}</div>
          <div style={{ height: 96, marginTop: 36, display: 'grid', placeItems: 'center' }}>
            {p.badge ? <span style={{ font: font(42, 700), color: '#ffffff', background: p.accent, borderRadius: 120, padding: '24px 48px', whiteSpace: 'nowrap', opacity: Math.min(1, pop * 3), transform: `scale(${pop})` }}>{p.badge}</span> : null}
          </div>
        </div>
        {p.details.length ? (
          <div style={{ margin: '57px 84px 0', display: 'flex', flexDirection: 'column', gap: 36 }}>
            {p.details.map((text, i) => {
              const row = progress(frame, 6 + i * 3, 6, 'easeOutCubic');
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, font: font(45, 500), color: i === 0 ? p.accent : '#444444', whiteSpace: 'nowrap', opacity: row, transform: `translateX(${(1 - row) * 30}px)` }}>
                  <span style={{ width: 15, height: 15, borderRadius: 15, flex: 'none', background: i === 0 ? p.accent : '#c9ced6' }} />
                  {text}
                </div>
              );
            })}
          </div>
        ) : null}
      </Panel>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 8} top={276 + height + 192} /> : null}
    </Stage>
  );
};
