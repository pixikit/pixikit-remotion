import React from 'react';
import { AbsoluteFill, Easing, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { useSeconds, useUnit } from '../../lib/motion';
import { withAlpha } from '../../lib/number';
import { themes, zTheme } from '../../lib/theme';

export const countdownSchema = z.object({
  from: z.number().int().min(0).max(8640000),
  labels: z.array(z.string()),
  showDays: z.boolean(),
  fontSize: z.number().min(16).max(160),
  theme: zTheme,
});

export type CountdownProps = z.infer<typeof countdownSchema>;

export const countdownDefaults: CountdownProps = {
  from: 302400,
  labels: ['days', 'hours', 'min', 'sec'],
  showDays: true,
  fontSize: 48,
  theme: 'ink',
};

const LABELS = ['days', 'hours', 'min', 'sec'];
const ROLL = 0.42;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const unitsOf = (s: number, showDays: boolean) => {
  const head = showDays ? [Math.floor(s / 86400), Math.floor((s % 86400) / 3600)] : [Math.floor(s / 3600)];
  return [...head, Math.floor((s % 3600) / 60), s % 60].map((value) => String(value).padStart(2, '0'));
};

export const Countdown: React.FC<CountdownProps> = (p) => {
  const seconds = useSeconds();
  const u = useUnit();
  const { width } = useVideoConfig();
  const t = themes[p.theme];
  const passed = Math.floor(seconds);
  const left = Math.max(0, p.from - passed);
  const now = unitsOf(left, p.showDays);
  const old = unitsOf(Math.max(0, p.from - passed + 1), p.showDays);
  const part = seconds - passed;
  const rolling = passed > 0 && part < ROLL;
  const e = ease(Math.min(1, part / ROLL));
  const size = Math.min(p.fontSize * 2.5 * u, width * 0.105);
  const words = p.showDays ? [0, 1, 2, 3] : [1, 2, 3];

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONT }}>
      <div style={{ display: 'flex', gap: '0.2em', fontSize: size }}>
        {now.map((chars, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.14em',
              minWidth: '1.9em',
              boxSizing: 'border-box',
              overflow: 'hidden',
              borderRadius: '0.24em',
              border: `${Math.max(1, 2.5 * u)}px solid ${withAlpha(t.ink, 0.14)}`,
              background: t.dark ? withAlpha('#ffffff', 0.06) : t.panel,
              padding: '0.3em 0.32em 0.24em',
            }}
          >
            <span style={{ lineHeight: 1, fontWeight: 500, color: t.ink, fontVariantNumeric: 'tabular-nums' }}>
              {Array.from(chars, (char, j) => {
                const turning = rolling && old[i][j] !== char;
                return (
                  <span key={j} style={{ position: 'relative', display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
                    <span style={{ display: 'block', transform: turning ? `translateY(${-(1 - e) * 100}%)` : undefined }}>{char}</span>
                    {turning ? <span style={{ position: 'absolute', left: 0, right: 0, top: 0, display: 'block', transform: `translateY(${e * 100}%)` }}>{old[i][j]}</span> : null}
                  </span>
                );
              })}
            </span>
            <span style={{ fontSize: '0.27em', lineHeight: 1.25, color: t.dim }}>{p.labels[words[i]] || LABELS[words[i]]}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
