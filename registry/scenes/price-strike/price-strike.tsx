import React from 'react';
import { z } from 'zod';
import { Panel, SpeakerPanel, Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { mix, progress, useFrame30 } from '../../lib/motion';
import { formatNumber } from '../../lib/number';
import { zTheme } from '../../lib/theme';

export const priceStrikeSchema = z.object({
  label: z.string(),
  prefix: z.string(),
  value: z.number().min(0),
  plus: z.boolean(),
  strike: z.boolean(),
  duration: z.number().int().min(30).max(300),
  countStart: z.number().min(0).max(120),
  countFrames: z.number().min(1).max(120),
  strikeDelay: z.number().min(0).max(60),
  strikeFrames: z.number().min(1).max(60),
  theme: zTheme,
  accent: z.string(),
  strikeColor: z.string(),
  screen: z.string(),
  speaker: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type PriceStrikeProps = z.infer<typeof priceStrikeSchema>;

export const priceStrikeDefaults: PriceStrikeProps = {
  label: 'OLD TOOL STACK',
  prefix: '$',
  value: 480,
  plus: true,
  strike: true,
  duration: 60,
  countStart: 8,
  countFrames: 30,
  strikeDelay: 4,
  strikeFrames: 8,
  theme: 'paper',
  accent: '#1e88ff',
  strikeColor: '#e53935',
  screen: '',
  speaker: '',
  caption: 'you do not need this',
  keyword: 'not',
  showCaption: true,
};

export const PriceStrike: React.FC<PriceStrikeProps> = (p) => {
  const frame = useFrame30();
  const countEnd = p.countStart + p.countFrames;
  const strikeAt = countEnd + p.strikeDelay;
  const panel = progress(frame, 0, 12, 'easeOutCubic');
  const card = progress(frame, 4, 10);
  const count = progress(frame, p.countStart, p.countFrames, 'easeOutExpo');
  const plus = progress(frame, countEnd, 6, 'easeOutBackSoft');
  const strike = progress(frame, strikeAt, p.strikeFrames, 'easeOutCubic');
  return (
    <Stage theme={p.theme} guides="split">
      <Panel theme={p.theme} top={252} height={612} src={p.screen} style={{ opacity: panel, transform: `scale(${mix(0.6, 1, panel)})`, transformOrigin: '15% 30%' }} />
      <div
        style={{
          position: 'absolute',
          right: 90,
          top: 636,
          padding: '30px 42px',
          borderRadius: 27,
          background: '#ffffff',
          boxShadow: '0 18px 54px rgba(0,0,0,0.25)',
          color: '#151515',
          opacity: Math.min(1, card * 3),
          transform: `scale(${progress(frame, 4, 10, 'easeOutBackSoft')})`,
          transformOrigin: '70% 60%',
        }}
      >
        <div style={{ font: font(33, 600), color: '#777777', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>{p.label}</div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', height: 90, marginTop: 12 }}>
          <span style={{ display: 'grid', font: font(81, 700), fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
            <span style={{ gridArea: '1 / 1', visibility: 'hidden' }}>
              {p.prefix}
              {formatNumber(Math.round(p.value))}
            </span>
            <span style={{ gridArea: '1 / 1' }}>
              {p.prefix}
              {formatNumber(Math.round(p.value * count))}
            </span>
          </span>
          {p.plus ? <span style={{ font: font(81, 700), color: p.accent, marginLeft: 6, transform: `scale(${plus})` }}>+</span> : null}
          {p.strike ? (
            <div style={{ position: 'absolute', left: -12, top: '50%', height: 12, marginTop: -6, borderRadius: 12, width: `calc(${strike} * (100% + 24px))`, background: p.strikeColor }} />
          ) : null}
        </div>
      </div>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - 6} /> : null}
      <SpeakerPanel theme={p.theme} src={p.speaker} />
    </Stage>
  );
};
