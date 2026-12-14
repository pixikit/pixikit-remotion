import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { SceneCaption } from '../../lib/caption';
import { font } from '../../lib/fonts';
import { Media } from '../../lib/media';
import { mix, progress, useFrame30 } from '../../lib/motion';
import { themes, zTheme } from '../../lib/theme';

export const laptopOpenSchema = z.object({
  screen: z.string(),
  stat: z.string(),
  statSub: z.string(),
  laptopWidth: z.number().min(480).max(960),
  duration: z.number().int().min(30).max(300),
  openAt: z.number().min(0).max(120),
  openFrames: z.number().min(1).max(60),
  statAt: z.number().min(0).max(280),
  subDelay: z.number().min(0).max(30),
  theme: zTheme,
  accent: z.string(),
  bodyColor: z.string(),
  caption: z.string(),
  keyword: z.string(),
  showCaption: z.boolean(),
});

export type LaptopOpenProps = z.infer<typeof laptopOpenSchema>;

export const laptopOpenDefaults: LaptopOpenProps = {
  screen: '',
  stat: 'This week',
  statSub: '',
  laptopWidth: 840,
  duration: 80,
  openAt: 2,
  openFrames: 14,
  statAt: 44,
  subDelay: 5,
  theme: 'navy',
  accent: '#1e88ff',
  bodyColor: '#b9bdc3',
  caption: 'planned in FoPost',
  keyword: 'FoPost',
  showCaption: true,
};

const TOP = 300;

export const LaptopOpen: React.FC<LaptopOpenProps> = (p) => {
  const frame = useFrame30();
  const t = themes[p.theme];
  const w = p.laptopWidth;
  const lid = w * 0.58;
  const base = w * 0.07;
  const open = progress(frame, p.openAt, p.openFrames, 'easeOutCubic');
  const lit = progress(frame, p.openAt + p.openFrames - 2, 3);
  const rise = progress(frame, 0, 8, 'easeOutCubic');
  const stat = progress(frame, p.statAt, 3);
  const sub = progress(frame, p.statAt + p.subDelay, 3);
  const statTop = TOP + lid + base + 120;
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', left: 540 - w / 2, top: TOP, width: w, height: lid + base, perspective: 2400, opacity: rise, transform: `translateY(${(1 - rise) * 36}px)` }}>
        <div
          style={{
            position: 'absolute',
            left: w * 0.057,
            right: w * 0.057,
            top: 0,
            height: lid,
            padding: w * 0.025,
            boxSizing: 'border-box',
            borderRadius: `${w * 0.036}px ${w * 0.036}px 0 0`,
            background: p.bodyColor,
            boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.45)',
            transformOrigin: '50% 100%',
            transform: `rotateX(${mix(-88, 0, open)}deg)`,
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.018, overflow: 'hidden', background: '#06080c' }}>
            <div style={{ width: '100%', height: '100%', opacity: lit }}>
              <Media src={p.screen} />
            </div>
            <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', background: 'linear-gradient(115deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 38%)' }} />
          </div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: base, borderRadius: `${w * 0.011}px ${w * 0.011}px ${w * 0.05}px ${w * 0.05}px`, background: 'linear-gradient(#d9dce0, #9da1a7)', boxShadow: '0 36px 72px rgba(0,0,0,0.45)' }}>
          <div style={{ position: 'absolute', left: '41%', right: '41%', top: 0, height: base * 0.24, borderRadius: `0 0 ${base * 0.2}px ${base * 0.2}px`, background: '#a9adb3' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: statTop, textAlign: 'center' }}>
        <div style={{ font: font(144, 700), letterSpacing: '-0.03em', whiteSpace: 'nowrap', opacity: stat, filter: `blur(${(1 - stat) * 9}px)`, color: stat < 1 ? t.dim : t.ink }}>{p.stat}</div>
        {p.statSub ? <div style={{ marginTop: 24, font: font(60, 600), fontStyle: 'italic', color: t.dark ? '#8fc4ff' : p.accent, whiteSpace: 'nowrap', opacity: sub }}>{p.statSub}</div> : null}
      </div>
      {p.showCaption ? <SceneCaption text={p.caption} keyword={p.keyword} theme={p.theme} accent={p.accent} frame={frame - p.statAt - 6} top={statTop + (p.statSub ? 366 : 276)} /> : null}
    </Stage>
  );
};
