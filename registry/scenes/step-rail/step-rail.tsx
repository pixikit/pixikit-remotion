import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { font } from '../../lib/fonts';
import { useFrame30 } from '../../lib/motion';
import { withAlpha } from '../../lib/number';
import { ease, exitOf, rise, skinOf, spr } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const stepRailSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  steps: z.array(z.string()),
  texts: z.array(z.string()),
  duration: z.number().int().min(60).max(300),
  stagger: z.number().min(2).max(60),
  lineFrames: z.number().min(2).max(40),
  theme: zTheme,
  activeColor: z.string(),
});

export type StepRailProps = z.infer<typeof stepRailSchema>;

export const stepRailDefaults: StepRailProps = {
  eyebrow: 'How it works',
  title: 'Four steps to a full week',
  steps: ['Connect accounts', 'Write once', 'Schedule', 'Read the replies'],
  texts: ['Add every profile you post to.', 'One draft, fitted to each platform.', 'Pick the times or let the queue fill.', 'Every comment lands in one inbox.'],
  duration: 135,
  stagger: 16,
  lineFrames: 12,
  theme: 'paper',
  activeColor: '#1e88ff',
};

const NODE = 96;

export const StepRail: React.FC<StepRailProps> = (p) => {
  const frame = useFrame30();
  const s = skinOf(p.theme);
  const out = exitOf(frame, p.duration);
  const n = p.steps.length;
  const pitch = Math.min(270, 1100 / Math.max(1, n));
  const top = 960 - (n * pitch + 330) / 2;
  const first = top + 390;
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `translateY(${(1 - out) * 30}px)` }}>
        <div style={{ position: 'absolute', left: 96, top, width: 888, ...rise(ease(frame, 0, 14), 30) }}>
          <span style={{ display: 'inline-block', font: font(33, 700), color: p.activeColor, background: withAlpha(p.activeColor, 0.14), borderRadius: 999, padding: '15px 30px' }}>{p.eyebrow}</span>
          <div style={{ font: font(84, 700, 1.08), letterSpacing: '-0.03em', color: s.ink, marginTop: 33 }}>{p.title}</div>
        </div>
        <div style={{ position: 'absolute', left: 96 + NODE / 2 - 3, top: first + NODE / 2, width: 6, height: (n - 1) * pitch, background: s.soft, borderRadius: 3 }} />
        {p.steps.map((step, i) => {
          const at = 14 + i * p.stagger;
          const line = i ? ease(frame, at - p.lineFrames, p.lineFrames) : 0;
          const pop = spr(frame, at, 'snappy');
          const text = ease(frame, at + 2, 14);
          return (
            <React.Fragment key={i}>
              {i ? <div style={{ position: 'absolute', left: 96 + NODE / 2 - 3, top: first + (i - 1) * pitch + NODE / 2, width: 6, height: pitch * line, background: p.activeColor, borderRadius: 3 }} /> : null}
              <div style={{ position: 'absolute', left: 96, top: first + i * pitch, width: NODE, height: NODE, borderRadius: 999, background: pop > 0.01 ? p.activeColor : s.bg, border: `6px solid ${pop > 0.01 ? p.activeColor : s.soft}`, boxSizing: 'border-box', color: '#ffffff', font: font(42, 700), display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * pop})`, boxShadow: `0 0 0 ${12 * pop}px ${withAlpha(p.activeColor, 0.16)}`, zIndex: 2 }}>
                <span style={{ opacity: pop }}>{i + 1}</span>
              </div>
              <div style={{ position: 'absolute', left: 96 + NODE + 42, top: first + i * pitch - 6, width: 720, opacity: text, transform: `translateX(${(1 - text) * 30}px)` }}>
                <div style={{ font: font(54, 700), letterSpacing: '-0.02em', color: s.ink }}>{step}</div>
                <div style={{ font: font(39, 500, 1.3), color: s.dim, marginTop: 9 }}>{p.texts[i] ?? ''}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </Stage>
  );
};
