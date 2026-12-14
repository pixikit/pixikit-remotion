import React from 'react';
import { z } from 'zod';
import { Panel, SpeakerPanel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { mix, progress, useFrame30 } from '../../lib/motion';
import { zTheme } from '../../lib/theme';

export const typedHeadlineSchema = z.object({
  title: z.string(),
  typed: z.string(),
  cursor: z.boolean(),
  duration: z.number().int().min(30).max(300),
  barStart: z.number().min(0).max(60),
  barFrames: z.number().min(1).max(40),
  typeStart: z.number().min(0).max(120),
  framesPerChar: z.number().min(0.25).max(6),
  theme: zTheme,
  accent: z.string(),
  typedColor: z.string(),
  screen: z.string(),
  speaker: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type TypedHeadlineProps = z.infer<typeof typedHeadlineSchema>;

export const typedHeadlineDefaults: TypedHeadlineProps = {
  title: 'Plan your week',
  typed: 'In one place',
  cursor: true,
  duration: 60,
  barStart: 3,
  barFrames: 6,
  typeStart: 10,
  framesPerChar: 1.5,
  theme: 'paper',
  accent: '#1e88ff',
  typedColor: '#ffffff',
  screen: '',
  speaker: '',
  caption: 'every post, planned',
  keyword: 'planned',
  showCaption: true,
};

export const TypedHeadline: React.FC<TypedHeadlineProps> = (p) => {
  const frame = useFrame30();
  const title = progress(frame, 0, 4, 'easeOutCubic');
  const bar = progress(frame, p.barStart, p.barFrames, 'easeOutCubic');
  const typedFrames = p.typed.length * p.framesPerChar;
  const chars = Math.max(0, Math.min(p.typed.length, Math.floor((frame - p.typeStart) / p.framesPerChar) + 1));
  const typing = frame >= p.typeStart && frame < p.typeStart + typedFrames;
  const blink = typing || Math.floor((frame - p.typeStart - typedFrames) / 8) % 2 === 0;
  const panel = progress(frame, 6, 10, 'easeOutCubic');
  return (
    <Stage theme={p.theme} guides="split">
      <div style={{ position: 'absolute', left: 0, right: 0, top: 132, textAlign: 'center', whiteSpace: 'nowrap', font: font(75, 700), letterSpacing: '-0.02em', opacity: title, filter: `blur(${(1 - title) * 8}px)` }}>
        {p.title}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 246, display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            height: 120,
            minWidth: 96,
            padding: '0 33px',
            borderRadius: 18,
            background: p.accent,
            display: 'flex',
            alignItems: 'center',
            opacity: bar > 0 ? 1 : 0,
            transform: `scaleX(${bar})`,
          }}
        >
          <span style={{ font: font(69, 600), fontStyle: 'italic', color: p.typedColor, whiteSpace: 'pre' }}>{p.typed.slice(0, chars)}</span>
          {p.cursor ? <span style={{ width: 6, height: 72, marginLeft: 6, borderRadius: 3, background: p.typedColor, opacity: blink && frame >= p.typeStart ? 1 : 0 }} /> : null}
        </div>
      </div>
      <Panel theme={p.theme} top={444} height={444} src={p.screen} style={{ opacity: panel, transform: `translateY(${mix(36, 0, panel)}px)` }} />
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 8} /> : null}
      <SpeakerPanel theme={p.theme} src={p.speaker} />
    </Stage>
  );
};
