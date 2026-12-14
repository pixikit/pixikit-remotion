import React from 'react';
import { interpolate } from 'remotion';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { progress, useFrame30 } from '../../lib/motion';
import { withAlpha } from '../../lib/number';
import { themes, zTheme } from '../../lib/theme';

export const tickListSchema = z.object({
  title: z.string(),
  items: z.array(z.string()),
  tickColor: z.string(),
  strike: z.boolean(),
  duration: z.number().int().min(30).max(300),
  rowStart: z.number().min(0).max(60),
  rowStagger: z.number().min(0).max(30),
  ticksAt: z.number().min(0).max(200),
  tickStagger: z.number().min(0).max(60),
  tickFrames: z.number().min(1).max(30),
  theme: zTheme,
  accent: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type TickListProps = z.infer<typeof tickListSchema>;

export const tickListDefaults: TickListProps = {
  title: 'Ready to publish',
  items: ['Caption written', 'Image attached', 'Time picked'],
  tickColor: '#2ecc71',
  strike: true,
  duration: 72,
  rowStart: 4,
  rowStagger: 4,
  ticksAt: 20,
  tickStagger: 12,
  tickFrames: 7,
  theme: 'ink',
  accent: '#1e88ff',
  caption: 'every box ticked',
  keyword: 'ticked',
  showCaption: true,
};

const ROW = 162;
const DOT = 78;

export const TickList: React.FC<TickListProps> = (p) => {
  const frame = useFrame30();
  const t = themes[p.theme];
  const skin = t.dark ? { card: '#17181b', text: '#ececec', rule: '#26282c', ring: '#4a4d54', done: '#7d8088', check: '#0c0c0e' } : { card: '#ffffff', text: '#111111', rule: '#ececec', ring: '#c9ced6', done: '#9a9ea6', check: '#ffffff' };
  const card = progress(frame, 0, 6, 'easeOutCubic');
  const height = 60 + 51 + 48 + p.items.length * ROW + 24;
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', left: 78, top: 324, width: 924, height, borderRadius: 36, background: skin.card, border: `4px solid ${t.line}`, boxShadow: `0 0 30px ${withAlpha(t.line, 0.5)}`, padding: '60px 60px 0', opacity: card, transform: `translateY(${(1 - card) * 36}px)` }}>
        <div style={{ font: font(51, 600), color: skin.text, marginBottom: 48, whiteSpace: 'nowrap' }}>{p.title}</div>
        {p.items.map((text, i) => {
          const row = progress(frame, p.rowStart + i * p.rowStagger, 6, 'easeOutCubic');
          const at = p.ticksAt + i * p.tickStagger;
          const raw = progress(frame, at, p.tickFrames);
          const pop = interpolate(raw, [0, 0.6, 1], [0, 1.22, 1]);
          const draw = progress(frame, at + p.tickFrames * 0.35, p.tickFrames * 0.8, 'easeOutCubic');
          const done = progress(frame, at + 2, p.tickFrames, 'easeOutCubic');
          return (
            <div key={i} style={{ height: ROW, display: 'flex', alignItems: 'center', gap: 42, borderTop: `2px solid ${skin.rule}`, opacity: row, transform: `translateY(${(1 - row) * 24}px)` }}>
              <div style={{ position: 'relative', width: DOT, height: DOT, flex: 'none' }}>
                <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `5px solid ${skin.ring}`, opacity: 1 - Math.min(1, raw * 2) }} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: p.tickColor, boxShadow: `0 0 ${36 * (1 - done)}px ${withAlpha(p.tickColor, 0.8 * raw * (1 - done))}`, transform: `scale(${pop})` }}>
                  <svg width={DOT} height={DOT} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 12.6l3.3 3.3L17.2 8.6" fill="none" stroke={skin.check} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0 ? 1 : 0} />
                  </svg>
                </div>
              </div>
              <span style={{ position: 'relative', font: font(57, 600), letterSpacing: '-0.01em', whiteSpace: 'nowrap', color: done > 0.5 ? skin.done : skin.text }}>
                {text}
                {p.strike ? <span style={{ position: 'absolute', left: -6, top: '54%', height: 5, borderRadius: 5, width: `calc(${done} * (100% + 12px))`, background: skin.done }} /> : null}
              </span>
            </div>
          );
        })}
      </div>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 10} top={324 + height + 183} /> : null}
    </Stage>
  );
};
