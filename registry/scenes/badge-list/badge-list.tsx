import React from 'react';
import { z } from 'zod';
import { Panel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { progress, useFrame30 } from '../../lib/motion';
import { zTheme } from '../../lib/theme';

export const badgeListSchema = z.object({
  names: z.array(z.string()),
  notes: z.array(z.string()),
  colors: z.array(z.string()),
  badge: z.string(),
  duration: z.number().int().min(30).max(300),
  firstAt: z.number().min(0).max(60),
  stagger: z.number().min(0).max(30),
  rowFrames: z.number().min(1).max(30),
  badgesAt: z.number().min(0).max(200),
  badgeStagger: z.number().min(0).max(30),
  theme: zTheme,
  accent: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type BadgeListProps = z.infer<typeof badgeListSchema>;

export const badgeListDefaults: BadgeListProps = {
  names: ['Calendar', 'Composer', 'Inbox', 'Analytics'],
  notes: ['Plan the month', 'Write once', 'Every reply', 'What worked'],
  colors: ['#1e88ff', '#30a46c', '#8e4ec6', '#f5a524'],
  badge: 'Included',
  duration: 60,
  firstAt: 1,
  stagger: 4,
  rowFrames: 4,
  badgesAt: 20,
  badgeStagger: 3,
  theme: 'navy',
  accent: '#1e88ff',
  caption: 'all in FoPost',
  keyword: 'FoPost',
  showCaption: true,
};

const ROW = 210;

export const BadgeList: React.FC<BadgeListProps> = (p) => {
  const frame = useFrame30();
  const card = progress(frame, 0, 6, 'easeOutCubic');
  const height = p.names.length * ROW + 60;
  return (
    <Stage theme={p.theme}>
      <Panel theme={p.theme} left={72} top={240} width={936} height={height} style={{ opacity: card, color: '#111111' }}>
        <div style={{ padding: '26px 44px' }}>
          {p.names.map((name, i) => {
            const row = progress(frame, p.firstAt + i * p.stagger, p.rowFrames, 'easeOutCubic');
            const at = p.badgesAt + i * p.badgeStagger;
            const pop = progress(frame, at, 5, 'easeOutBack');
            const color = p.colors[i % Math.max(1, p.colors.length)] ?? p.accent;
            return (
              <div key={i} style={{ height: ROW, display: 'flex', alignItems: 'center', gap: 36 }}>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 36, opacity: row, filter: `blur(${(1 - row) * 10}px)`, transform: `translateX(${(1 - row) * 48}px)` }}>
                  <div style={{ width: 120, height: 120, flex: 'none', borderRadius: 33, background: color, display: 'grid', placeItems: 'center', color: '#ffffff', font: font(60, 700) }}>{name.slice(0, 1)}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 15, minWidth: 0 }}>
                    <span style={{ font: font(72, 700), letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{name}</span>
                    <span style={{ font: font(36, 500), color: '#777777', whiteSpace: 'nowrap' }}>{p.notes[i] ?? ''}</span>
                  </div>
                </div>
                {p.badge ? (
                  <div style={{ flex: 'none', padding: '24px 42px', borderRadius: 120, background: p.accent, color: '#ffffff', font: font(42, 700), opacity: progress(frame, at, 2), transform: `scale(${pop})` }}>{p.badge}</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Panel>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 8} top={240 + height + 144} /> : null}
    </Stage>
  );
};
