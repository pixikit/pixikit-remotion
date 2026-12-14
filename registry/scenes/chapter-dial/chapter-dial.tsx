import React from 'react';
import { Easing } from 'remotion';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { clamp01, mix, progress, useFrame30 } from '../../lib/motion';
import { withAlpha } from '../../lib/number';
import { themes, zTheme } from '../../lib/theme';

export const chapterDialSchema = z.object({
  title: z.string(),
  word: z.string(),
  number: z.number().int().min(1).max(12),
  steps: z.number().int().min(3).max(12),
  label: z.string(),
  colors: z.array(z.string()),
  showNumbers: z.boolean(),
  duration: z.number().int().min(30).max(300),
  turnStart: z.number().min(0).max(120),
  turnFrames: z.number().min(1).max(90),
  overshoot: z.number().min(0).max(4),
  theme: zTheme,
  accent: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type ChapterDialProps = z.infer<typeof chapterDialSchema>;

export const chapterDialDefaults: ChapterDialProps = {
  title: 'Step number',
  word: 'One',
  number: 1,
  steps: 5,
  label: 'Write the post',
  colors: ['#f5a524', '#30a46c', '#8e4ec6', '#e5484d', '#111111'],
  showNumbers: false,
  duration: 60,
  turnStart: 8,
  turnFrames: 22,
  overshoot: 1.6,
  theme: 'paper',
  accent: '#1e88ff',
  caption: 'first, write it once',
  keyword: 'write it once',
  showCaption: true,
};

const WHEEL = 600;
const TILE = 114;
const HUB = 228;

export const ChapterDial: React.FC<ChapterDialProps> = (p) => {
  const frame = useFrame30();
  const t = themes[p.theme];
  const steps = Math.max(3, Math.round(p.steps));
  const step = 360 / steps;
  const active = Math.min(steps, Math.max(1, Math.round(p.number))) - 1;
  const turn = Easing.out(Easing.back(p.overshoot))(clamp01((frame - p.turnStart) / Math.max(1, p.turnFrames)));
  const roll = progress(frame, p.turnStart, p.turnFrames * 0.6, 'easeInOutCubic');
  const settle = progress(frame, p.turnStart + p.turnFrames * 0.55, 8, 'easeOutBack');
  const title = progress(frame, 0, 5, 'easeOutCubic');
  const pill = progress(frame, 2, 7, 'easeOutBackSoft');
  const wheel = progress(frame, 0, 9, 'easeOutCubic');
  const label = progress(frame, p.turnStart + p.turnFrames - 8, 8, 'easeOutCubic');
  const ring = -step * (1 - turn);
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 252, textAlign: 'center', whiteSpace: 'nowrap', font: font(78, 700), letterSpacing: '-0.02em', opacity: title, filter: `blur(${(1 - title) * 8}px)` }}>{p.title}</div>
      {p.word ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 372, display: 'flex', justifyContent: 'center' }}>
          <span style={{ font: font(66, 600), fontStyle: 'italic', color: '#ffffff', background: p.accent, borderRadius: 15, padding: '12px 30px', whiteSpace: 'nowrap', opacity: Math.min(1, pill * 2), transform: `scale(${pill})` }}>{p.word}</span>
        </div>
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: (1080 - WHEEL) / 2,
          top: 564,
          width: WHEEL,
          height: WHEEL,
          borderRadius: '50%',
          background: t.panel,
          border: `4px solid ${t.line}`,
          boxShadow: `0 0 36px ${withAlpha(t.line, 0.5)}`,
          opacity: wheel,
          transform: `scale(${mix(0.86, 1, wheel)})`,
        }}
      >
        <div style={{ position: 'absolute', inset: 0, transform: `rotate(${ring}deg)` }}>
          {Array.from({ length: steps }, (_, i) => {
            const angle = (i - active) * step;
            const on = i === active ? settle : 0;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: TILE,
                  height: TILE,
                  margin: -TILE / 2,
                  borderRadius: 30,
                  background: p.colors[i % Math.max(1, p.colors.length)] ?? p.accent,
                  display: 'grid',
                  placeItems: 'center',
                  color: '#ffffff',
                  font: font(54, 700),
                  boxShadow: on > 0 ? `0 0 0 ${6 * on}px #ffffff, 0 12px 30px rgba(0,0,0,${0.28 * on})` : 'none',
                  transform: `rotate(${angle}deg) translateY(-210px) rotate(${-angle - ring}deg) scale(${1 + 0.14 * on})`,
                }}
              >
                {p.showNumbers ? i + 1 : null}
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: HUB, height: HUB, margin: -HUB / 2, borderRadius: '50%', background: p.accent, color: '#ffffff', overflow: 'hidden', boxShadow: `0 12px 36px ${withAlpha(p.accent, 0.45)}` }}>
          <div style={{ transform: `translateY(${-HUB * roll}px)`, font: font(120, 700), fontVariantNumeric: 'tabular-nums' }}>
            <div style={{ height: HUB, display: 'grid', placeItems: 'center' }}>{active}</div>
            <div style={{ height: HUB, display: 'grid', placeItems: 'center' }}>{active + 1}</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1236, textAlign: 'center', whiteSpace: 'nowrap', font: font(69, 700), letterSpacing: '-0.02em', opacity: label, transform: `translateY(${(1 - label) * 24}px)` }}>{p.label}</div>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 10} top={1416} /> : null}
    </Stage>
  );
};
