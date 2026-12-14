import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { progress, useFrame30, useUnit, zEasing } from '../../lib/motion';

export const rollingNumberSchema = z.object({
  from: z.number(),
  value: z.number(),
  locale: z.string(),
  decimals: z.number().int().min(0).max(3),
  startFrame: z.number().int().min(0).max(600),
  rollFrames: z.number().int().min(4).max(90),
  easing: zEasing,
  fontSize: z.number().min(16).max(240),
  color: z.string(),
  settle: z.number().min(0).max(1),
});

export type RollingNumberProps = z.infer<typeof rollingNumberSchema>;

export const rollingNumberDefaults: RollingNumberProps = {
  from: 11906,
  value: 12480,
  locale: 'en-US',
  decimals: 0,
  startFrame: 20,
  rollFrames: 14,
  easing: 'easeOutQuart',
  fontSize: 96,
  color: '#ffffff',
  settle: 0,
};

type Token = { kind: 'digit'; key: string; digit: number } | { kind: 'text'; key: string; text: string };

const digitGlyphs = (locale: string) => {
  const format = new Intl.NumberFormat(locale, { useGrouping: false });
  return Array.from({ length: 10 }, (_, i) => format.format(i));
};

const tokenize = (value: number, locale: string, decimals: number, glyphs: string[]): Token[] => {
  const parts = new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).formatToParts(value);
  let place = parts.filter((part) => part.type === 'integer').reduce((n, part) => n + part.value.length, 0);
  let fraction = 0;
  const seen: Record<string, number> = {};
  const tokens: Token[] = [];
  for (const part of parts) {
    if (part.type === 'integer' || part.type === 'fraction') {
      for (const ch of part.value) {
        const digit = glyphs.indexOf(ch);
        const key = part.type === 'integer' ? `i${--place}` : `f${fraction++}`;
        tokens.push(digit === -1 ? { kind: 'text', key, text: ch } : { kind: 'digit', key, digit });
      }
    } else {
      const n = (seen[part.type] = (seen[part.type] ?? 0) + 1);
      tokens.push({ kind: 'text', key: part.type === 'group' ? `g${place}` : `${part.type}${n}`, text: part.value });
    }
  }
  return tokens;
};

export const RollingNumber: React.FC<RollingNumberProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const { width } = useVideoConfig();
  const glyphs = digitGlyphs(p.locale);
  const started = frame >= p.startFrame;
  const tokens = tokenize(started ? p.value : p.from, p.locale, p.decimals, glyphs);
  const before = new Map(tokenize(p.from, p.locale, p.decimals, glyphs).map((token) => [token.key, token]));
  const up = p.value >= p.from;
  const e = progress(frame, p.startFrame, p.rollFrames, p.easing);
  const past = frame - p.startFrame - p.rollFrames;
  const spring = p.settle > 0 && past > 0 ? p.settle * 0.45 * Math.exp(-past / 3.5) * Math.sin(past * 1.1) : 0;
  const size = Math.min(p.fontSize * 2.5 * u, width * 0.24);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'inline-flex', direction: 'ltr', whiteSpace: 'pre', color: p.color, fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.025em', fontVariantNumeric: 'tabular-nums' }}>
        {tokens.map((token) => {
          if (token.kind === 'text') return <span key={token.key}>{token.text}</span>;
          const old = before.get(token.key);
          const start = started && old?.kind === 'digit' ? old.digit : token.digit;
          const steps = up ? (token.digit - start + 10) % 10 : -((start - token.digit + 10) % 10);
          const at = start + steps * e + (steps ? Math.sign(steps) * spring : 0);
          const cell = Math.floor(at);
          const part = at - cell;
          return (
            <span key={token.key} style={{ position: 'relative', display: 'inline-block', height: '1.1em', overflow: 'hidden', verticalAlign: 'top' }}>
              <span style={{ display: 'flex', flexDirection: 'column', transform: `translateY(${-part * 50}%)` }}>
                <span style={{ display: 'block', height: '1.1em' }}>{glyphs[((cell % 10) + 10) % 10]}</span>
                <span style={{ display: 'block', height: '1.1em' }}>{glyphs[(((cell + 1) % 10) + 10) % 10]}</span>
              </span>
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
