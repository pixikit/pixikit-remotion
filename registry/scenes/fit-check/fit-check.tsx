import React from 'react';
import { z } from 'zod';
import { SpeakerPanel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { progress, useFrame30 } from '../../lib/motion';
import { themes, zTheme } from '../../lib/theme';

export const fitCheckSchema = z.object({
  title: z.string(),
  limitLabel: z.string(),
  barLabel: z.string(),
  overLabel: z.string(),
  limitWidth: z.number().min(200).max(800),
  ratio: z.number().min(0.2).max(1.7),
  duration: z.number().int().min(30).max(300),
  growAt: z.number().min(0).max(120),
  growFrames: z.number().min(1).max(90),
  theme: zTheme,
  accent: z.string(),
  overColor: z.string(),
  speaker: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type FitCheckProps = z.infer<typeof fitCheckSchema>;

export const fitCheckDefaults: FitCheckProps = {
  title: 'Does it fit?',
  limitLabel: 'Caption limit · 280',
  barLabel: 'Your caption',
  overLabel: 'Too long',
  limitWidth: 540,
  ratio: 1.62,
  duration: 70,
  growAt: 4,
  growFrames: 18,
  theme: 'paper',
  accent: '#1e88ff',
  overColor: '#e53935',
  speaker: '',
  caption: 'it is too long',
  keyword: 'too long',
  showCaption: true,
};

const LEFT = 96;
const TOP = 426;
const HEIGHT = 168;

export const FitCheck: React.FC<FitCheckProps> = (p) => {
  const frame = useFrame30();
  const t = themes[p.theme];
  const grow = progress(frame, p.growAt, p.growFrames, 'easeOutCubic');
  const width = p.limitWidth * p.ratio * grow;
  const inside = Math.min(width, p.limitWidth);
  const over = Math.max(0, width - p.limitWidth);
  const head = progress(frame, 0, 5, 'easeOutCubic');
  const box = progress(frame, 1, 5);
  const tag = progress(frame, p.growAt + p.growFrames, 6, 'easeOutBack');
  const overflows = p.ratio > 1;
  return (
    <Stage theme={p.theme} guides="split">
      <div style={{ position: 'absolute', left: 0, right: 0, top: 144, textAlign: 'center', whiteSpace: 'nowrap', font: font(72, 700), letterSpacing: '-0.02em', opacity: head, transform: `translateY(${(1 - head) * 18}px)` }}>{p.title}</div>
      <div style={{ position: 'absolute', left: LEFT, top: 324, font: font(48, 600), color: t.dim, whiteSpace: 'nowrap', opacity: box }}>{p.limitLabel}</div>
      <div style={{ position: 'absolute', left: LEFT - 12, top: TOP - 12, width: p.limitWidth + 24, height: HEIGHT + 24, borderRadius: 30, border: `4px dashed ${t.line}`, opacity: box }} />
      <div style={{ position: 'absolute', left: LEFT, top: TOP, width: inside, height: HEIGHT, overflow: 'hidden', borderRadius: over > 0 ? '21px 0 0 21px' : 21, background: p.accent, display: 'flex', alignItems: 'center', paddingLeft: 36 }}>
        <span style={{ font: font(57, 700), color: '#ffffff', whiteSpace: 'nowrap' }}>{p.barLabel}</span>
      </div>
      {over > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: LEFT + p.limitWidth,
            top: TOP,
            width: over,
            height: HEIGHT,
            borderRadius: '0 21px 21px 0',
            border: `4px solid ${p.overColor}`,
            background: `repeating-linear-gradient(45deg, ${p.overColor} 0 13px, transparent 13px 30px)`,
          }}
        />
      ) : null}
      {overflows && p.overLabel ? (
        <div style={{ position: 'absolute', left: LEFT + p.limitWidth, width: p.limitWidth * (p.ratio - 1), top: TOP + HEIGHT + 36, display: 'flex', justifyContent: 'center' }}>
          <span style={{ padding: '18px 33px', borderRadius: 90, background: p.overColor, color: '#ffffff', font: font(42, 700), whiteSpace: 'nowrap', opacity: Math.min(1, tag * 2), transform: `scale(${tag})` }}>{p.overLabel}</span>
        </div>
      ) : null}
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 8} /> : null}
      <SpeakerPanel theme={p.theme} src={p.speaker} />
    </Stage>
  );
};
